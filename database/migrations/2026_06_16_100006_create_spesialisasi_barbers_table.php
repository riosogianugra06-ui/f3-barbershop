<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('spesialisasi_barbers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_barber')->constrained('barbers')->cascadeOnDelete();
            $table->foreignId('id_gaya')->constrained('gaya_rambuts')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['id_barber', 'id_gaya']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('spesialisasi_barbers');
    }
};
