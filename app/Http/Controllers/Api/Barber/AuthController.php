<?php

namespace App\Http\Controllers\Api\Barber;

use App\Http\Controllers\Controller;
use App\Models\Barber;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'nama_barber' => 'required|string',
            'password' => 'required|string',
        ]);

        $barber = Barber::where('nama_barber', $request->nama_barber)->first();

        if (! $barber || ! Hash::check($request->password, $barber->password)) {
            throw ValidationException::withMessages([
                'nama_barber' => ['Nama atau password salah.'],
            ]);
        }

        if ($barber->status !== 'Aktif') {
            return response()->json([
                'message' => 'Akun barber tidak aktif.',
            ], 403);
        }

        $token = $barber->createToken('barber-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'data' => [
                'barber' => $barber,
                'token' => $token,
            ],
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $request->user('barber'),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user('barber')->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout berhasil',
        ]);
    }
}
