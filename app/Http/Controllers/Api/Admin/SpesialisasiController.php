<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SpesialisasiBarber;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SpesialisasiController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => SpesialisasiBarber::with(['barber', 'gayaRambut'])->latest()->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'id_barber' => 'required|exists:barbers,id',
            'id_gaya' => 'required|exists:gaya_rambuts,id',
        ]);

        $exists = SpesialisasiBarber::where('id_barber', $request->id_barber)
            ->where('id_gaya', $request->id_gaya)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Spesialisasi ini sudah ada.',
            ], 409);
        }

        $spesialisasi = SpesialisasiBarber::create($request->all());

        return response()->json([
            'message' => 'Spesialisasi berhasil ditambahkan',
            'data' => $spesialisasi->load(['barber', 'gayaRambut']),
        ], 201);
    }

    public function destroy(SpesialisasiBarber $spesialisasiBarber): JsonResponse
    {
        $spesialisasiBarber->delete();

        return response()->json([
            'message' => 'Spesialisasi berhasil dihapus',
        ]);
    }
}
