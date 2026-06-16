# F3 Barbershop — AGENTS.md

**Laravel 12** (PHP 8.2+) + **MySQL** (XAMPP) backend, **React 19 SPA** frontend in `frontend/`.

## Commands

| Action | Command |
|---|---|
| Full dev stack | `composer dev` (runs serve + queue:listen + pail + Vite concurrently) |
| Backend only | `php artisan serve` |
| Frontend only | `cd frontend && npm run dev` |
| Build frontend | `cd frontend && npm run build` |
| Run all tests | `php artisan test` |
| Single test | `php artisan test --filter=TestName` |
| Lint PHP | `./vendor/bin/pint` |
| Lint JS | `cd frontend && npm run lint` |
| Migrate & seed | `php artisan migrate:fresh --seed` |
| Tinker | `php artisan tinker` |

## Database & env

- **DB**: MySQL, database `f3_barbershop`, root/no password (XAMPP default).
- **Queue / Cache / Session**: all use `database` driver.
- **Mail**: `log` driver (writes to `storage/logs/laravel.log`).
- **Testing**: `phpunit.xml` already has `DB_CONNECTION=sqlite :memory:` — no changes needed.
- `.env` is tracked; copy `.env.example` for fresh setup.

## FK naming convention

All FK columns use `id_*` (e.g. `id_pelanggan`, `id_barber`) — **always specify the key in `belongsTo` / `hasMany` / `hasOne`**.

```php
$this->belongsTo(Pelanggan::class, 'id_pelanggan');
$this->hasMany(Reservasi::class, 'id_pelanggan');
$this->belongsToMany(GayaRambut::class, 'spesialisasi_barbers', 'id_barber', 'id_gaya');
```

## Multi-auth (Sanctum)

Three guards in `config/auth.php`:

| Guard | Model | Extends |
|---|---|---|
| `pelanggan` | `Pelanggan` | `User` (authenticatable) |
| `admin` | `Admin` | `User` (authenticatable) |
| `barber` | `Barber` | `Model` (not `User`, but uses `HasApiTokens`) |

Use `Auth::guard('pelanggan')`, `Auth::guard('admin')`, `Auth::guard('barber')`.

All three models use `HasApiTokens`. Auth via Bearer tokens.

## API routes (`routes/api.php`)

All prefixed `/api`. Key groups:

| Group | Middleware | Routes |
|---|---|---|
| Public | none | POST `/auth/register`, `/auth/login`; GET `/layanan`, `/gaya-rambut`, `/barber`, `/barber/filter` |
| Pelanggan | `auth:pelanggan` | GET `/auth/me`, POST `/auth/logout`; GET/POST `/reservasi`; POST `/penilaian` |
| Admin | `auth:admin` (prefix `/admin`) | GET/POST `/layanan`, `/barber`, `/gaya-rambut`, `/spesialisasi`; GET `/reservasi`; PUT `/reservasi/{reservasi}/status` — also `/auth/me` and `/auth/logout` |
| Barber | `auth:barber` (prefix `/barber`) | GET `/reservasi`; PUT `/reservasi/{reservasi}/status` — also `/auth/me` and `/auth/logout` |

- Admin/barber status endpoints use **route model binding** (`{reservasi}` resolves `Reservasi` instance).
- `GET /barber` only returns active barbers. Filter by specialization: `GET /barber/filter?id_gaya=`.
- `Barber::aktif()` scope available for querying active barbers.

## Reservasi status flow

`menunggu` → `diproses` → `selesai` (or `dibatalkan`). Cannot revert. Penilaian only after `selesai`, once per reservasi.

## Testing

- `tests/Feature/ApiTest.php` uses `RefreshDatabase` trait and `DB_CONNECTION=sqlite :memory:` (already configured).
- Any test that writes to custom tables **must** use `RefreshDatabase`.
- `tests/Unit` tests extend `PHPUnit\Framework\TestCase` (no Laravel boot).

## Frontend (`frontend/`)

- **Stack**: React 19, React Router 7, Axios, Tailwind CSS v4, Vite 8.
- Dev server on `127.0.0.1:5173`, proxies `/api` and `/storage` to `http://127.0.0.1:8000`.
- Run separately: `cd frontend && npm run dev`.
- ESLint config in `frontend/eslint.config.js`.
