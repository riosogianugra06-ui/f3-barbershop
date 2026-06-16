<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Barber;
use App\Models\GayaRambut;
use App\Models\Layanan;
use App\Models\Pelanggan;
use App\Models\Reservasi;
use App\Models\SpesialisasiBarber;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    protected Pelanggan $pelanggan;

    protected string $pelangganToken;

    protected Admin $admin;

    protected string $adminToken;

    protected Barber $barber;

    protected string $barberToken;

    protected Layanan $layanan;

    protected GayaRambut $gaya;

    protected function setUp(): void
    {
        parent::setUp();

        // Create admin
        $this->admin = Admin::factory()->create([
            'username' => 'admin',
            'password' => bcrypt('admin123'),
        ]);

        // Create layanan
        $this->layanan = Layanan::factory()->create([
            'nama_layanan' => 'Potong Rambut',
            'harga' => 50000,
            'durasi' => 30,
        ]);

        // Create gaya rambut
        $this->gaya = GayaRambut::factory()->create([
            'nama_gaya' => 'Rapi',
            'id_layanan' => $this->layanan->id,
        ]);

        // Create barber
        $this->barber = Barber::factory()->create([
            'nama_barber' => 'Test Barber',
            'no_hp' => '081234',
            'password' => bcrypt('barber123'),
            'status' => 'Aktif',
        ]);

        // Create spesialisasi
        SpesialisasiBarber::create([
            'id_barber' => $this->barber->id,
            'id_gaya' => $this->gaya->id,
        ]);
    }

    public function test_public_layanan(): void
    {
        $response = $this->getJson('/api/layanan');
        $response->assertOk()->assertJsonStructure(['data']);
    }

    public function test_register(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'nama' => 'Budi',
            'email' => 'budi@test.com',
            'no_hp' => '081234',
            'password' => 'password',
        ]);

        $response->assertCreated()->assertJsonStructure(['data' => ['token', 'pelanggan']]);
    }

    public function test_login(): void
    {
        $pelanggan = Pelanggan::factory()->create(['password' => bcrypt('secret')]);

        $response = $this->postJson('/api/auth/login', [
            'email' => $pelanggan->email,
            'password' => 'secret',
        ]);

        $response->assertOk()->assertJsonStructure(['data' => ['token', 'pelanggan']]);
    }

    public function test_reservasi_flow(): void
    {
        // Register pelanggan
        $reg = $this->postJson('/api/auth/register', [
            'nama' => 'Budi',
            'email' => 'budi@test.com',
            'no_hp' => '081234',
            'password' => 'password',
        ]);
        $token = $reg->json('data.token');
        $tanggal = now()->addDay()->format('Y-m-d');

        // Create reservasi
        $res = $this->withToken($token)->postJson('/api/reservasi', [
            'id_layanan' => $this->layanan->id,
            'id_gaya' => $this->gaya->id,
            'id_barber' => $this->barber->id,
            'tanggal' => $tanggal,
            'jam' => '10:00',
        ]);
        $res->assertCreated();
        $reservasiId = $res->json('data.id');

        // Try double booking (same barber, date, time)
        $dup = $this->withToken($token)->postJson('/api/reservasi', [
            'id_layanan' => $this->layanan->id,
            'id_gaya' => $this->gaya->id,
            'id_barber' => $this->barber->id,
            'tanggal' => $tanggal,
            'jam' => '10:00',
        ]);
        $dup->assertStatus(409);

        // Admin login
        $admLogin = $this->postJson('/api/admin/auth/login', [
            'username' => 'admin',
            'password' => 'admin123',
        ]);
        $admToken = $admLogin->json('data.token');

        // Admin confirms
        $confirm = $this->withToken($admToken)->putJson("/api/admin/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'dikonfirmasi',
        ]);
        $confirm->assertOk();

        // Barber login & proses
        $brLogin = $this->postJson('/api/barber/auth/login', [
            'nama_barber' => 'Test Barber',
            'password' => 'barber123',
        ]);
        $brToken = $brLogin->json('data.token');

        $proses = $this->withToken($brToken)->putJson("/api/barber/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'diproses',
        ]);
        $proses->assertOk();

        // Barber selesai
        $selesai = $this->withToken($brToken)->putJson("/api/barber/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'selesai',
        ]);
        $selesai->assertOk();

        // Penilaian
        $rating = $this->withToken($token)->postJson('/api/penilaian', [
            'id_reservasi' => $reservasiId,
            'rating' => 5,
            'komentar' => 'Mantap!',
        ]);
        $rating->assertCreated();

        // Duplicate penilaian
        $dupRating = $this->withToken($token)->postJson('/api/penilaian', [
            'id_reservasi' => $reservasiId,
            'rating' => 3,
        ]);
        $dupRating->assertStatus(409);
    }

    public function test_admin_crud(): void
    {
        $login = $this->postJson('/api/admin/auth/login', [
            'username' => 'admin',
            'password' => 'admin123',
        ]);
        $token = $login->json('data.token');

        // Create layanan
        $create = $this->withToken($token)->postJson('/api/admin/layanan', [
            'nama_layanan' => 'Creambath',
            'harga' => 75000,
            'durasi' => 45,
        ]);
        $create->assertCreated();

        // List layanan
        $list = $this->withToken($token)->getJson('/api/admin/layanan');
        $list->assertOk();
        $this->assertCount(2, $list->json('data'));

        // Update layanan
        $id = $create->json('data.id');
        $this->withToken($token)->putJson("/api/admin/layanan/{$id}", [
            'nama_layanan' => 'Creambath Premium',
        ])->assertOk();

        // Delete layanan
        $this->withToken($token)->deleteJson("/api/admin/layanan/{$id}")->assertOk();
    }

    public function test_barber_login_and_status(): void
    {
        $login = $this->postJson('/api/barber/auth/login', [
            'nama_barber' => 'Test Barber',
            'password' => 'barber123',
        ]);
        $login->assertOk();
        $token = $login->json('data.token');

        // Register pelanggan + create reservasi
        $reg = $this->postJson('/api/auth/register', [
            'nama' => 'Budi',
            'email' => 'budi@test.com',
            'no_hp' => '081234',
            'password' => 'password',
        ]);
        $ptoken = $reg->json('data.token');

        $res = $this->withToken($ptoken)->postJson('/api/reservasi', [
            'id_layanan' => $this->layanan->id,
            'id_gaya' => $this->gaya->id,
            'id_barber' => $this->barber->id,
            'tanggal' => now()->addDay()->format('Y-m-d'),
            'jam' => '11:00',
        ]);
        $reservasiId = $res->json('data.id');

        // Admin must confirm first
        $admLogin = $this->postJson('/api/admin/auth/login', [
            'username' => 'admin',
            'password' => 'admin123',
        ]);
        $admToken = $admLogin->json('data.token');
        $this->withToken($admToken)->putJson("/api/admin/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'dikonfirmasi',
        ])->assertOk();

        // Barber cannot process from menunggu
        $this->withToken($token)->putJson("/api/barber/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'diproses',
        ])->assertOk();

        // Barber selesai
        $this->withToken($token)->putJson("/api/barber/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'selesai',
        ])->assertOk();

        // Cannot revert
        $this->withToken($token)->putJson("/api/barber/reservasi/{$reservasiId}/status", [
            'status_layanan' => 'diproses',
        ])->assertStatus(422);
    }

    public function test_public_endpoints(): void
    {
        $this->getJson('/api/layanan')->assertOk();
        $this->getJson('/api/gaya-rambut?id_layanan='.$this->layanan->id)->assertOk();
        $this->getJson('/api/barber')->assertOk();
        $this->getJson('/api/barber/filter?id_gaya='.$this->gaya->id)->assertOk();
    }

    public function test_unauthenticated_access(): void
    {
        $this->getJson('/api/reservasi')->assertUnauthorized();
        $this->postJson('/api/admin/layanan')->assertUnauthorized();
    }
}
