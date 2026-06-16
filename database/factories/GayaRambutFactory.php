<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class GayaRambutFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nama_gaya' => fake()->word(),
            'deskripsi' => fake()->sentence(),
        ];
    }
}
