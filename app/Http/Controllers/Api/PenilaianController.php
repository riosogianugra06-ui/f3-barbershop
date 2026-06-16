<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Penilaian;
use App\Models\Reservasi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PenilaianController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'id_reservasi' => 'required|exists:reservasis,id',
            'rating' => 'required|integer|min:1|max:5',
            'komentar' => 'nullable|string',
        ]);

        $pelanggan = $request->user('pelanggan');

        $reservasi = Reservasi::where('id', $request->id_reservasi)
            ->where('id_pelanggan', $pelanggan->id)
            ->where('status_layanan', 'selesai')
            ->first();

        if (! $reservasi) {
            return response()->json([
                'message' => 'Reservasi tidak ditemukan atau belum selesai.',
            ], 422);
        }

        if ($reservasi->penilaian) {
            return response()->json([
                'message' => 'Reservasi ini sudah memiliki penilaian.',
            ], 409);
        }

        $penilaian = Penilaian::create([
            'id_reservasi' => $reservasi->id,
            'rating' => $request->rating,
            'komentar' => $request->komentar,
            'tanggal' => now()->toDateString(),
        ]);

        return response()->json([
            'message' => 'Penilaian berhasil dikirim',
            'data' => $penilaian->load('reservasi'),
        ], 201);
    }
}
