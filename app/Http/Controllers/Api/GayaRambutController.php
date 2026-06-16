<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GayaRambut;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GayaRambutController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = GayaRambut::with('layanan');

        if ($request->filled('id_layanan')) {
            $query->where('id_layanan', $request->id_layanan);
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }
}
