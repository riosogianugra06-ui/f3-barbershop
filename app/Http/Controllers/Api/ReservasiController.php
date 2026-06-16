<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Barber;
use App\Models\Reservasi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReservasiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Reservasi::with(['pelanggan', 'layanan', 'gayaRambut', 'barber', 'penilaian']);

        if ($request->user('pelanggan')) {
            $query->where('id_pelanggan', $request->user('pelanggan')->id);
        }

        return response()->json([
            'data' => $query->latest()->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'id_layanan' => 'required|exists:layanans,id',
            'id_gaya' => 'required|exists:gaya_rambuts,id',
            'id_barber' => 'required|exists:barbers,id',
            'tanggal' => 'required|date|after_or_equal:today',
            'jam' => 'required|date_format:H:i',
        ]);

        $pelanggan = $request->user('pelanggan');

        $barber = Barber::where('id', $request->id_barber)
            ->where('status', 'Aktif')
            ->whereHas('gayaRambuts', fn ($q) => $q->where('id_gaya', $request->id_gaya))
            ->first();

        if (! $barber) {
            return response()->json([
                'message' => 'Barber tidak tersedia untuk gaya rambut ini.',
            ], 422);
        }

        $exists = Reservasi::where('id_barber', $request->id_barber)
            ->where('tanggal', $request->tanggal)
            ->where('jam', $request->jam)
            ->whereIn('status_layanan', ['menunggu', 'dikonfirmasi', 'diproses'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Jam tersebut sudah dipesan untuk barber ini.',
            ], 409);
        }

        $reservasi = Reservasi::create([
            'id_pelanggan' => $pelanggan->id,
            'id_layanan' => $request->id_layanan,
            'id_gaya' => $request->id_gaya,
            'id_barber' => $request->id_barber,
            'tanggal' => $request->tanggal,
            'jam' => $request->jam,
            'status_layanan' => 'menunggu',
        ]);

        $reservasi->load(['pelanggan', 'layanan', 'gayaRambut', 'barber']);

        return response()->json([
            'message' => 'Reservasi berhasil dibuat',
            'data' => $reservasi,
        ], 201);
    }

    public function adminIndex(): JsonResponse
    {
        return response()->json([
            'data' => Reservasi::with(['pelanggan', 'layanan', 'gayaRambut', 'barber', 'penilaian'])
                ->latest()
                ->get(),
        ]);
    }

    public function barberIndex(Request $request): JsonResponse
    {
        $barber = $request->user('barber');

        return response()->json([
            'data' => Reservasi::with(['pelanggan', 'layanan', 'gayaRambut', 'barber', 'penilaian'])
                ->where('id_barber', $barber->id)
                ->latest()
                ->get(),
        ]);
    }

    public function adminConfirm(Request $request, Reservasi $reservasi): JsonResponse
    {
        $request->validate([
            'status_layanan' => 'required|in:dikonfirmasi,ditolak',
        ]);

        if ($reservasi->status_layanan !== 'menunggu') {
            return response()->json([
                'message' => 'Hanya reservasi dengan status menunggu yang dapat dikonfirmasi/ditolak.',
            ], 422);
        }

        $reservasi->update(['status_layanan' => $request->status_layanan]);

        return response()->json([
            'message' => 'Status reservasi diperbarui',
            'data' => $reservasi->fresh()->load(['pelanggan', 'layanan', 'gayaRambut', 'barber']),
        ]);
    }

    public function updateStatus(Request $request, Reservasi $reservasi): JsonResponse
    {
        $request->validate([
            'status_layanan' => 'required|in:diproses,selesai',
        ]);

        $allowed = ['dikonfirmasi', 'diproses', 'selesai'];
        $currentIdx = array_search($reservasi->status_layanan, $allowed);
        $newIdx = array_search($request->status_layanan, $allowed);

        if ($newIdx === false || $newIdx <= $currentIdx) {
            return response()->json([
                'message' => 'Tidak dapat mengubah ke status tersebut.',
            ], 422);
        }

        $reservasi->update(['status_layanan' => $request->status_layanan]);

        return response()->json([
            'message' => 'Status reservasi diperbarui',
            'data' => $reservasi->fresh()->load(['pelanggan', 'layanan', 'gayaRambut', 'barber']),
        ]);
    }
}
