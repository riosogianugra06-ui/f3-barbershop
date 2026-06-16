<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Layanan;
use Illuminate\Http\JsonResponse;

class LayananController extends Controller
{
    public function index(): JsonResponse
    {
        $layanans = Layanan::with('gayaRambuts')->get();

        return response()->json([
            'data' => $layanans,
        ]);
    }
}
