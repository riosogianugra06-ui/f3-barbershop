<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Barber;
use App\Models\GayaRambut;
use App\Models\Layanan;
use App\Models\SpesialisasiBarber;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Admin::create([
            'nama_admin' => 'Administrator',
            'username' => 'admin',
            'password' => 'admin123',
        ]);

        Barber::insert([
            ['nama_barber' => 'Rudi Hartono', 'no_hp' => '081234567890', 'password' => Hash::make('barber123'), 'status' => 'Aktif', 'created_at' => now(), 'updated_at' => now()],
            ['nama_barber' => 'Dimas Pratama', 'no_hp' => '081234567891', 'password' => Hash::make('barber123'), 'status' => 'Aktif', 'created_at' => now(), 'updated_at' => now()],
            ['nama_barber' => 'Andi Saputra', 'no_hp' => '081234567892', 'password' => Hash::make('barber123'), 'status' => 'Nonaktif', 'created_at' => now(), 'updated_at' => now()],
        ]);

        Layanan::insert([
            ['nama_layanan' => 'Potong Rambut', 'harga' => 50000, 'durasi' => 30, 'created_at' => now(), 'updated_at' => now()],
            ['nama_layanan' => 'Cuci & Blow Dry', 'harga' => 35000, 'durasi' => 20, 'created_at' => now(), 'updated_at' => now()],
            ['nama_layanan' => 'Creambath', 'harga' => 75000, 'durasi' => 45, 'created_at' => now(), 'updated_at' => now()],
            ['nama_layanan' => 'Cukur Jenggot', 'harga' => 25000, 'durasi' => 15, 'created_at' => now(), 'updated_at' => now()],
        ]);

        GayaRambut::insert([
            ['nama_gaya' => 'Pompadour', 'deskripsi' => 'Gaya rambut klasik dengan volume di bagian depan', 'id_layanan' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Undercut', 'deskripsi' => 'Rapih di samping dan belakang, panjang di atas', 'id_layanan' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Buzz Cut', 'deskripsi' => 'Potongan pendek merata menggunakan clipper', 'id_layanan' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Crew Cut', 'deskripsi' => 'Potongan pendek klasik yang rapi', 'id_layanan' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Blow Dry Straight', 'deskripsi' => 'Penataan rambut lurus dengan blow dryer', 'id_layanan' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Blow Dry Volume', 'deskripsi' => 'Penataan rambut bervolume dengan blow dryer', 'id_layanan' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Creambath Biasa', 'deskripsi' => 'Perawatan kulit kepala dan rambut standar', 'id_layanan' => 3, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Creambath Premium', 'deskripsi' => 'Perawatan dengan vitamin tambahan', 'id_layanan' => 3, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Rapih Pendek', 'deskripsi' => 'Cukur jenggot rapi pendek', 'id_layanan' => 4, 'created_at' => now(), 'updated_at' => now()],
            ['nama_gaya' => 'Rapih Panjang', 'deskripsi' => 'Cukur jenggot dengan bentuk rapi', 'id_layanan' => 4, 'created_at' => now(), 'updated_at' => now()],
        ]);

        SpesialisasiBarber::insert([
            ['id_barber' => 1, 'id_gaya' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 1, 'id_gaya' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 1, 'id_gaya' => 5, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 1, 'id_gaya' => 7, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 1, 'id_gaya' => 9, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 3, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 4, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 6, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 8, 'created_at' => now(), 'updated_at' => now()],
            ['id_barber' => 2, 'id_gaya' => 10, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
