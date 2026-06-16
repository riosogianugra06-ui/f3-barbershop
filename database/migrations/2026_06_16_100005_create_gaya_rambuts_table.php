<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('gaya_rambuts', function (Blueprint $table) {
            $table->id();
            $table->string('nama_gaya');
            $table->text('deskripsi')->nullable();
            $table->foreignId('id_layanan')->constrained('layanans')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('gaya_rambuts');
    }
};
