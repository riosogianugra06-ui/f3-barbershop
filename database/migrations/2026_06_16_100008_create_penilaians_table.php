<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('penilaians', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_reservasi')->constrained('reservasis')->cascadeOnDelete();
            $table->tinyInteger('rating')->unsigned();
            $table->text('komentar')->nullable();
            $table->date('tanggal');
            $table->timestamps();

            $table->unique('id_reservasi');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('penilaians');
    }
};
