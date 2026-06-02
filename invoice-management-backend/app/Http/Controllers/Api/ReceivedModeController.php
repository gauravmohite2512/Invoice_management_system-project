<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ReceivedMode;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ReceivedModeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Retrieve all Received Mode paginated
            $receivedModes = ReceivedMode::paginate(10); // Assuming you want 10 Received Modes per page

            return response()->json(['status_code' => 200, 'data' => $receivedModes, 'status' => true, 'message' => 'Received Modes retrieved successfully']);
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
            $receivedMode = ReceivedMode::create($validatedData);

            // Return success response
            return response()->json(["status_code" => "201", "status" => true, "data" => $receivedMode, "message" => "Received Mode Added Successfully"], 201);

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
            // Find the received mode by its ID
            $receivedMode = ReceivedMode::find($id);

            if ($receivedMode) {
                return response()->json(['status_code' => 200, 'data' => $receivedMode, 'status' => true, 'message' => 'Success']);
            }

            // Return 404 if receivedMode not found
            return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Received mode not found']);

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
            $receivedMode = ReceivedMode::find($id);

            if ($receivedMode == null) {
                return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Received mode not found']);
            }

            $validatedData = $request->validate([
                "title" => "required|string|max:255",
            ]);

            $receivedMode->update($validatedData);

            return response()->json(['status_code' => '200', 'status' => true, 'data' => $receivedMode, 'message' => 'Data Updated Successfully']);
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
            $receivedMode = ReceivedMode::find($id);

            if ($receivedMode == null) {
                return response()->json(['status_code' => 404, 'status' => false, 'message' => 'Received mode not found']);
            }

            $receivedMode->delete();
            return response()->json(['status_code' => '200', 'status' => true, 'data' => $receivedMode, 'message' => 'Received mode deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }
}
