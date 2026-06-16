<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class ReservasiFactory extends Factory
{
    public function definition(): array
    {
        return [
            'tanggal' => fake()->dateTimeBetween('now', '+1 month')->format('Y-m-d'),
            'jam' => fake()->randomElement(['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']),
            'status_layanan' => fake()->randomElement(['menunggu', 'diproses', 'selesai']),
        ];
    }
}
