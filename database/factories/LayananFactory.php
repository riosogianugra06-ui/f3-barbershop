<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class LayananFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nama_layanan' => fake()->word(),
            'harga' => fake()->numberBetween(30000, 150000),
            'durasi' => fake()->randomElement([15, 30, 45, 60, 90]),
        ];
    }
}
