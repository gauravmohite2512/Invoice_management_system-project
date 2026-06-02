<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PaymentMode;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class PaymentModeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Retrieve all Payment Mode paginated
            $PaymentModes = PaymentMode::paginate(10); // Assuming you want 10 Payment Modes per page

            return response()->json(['status_code' => 200, 'data' => $PaymentModes, 'status' => true, 'message' => 'Payment Modes retrieved successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            // Check if the user has admin role
            if ($request->user()->role != "admin") {
                return response()->json(['message' => 'You are not admin'], 401);
            }

            // Validate request data
            $validatedData = $request->validate([
                "title" => "required|string|max:255",
            ]);

            // Create the recieved mode
            $PaymentMode = PaymentMode::create($validatedData);

            // Return success response
            return response()->json(["status_code" => "201", "status" => true, "data" => $PaymentMode, "message" => "Payment Mode Added Successfully"], 201);

        } catch (ValidationException $e) {
            // Return validation error response
            return response()->json(['errors' => $e->validator->errors()], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        try {
            // Find the Payment Mode by its ID
            $PaymentMode = PaymentMode::find($id);

            if ($PaymentMode) {
                return response()->json(['status_code' => 200, 'data' => $PaymentMode, 'status' => true, 'message' => 'Success']);
            }

            // Return 404 if PaymentMode not found
            return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Payment Mode not found']);

        } catch (\Exception $e) {
            // Return validation error response
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        try {
            $PaymentMode = PaymentMode::find($id);

            if ($PaymentMode == null) {
                return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Payment Mode not found']);
            }

            $validatedData = $request->validate([
                "title" => "required|string|max:255",
            ]);

            $PaymentMode->update($validatedData);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $PaymentMode, 'message' => 'Data Updated Successfully']);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        try {
            $PaymentMode = PaymentMode::find($id);

            if ($PaymentMode == null) {
                return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Payment Mode not found']);
            }

            $PaymentMode->delete();
            return response()->json(['status_code' => '200', 'status' => true, 'data' => $PaymentMode, 'message' => 'Payment Mode deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }
}
