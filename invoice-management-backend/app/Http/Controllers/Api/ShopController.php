<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Shop;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;

class ShopController extends Controller
{
    public function index()
    {
        try {
            // Eager load the user relationship
            $shops = Shop::with('user:id,name,role')->latest()->paginate(10);

            return response()->json(['status_code' => 200, 'data' => $shops, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function getAllShops()
    {
        try {
            // Eager load the user relationship
            $shops = Shop::get(['id', 'name']);

            $formattedShops = $shops->map(function ($shop) {
                return [
                    'value' => $shop->id,
                    'label' => $shop->name
                ];
            });

            return response()->json(['status_code' => 200, 'data' => $formattedShops, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function getShopsByVendor($vendorId)
    {
        try {
            $shops = DB::table('vendor_shop')->where('vendor_id', $vendorId)
                ->join('shops', 'vendor_shop.shop_id', '=', 'shops.id')
                ->get(['shops.id', 'shops.name']);

            return response()->json($shops);
        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function store(Request $request)
    {
        try {
            // Check if the user has admin role
            if ($request->user()->role != "admin") {
                return response()->json(['message' => 'You are not admin'], 401);
            }

            // Check if the maximum limit of shops has been reached
            $totalShopCount = Shop::count();
            if ($totalShopCount >= 30) {
                return response()->json(['message' => 'Maximum limit of shops reached'], 400);
            }
            
            // Validate request data
            $validatedData = $request->validate([
                "name" => "required|string|max:255",
                "address" => "required|string"
            ]);

            // Add user_id to the validated data
            $validatedData['user_id'] = $request->user()->id;

            // Create the shop
            $shop = Shop::create($validatedData);

            // Return success response
            return response()->json(["status_code" => "201", "status" => true, "data" => $shop, "message" => "Shop Added Successfully"], 201);

        } catch (ValidationException $e) {
            // Return validation error response
            return response()->json(['errors' => $e->validator->errors()], 400);
        }
    }

    public function show($id)
    {
        try {
            // Find the shop by its ID
            $shop = Shop::with('user:id,name,role')->find($id);

            if ($shop) {
                return response()->json(['status_code' => 200, 'data' => $shop, 'status' => true, 'message' => 'Success']);
            }

            // Return 404 if shop not found
            return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Shop not found']);

        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $shop = Shop::find($id);

            if ($shop == null) {
                return response()->json(['status_code' => '404', 'status' => false, 'message' => 'Shop not found']);
            }

            $validatedData = $request->validate([
                "name" => "required|string|max:255",
                "address" => "required|string"
            ]);

            $shop->update($validatedData);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $shop, 'message' => 'Data Updated Successfully']);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    public function changeStatus(Request $request, $id)
    {
        try {
            $shop = Shop::find($id);

            if ($shop == null) {
                return response()->json(['status_code' => '404', 'status' => false, 'message' => 'Shop not found']);
            }

            $validatedData = $request->validate([
                "status" => "required|integer"
            ]);

            $shop->update($validatedData);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $shop, 'message' => 'Data Updated Successfully']);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    public function destroy(Shop $shop, $id)
    {
        try {
            $shop = Shop::find($id);
            if ($shop == null) {
                return response()->json(['statusCode' => '404', 'status' => false, 'message' => 'Shop Not found']);
            }
            $shop->vendors()->detach();
            $shop->delete();
            return response()->json(['status_code' => '200', 'status' => true, 'data' => $shop, 'message' => 'Shop deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }
}
