<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class LaporanFactory extends Factory
{
    public function definition(): array
    {
        return [
            'periode' => fake()->date('Y-m'),
            'total_reservasi' => fake()->numberBetween(10, 200),
            'rata_rating' => fake()->randomFloat(2, 1, 5),
            'tanggal_dibuat' => fake()->date(),
        ];
    }
}
