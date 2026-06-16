<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Layanan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LayananController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Layanan::with('gayaRambuts')->latest()->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'nama_layanan' => 'required|string|max:255',
            'harga' => 'required|numeric|min:0',
            'durasi' => 'required|integer|min:1',
        ]);

        $layanan = Layanan::create($request->all());

        return response()->json([
            'message' => 'Layanan berhasil ditambahkan',
            'data' => $layanan,
        ], 201);
    }

    public function show(Layanan $layanan): JsonResponse
    {
        return response()->json([
            'data' => $layanan->load('gayaRambuts'),
        ]);
    }

    public function update(Request $request, Layanan $layanan): JsonResponse
    {
        $request->validate([
            'nama_layanan' => 'sometimes|string|max:255',
            'harga' => 'sometimes|numeric|min:0',
            'durasi' => 'sometimes|integer|min:1',
        ]);

        $layanan->update($request->all());

        return response()->json([
            'message' => 'Layanan berhasil diperbarui',
            'data' => $layanan,
        ]);
    }

    public function destroy(Layanan $layanan): JsonResponse
    {
        $layanan->delete();

        return response()->json([
            'message' => 'Layanan berhasil dihapus',
        ]);
    }
}
