<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservasi extends Model
{
    use HasFactory;

    protected $fillable = [
        'id_pelanggan',
        'id_layanan',
        'id_gaya',
        'id_barber',
        'tanggal',
        'jam',
        'status_layanan',
    ];

    protected function casts(): array
    {
        return [
            'tanggal' => 'date:Y-m-d',
            'jam' => 'string',
        ];
    }

    public function pelanggan()
    {
        return $this->belongsTo(Pelanggan::class, 'id_pelanggan');
    }

    public function layanan()
    {
        return $this->belongsTo(Layanan::class, 'id_layanan');
    }

    public function gayaRambut()
    {
        return $this->belongsTo(GayaRambut::class, 'id_gaya');
    }

    public function barber()
    {
        return $this->belongsTo(Barber::class, 'id_barber');
    }

    public function penilaian()
    {
        return $this->hasOne(Penilaian::class, 'id_reservasi');
    }
}
