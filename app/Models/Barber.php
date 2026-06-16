<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Barber extends Model
{
    use HasApiTokens, HasFactory;

    protected $fillable = [
        'nama_barber',
        'no_hp',
        'password',
        'status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
        ];
    }

    public function spesialisasis()
    {
        return $this->hasMany(SpesialisasiBarber::class, 'id_barber');
    }

    public function gayaRambuts()
    {
        return $this->belongsToMany(GayaRambut::class, 'spesialisasi_barbers', 'id_barber', 'id_gaya');
    }

    public function reservasis()
    {
        return $this->hasMany(Reservasi::class, 'id_barber');
    }

    public function scopeAktif($query)
    {
        return $query->where('status', 'Aktif');
    }
}
