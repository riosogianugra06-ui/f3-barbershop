<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Barber;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BarberController extends Controller
{
    public function index(): JsonResponse
    {
        $barbers = Barber::aktif()->with('gayaRambuts')->get();

        return response()->json([
            'data' => $barbers,
        ]);
    }

    public function filterByGaya(Request $request): JsonResponse
    {
        $request->validate([
            'id_gaya' => 'required|exists:gaya_rambuts,id',
        ]);

        $barbers = Barber::aktif()
            ->whereHas('gayaRambuts', function ($query) use ($request) {
                $query->where('id_gaya', $request->id_gaya);
            })
            ->with('gayaRambuts')
            ->get();

        return response()->json([
            'data' => $barbers,
        ]);
    }
}
