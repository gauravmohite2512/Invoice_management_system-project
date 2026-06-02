<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use DB;

class VendorController extends Controller
{
    public function index()
    {
        try {
            $vendors = Vendor::with('user:id,name,role')->with('shops:id,name,address,status')->paginate(10);

            return response()->json(['status_code' => 200, 'data' => $vendors, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e], 404);
        }
    }

    public function getDistinctVendorTypes()
    {
        try {
            $types = Vendor::distinct()->pluck('type');
            return response()->json(['status_code' => 200, 'data' => $types, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e], 404);
        }
    }

    public function getVendorsByType($type)
    {
        try {
            $vendors = Vendor::where('type', $type)->get(['id', 'name']);
            return response()->json(['status_code' => 200, 'data' => $vendors, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e], 404);
        }
    }

    public function store(Request $request)
    {
        try {
            // Check if the user has admin role
            if ($request->user()->role != "admin") {
                return response()->json(['message' => 'You are not admin'], 401);
            }

            // Validate request data
            $validatedData = $request->validate([
                "name" => "required|string|max:255",
                "type" => "required|string",
                "shops" => "required|array", // Ensure 'shops' is an array
                "shops.*" => "required|integer", // Validate each element of the 'shops' array as an integer
            ]);

            // Add user_id to the validated data
            $validatedData['user_id'] = $request->user()->id;

            // Create the vendor
            $vendor = Vendor::create($validatedData);

            // Insert shop IDs into vendor_shop table
            foreach ($validatedData['shops'] as $shopId) {
                DB::table('vendor_shop')->insert([
                    'shop_id' => $shopId,
                    'vendor_id' => $vendor->id,
                ]);
            }

            // Return success response
            return response()->json(["status_code" => "201", "status" => true, "data" => $vendor, "message" => "Vendor Added Successfully"], 201);

        } catch (ValidationException $e) {
            // Return validation error response
            return response()->json(['errors' => $e->validator->errors()], 400);
        }
    }

    public function show($id)
    {
        try {
            // Find the vendor by its ID
            $vendor = Vendor::with('user:id,name,role')->with('shops:id,name,address,status')->find($id);

            if ($vendor) {
                return response()->json(['status_code' => 200, 'data' => $vendor, 'status' => true, 'message' => 'Success']);
            }

            // Return 404 if vendor not found
            return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Vendor not found']);

        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $vendor = Vendor::find($id);

            if ($vendor == null) {
                return response()->json(['status_code' => '404', 'status' => false, 'message' => 'Vendor not found']);
            }

            $validatedData = $request->validate([
                "name" => "required|string|max:255",
                "type" => "required|string",
                "status" => "required",
                "shops" => "required|array", // Ensure 'shops' is an array
                "shops.*" => "required|integer", // Validate each element of the 'shops' array as an integer
            ]);

            // Update vendor data
            $vendor->update($validatedData);

            // Get existing shop IDs associated with the vendor
            $existingShopIds = $vendor->shops->pluck('id')->toArray();

            // Determine new shop IDs to be added
            $newShopIds = array_diff($validatedData['shops'], $existingShopIds);

            // Determine shop IDs to be removed
            $shopIdsToRemove = array_diff($existingShopIds, $validatedData['shops']);

            // Insert new shop IDs into vendor_shop table
            foreach ($newShopIds as $shopId) {
                DB::table('vendor_shop')->insert([
                    'shop_id' => $shopId,
                    'vendor_id' => $vendor->id,
                ]);
            }

            // Delete shop IDs that are no longer associated with the vendor
            DB::table('vendor_shop')
                ->where('vendor_id', $vendor->id)
                ->whereIn('shop_id', $shopIdsToRemove)
                ->delete();

            $response = Vendor::with('user:id,name,role')->with('shops:id,name,address,status')->find($id);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $response, 'message' => 'Data Updated Successfully']);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    public function changeStatus(Request $request, $id)
    {
        try {
            $vendor = Vendor::find($id);

            if ($vendor == null) {
                return response()->json(['status_code' => '404', 'status' => false, 'message' => 'Vendor not found']);
            }

            $validatedData = $request->validate([
                "status" => "required|integer"
            ]);

            $vendor->update($validatedData);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $vendor, 'message' => 'Data Updated Successfully']);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    public function destroy(Vendor $vendor, $id)
    {
        try {
            // Delete associated records from vendor_shop table
            $vendor = Vendor::find($id);
            if ($vendor == null) {
                return response()->json(['statusCode' => '404', 'status' => false, 'message' => 'Vendor Not found']);
            }

            $vendor->shops()->detach();

            // Delete the vendor
            $vendor->delete();

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $vendor, 'message' => 'Vendor deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }
}
