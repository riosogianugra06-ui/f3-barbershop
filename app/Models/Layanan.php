<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Layanan extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama_layanan',
        'harga',
        'durasi',
    ];

    public function gayaRambuts()
    {
        return $this->hasMany(GayaRambut::class, 'id_layanan');
    }

    public function reservasis()
    {
        return $this->hasMany(Reservasi::class, 'id_layanan');
    }
}
