<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\GayaRambut;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GayaRambutController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => GayaRambut::with('layanan')->latest()->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'nama_gaya' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'id_layanan' => 'required|exists:layanans,id',
        ]);

        $gaya = GayaRambut::create($request->all());

        return response()->json([
            'message' => 'Gaya rambut berhasil ditambahkan',
            'data' => $gaya,
        ], 201);
    }

    public function show(GayaRambut $gayaRambut): JsonResponse
    {
        return response()->json([
            'data' => $gayaRambut->load('layanan'),
        ]);
    }

    public function update(Request $request, GayaRambut $gayaRambut): JsonResponse
    {
        $request->validate([
            'nama_gaya' => 'sometimes|string|max:255',
            'deskripsi' => 'nullable|string',
            'id_layanan' => 'sometimes|exists:layanans,id',
        ]);

        $gayaRambut->update($request->all());

        return response()->json([
            'message' => 'Gaya rambut berhasil diperbarui',
            'data' => $gayaRambut,
        ]);
    }

    public function destroy(GayaRambut $gayaRambut): JsonResponse
    {
        $gayaRambut->delete();

        return response()->json([
            'message' => 'Gaya rambut berhasil dihapus',
        ]);
    }
}
