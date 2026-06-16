<?php

use App\Http\Controllers\Api\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Api\Admin\BarberController as AdminBarberController;
use App\Http\Controllers\Api\Admin\GayaRambutController as AdminGayaRambutController;
use App\Http\Controllers\Api\Admin\LayananController as AdminLayananController;
use App\Http\Controllers\Api\Admin\SpesialisasiController as AdminSpesialisasiController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Barber\AuthController as BarberAuthController;
use App\Http\Controllers\Api\BarberController;
use App\Http\Controllers\Api\GayaRambutController;
use App\Http\Controllers\Api\LayananController;
use App\Http\Controllers\Api\PenilaianController;
use App\Http\Controllers\Api\ReservasiController;
use Illuminate\Support\Facades\Route;

// ==================== PUBLIC ====================

// Pelanggan Auth
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Master Data (public)
Route::get('/layanan', [LayananController::class, 'index']);
Route::get('/gaya-rambut', [GayaRambutController::class, 'index']);
Route::get('/barber', [BarberController::class, 'index']);
Route::get('/barber/filter', [BarberController::class, 'filterByGaya']);

// ==================== AUTHENTICATED PELANGGAN ====================
Route::middleware('auth:pelanggan')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/reservasi', [ReservasiController::class, 'index']);
    Route::post('/reservasi', [ReservasiController::class, 'store']);
    Route::post('/penilaian', [PenilaianController::class, 'store']);
});

// ==================== AUTHENTICATED ADMIN ====================
Route::prefix('/admin')->group(function () {
    Route::post('/auth/login', [AdminAuthController::class, 'login']);

    Route::middleware('auth:admin')->group(function () {
        Route::get('/auth/me', [AdminAuthController::class, 'me']);
        Route::post('/auth/logout', [AdminAuthController::class, 'logout']);

        // Master CRUD
        Route::apiResource('/layanan', AdminLayananController::class);
        Route::apiResource('/barber', AdminBarberController::class);
        Route::apiResource('/gaya-rambut', AdminGayaRambutController::class);

        // Spesialisasi (custom routes)
        Route::get('/spesialisasi', [AdminSpesialisasiController::class, 'index']);
        Route::post('/spesialisasi', [AdminSpesialisasiController::class, 'store']);
        Route::delete('/spesialisasi/{spesialisasiBarber}', [AdminSpesialisasiController::class, 'destroy']);

        // Reservasi management
        Route::get('/reservasi', [ReservasiController::class, 'adminIndex']);
        Route::put('/reservasi/{reservasi}/status', [ReservasiController::class, 'adminConfirm']);
    });
});

// ==================== AUTHENTICATED BARBER ====================
Route::prefix('/barber')->group(function () {
    Route::post('/auth/login', [BarberAuthController::class, 'login']);

    Route::middleware('auth:barber')->group(function () {
        Route::get('/auth/me', [BarberAuthController::class, 'me']);
        Route::post('/auth/logout', [BarberAuthController::class, 'logout']);

        // Reservasi management
        Route::get('/reservasi', [ReservasiController::class, 'barberIndex']);
        Route::put('/reservasi/{reservasi}/status', [ReservasiController::class, 'updateStatus']);
    });
});
