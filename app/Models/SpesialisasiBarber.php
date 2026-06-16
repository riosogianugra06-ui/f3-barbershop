<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SpesialisasiBarber extends Model
{
    use HasFactory;

    protected $fillable = [
        'id_barber',
        'id_gaya',
    ];

    public function barber()
    {
        return $this->belongsTo(Barber::class, 'id_barber');
    }

    public function gayaRambut()
    {
        return $this->belongsTo(GayaRambut::class, 'id_gaya');
    }
}
