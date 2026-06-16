<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reservasis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_pelanggan')->constrained('pelanggans')->cascadeOnDelete();
            $table->foreignId('id_layanan')->constrained('layanans')->cascadeOnDelete();
            $table->foreignId('id_gaya')->constrained('gaya_rambuts')->cascadeOnDelete();
            $table->foreignId('id_barber')->constrained('barbers')->cascadeOnDelete();
            $table->date('tanggal');
            $table->time('jam');
            $table->string('status_layanan', 20)->default('menunggu');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservasis');
    }
};
