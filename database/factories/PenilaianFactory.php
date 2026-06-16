<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PenilaianFactory extends Factory
{
    public function definition(): array
    {
        return [
            'rating' => fake()->numberBetween(1, 5),
            'komentar' => fake()->sentence(),
            'tanggal' => fake()->date(),
        ];
    }
}
