<?php

namespace App\Http\Controllers\Api;

use Illuminate\Support\Facades\Hash;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Retrieve all users paginated
            $users = User::paginate(10); // Assuming you want 10 users per page

            return response()->json(['status_code' => 200, 'data' => $users, 'status' => true, 'message' => 'Users retrieved successfully']);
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

            // Check if the authenticated user is an admin
            if ($request->user()->role != "admin") {
                return response()->json(['message' => 'You are not authorized to create an account'], 401);
            }

             // Check if the maximum limit of users has been reached
             $totalUserCount = User::count();
             if ($totalUserCount >= 30) {
                 return response()->json(['message' => 'Maximum limit of users reached'], 400);
             }

            // Validate request data
            $validatedData = $request->validate([
                'name' => 'required|string|max:255',
                'role' => 'required|in:invoice,payment,supervisor',
                'email' => 'required|email|unique:users,email',
                'password' => 'required|string|min:6',
            ]);

            // Create new account
            $account = User::create([
                'name' => $validatedData['name'],
                'role' => $validatedData['role'],
                'email' => $validatedData['email'],
                'password' => Hash::make($validatedData['password']),
            ]);

            return response()->json(['message' => 'Account created successfully', 'data' => $account], 201);
        } catch (\Exception $e) {
            // Return validation errors or other exceptions
            return response()->json(['errors' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, User $user, $id)
    {
        // Check if the authenticated user is an admin
        if ($request->user()->role != 'admin') {
            return response()->json(['message' => 'You are not authorized to view user details'], 401);
        }

        // Find the user by ID
        $user = User::find($id);

        // Check if the user exists
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        // Return the user details
        return response()->json(['status_code' => 200, 'data' => $user, 'status' => true, 'message' => 'User retrieved successfully']);
    }

    public function login(Request $request, User $user)
    {
        try {
            $validatedData = $request->validate([
                'email' => 'required|email',
                'password' => 'required|string',
            ]);

            $credentials = $request->only('email', 'password');

            if (Auth::attempt($credentials)) {
                $user = Auth::user();
                $token = $user->createToken('myapptoken', ['*'], now()->addWeek())->plainTextToken;

                return response()->json(['user' => $user, 'token' => $token], 201);
            }

            return response()->json(['message' => 'Invalid email or password'], 401);
        } catch (ValidationException $e) {
            // Return validation errors
            return response()->json(['errors' => $e->validator->errors()], 422);
        }

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user, $id)
    {
        try {
            $request->validate([
                'name' => 'string|max:255',
                'role' => 'in:admin,invoice,payment,supervisor',
                'email' => 'email|unique:users,email',
                'password' => 'string|min:6',
            ]);
            $user = User::where('id', $id)->first();

            if (!$user) {
                return response()->json(['message' => 'Account not found'], 404);
            }

            $user->update($request->only('name', 'role', 'email'));

            if ($request->has('password')) {
                $password = Hash::make($request->password);
                $user->update(
                    ['password' => $password]
                );
            }

            if ($request->has('is_active')) {
                $user->update(
                    ['is_active' => $request->is_active]
                );
            }

            return response()->json(['message' => 'Data Updated Successfully'], 200);

        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->validator->errors()], 404);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        //
    }
}