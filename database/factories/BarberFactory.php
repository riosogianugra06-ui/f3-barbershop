<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

class BarberFactory extends Factory
{
    protected static ?string $password;

    public function definition(): array
    {
        return [
            'nama_barber' => fake()->name(),
            'no_hp' => fake()->phoneNumber(),
            'password' => static::$password ??= Hash::make('password'),
            'status' => 'Aktif',
        ];
    }
}
