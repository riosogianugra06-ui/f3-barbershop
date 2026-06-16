<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Barber;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class BarberController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Barber::with('gayaRambuts')->latest()->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'nama_barber' => 'required|string|max:255',
            'no_hp' => 'required|string|max:20',
            'password' => 'required|string|min:6',
            'status' => 'required|in:Aktif,Nonaktif',
        ]);

        $barber = Barber::create([
            'nama_barber' => $request->nama_barber,
            'no_hp' => $request->no_hp,
            'password' => Hash::make($request->password),
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Barber berhasil ditambahkan',
            'data' => $barber,
        ], 201);
    }

    public function show(Barber $barber): JsonResponse
    {
        return response()->json([
            'data' => $barber->load('gayaRambuts'),
        ]);
    }

    public function update(Request $request, Barber $barber): JsonResponse
    {
        $request->validate([
            'nama_barber' => 'sometimes|string|max:255',
            'no_hp' => 'sometimes|string|max:20',
            'password' => 'nullable|string|min:6',
            'status' => 'sometimes|in:Aktif,Nonaktif',
        ]);

        $data = $request->except('password');
        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $barber->update($data);

        return response()->json([
            'message' => 'Barber berhasil diperbarui',
            'data' => $barber,
        ]);
    }

    public function destroy(Barber $barber): JsonResponse
    {
        $barber->delete();

        return response()->json([
            'message' => 'Barber berhasil dihapus',
        ]);
    }
}
