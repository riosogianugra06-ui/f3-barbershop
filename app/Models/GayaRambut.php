<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GayaRambut extends Model
{
    use HasFactory;

    protected $table = 'gaya_rambuts';

    protected $fillable = [
        'nama_gaya',
        'deskripsi',
        'id_layanan',
    ];

    public function layanan()
    {
        return $this->belongsTo(Layanan::class, 'id_layanan');
    }

    public function spesialisasis()
    {
        return $this->hasMany(SpesialisasiBarber::class, 'id_gaya');
    }

    public function barbers()
    {
        return $this->belongsToMany(Barber::class, 'spesialisasi_barbers', 'id_gaya', 'id_barber');
    }

    public function reservasis()
    {
        return $this->hasMany(Reservasi::class, 'id_gaya');
    }
}
