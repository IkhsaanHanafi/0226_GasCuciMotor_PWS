# GasCuciMotor – REST API Layanan Cuci Motor (PWS)

Project Akhir Pengembangan Web Service 2026 – Universitas Muhammadiyah Yogyakarta

| | |
|---|---|
| Nama | Ikhsaan Hanafi |
| NIM | 20240140226 |
| Repository | [0226_GasCuciMotor_PWS](https://github.com/IkhsaanHanafi/0226_GasCuciMotor_PWS) |
| Deployment Vercel | https://0226-gas-cuci-motor-pws.vercel.app |
| Swagger UI | https://0226-gas-cuci-motor-pws.vercel.app/api-docs |
| ERD (Google Docs) | [Dokumen ERD dan UCD](https://docs.google.com/document/d/1XiaP8GVPTKeleBXunMkSXiMg5t1cX0VUifCGfN10vRU/edit?usp=sharing) |
| Use Case Diagram (Google Docs) | [Dokumen ERD dan UCD](https://docs.google.com/document/d/1XiaP8GVPTKeleBXunMkSXiMg5t1cX0VUifCGfN10vRU/edit?usp=sharing) |

## Deskripsi
GasCuciMotor adalah backend REST API berbasis Express.js, Sequelize, dan PostgreSQL (Supabase) untuk mengelola usaha cuci motor. Customer bisa mendaftarkan motornya dan memesan layanan cuci dengan nomor antrian otomatis. Admin mengelola layanan, karyawan, customer, proses pencucian, dan status pembayaran. Akses diamankan dengan JWT (access token dan refresh token) serta role `admin` dan `customer`.

## Fitur Berdasarkan Role
**Admin**
- Kelola layanan, karyawan, customer, dan motor (lihat, cari, tambah, ubah, hapus)
- Kelola semua pesanan: tugaskan karyawan, ubah status cuci, dan catat pembayaran

**Customer**
- Register, login, dan logout
- Lihat daftar layanan
- Kelola motor sendiri
- Buat pesanan, lihat pesanan sendiri, dan batalkan selama masih `menunggu`

## Teknologi
Node.js, Express 5, Sequelize, PostgreSQL (Supabase), JWT, bcrypt, Swagger UI.

## Fitur
- Register, login, refresh token, dan logout
- Dua role: `admin` dan `customer`
- CRUD + pencarian untuk layanan, karyawan, customer, motor, dan pesanan
- Nomor antrian otomatis per tanggal
- Status pesanan (`menunggu`, `dicuci`, `selesai`, `batal`) dan pembayaran (`belum`, `lunas`)

## Skema Database
| Tabel | Isi | Relasi |
|---|---|---|
| `user` | Akun admin dan customer | Punya banyak motor, pesanan, refresh token |
| `refresh_token` | Refresh token aktif | Milik user |
| `motor` | Plat, merk, tipe, warna | Milik user |
| `layanan` | Nama, harga, durasi | Dipakai pesanan |
| `karyawan` | Nama, no HP, status aktif | Menangani pesanan |
| `pesanan` | Tanggal, antrian, status, total, pembayaran | Terhubung ke user, motor, layanan, karyawan |

## Menjalankan di Lokal
1. Clone dan install:
   ```bash
   git clone https://github.com/IkhsaanHanafi/0226_GasCuciMotor_PWS.git
   cd 0226_GasCuciMotor_PWS
   npm install
   ```
2. Buat file `.env`:
   ```env
   PORT=3000
   DATABASE_URL=postgresql://user:password@host:5432/database
   JWT_SECRET=isi_dengan_string_acak
   JWT_REFRESH_SECRET=isi_dengan_string_acak_lain
   ```
3. Buat tabel, akun admin, dan data layanan awal:
   ```bash
   node src/seed-admin.js "Admin" admin@example.com password_admin
   ```
4. Jalankan server:
   ```bash
   node src/server.js
   ```

Dokumentasi Swagger: `http://localhost:3000/api-docs`

## Autentikasi
Login lewat `POST /auth/login`, lalu kirim access token di setiap request terproteksi:

```
Authorization: Bearer <accessToken>
```

Access token berlaku 15 menit, refresh token 7 hari.

## Endpoint

### Umum
| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/` | Info API |
| GET | `/health` | Cek koneksi database |
| GET | `/openapi.json` | Spesifikasi OpenAPI |
| GET | `/api-docs` | Swagger UI |

### Auth
| Method | Endpoint | Body |
|---|---|---|
| POST | `/auth/register` | `nama`, `email`, `password`, opsional `no_hp`, `alamat` |
| POST | `/auth/login` | `email`, `password` |
| POST | `/auth/refresh` | `refreshToken` |
| POST | `/auth/logout` | `refreshToken` (perlu access token) |

### CRUD
Setiap resource punya pola yang sama:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/{resource}?search=kata` | Daftar dan cari |
| GET | `/{resource}/{id}` | Detail |
| POST | `/{resource}` | Tambah |
| PUT | `/{resource}/{id}` | Ubah |
| DELETE | `/{resource}/{id}` | Hapus |

| Resource | Hak akses | Field saat tambah (* wajib) |
|---|---|---|
| `layanan` | Lihat: semua user login. Tambah/ubah/hapus: admin | `nama`*, `harga`*, `durasi_menit`*, `deskripsi`, `is_aktif` |
| `karyawan` | Admin | `nama`*, `no_hp`, `is_aktif` |
| `customers` | Admin | `nama`*, `email`*, `password`*, `no_hp`, `alamat` |
| `motor` | Customer: motor sendiri. Admin: semua | `plat`*, `merk`, `tipe`, `warna`, `user_id` (wajib untuk admin) |
| `pesanan` | Customer: pesanan sendiri, hapus hanya admin | `motor_id`*, `layanan_id`*, `tanggal` (YYYY-MM-DD, default hari ini), `catatan` |

### Aturan Update Pesanan
- Customer hanya bisa mengubah `catatan` atau membatalkan (`status: "batal"`) selama status masih `menunggu`.
- Admin bisa mengubah `status`, `karyawan_id`, `status_bayar`, dan `catatan`.

### Contoh
```http
POST /pesanan
Authorization: Bearer <accessToken>
Content-Type: application/json

{ "motor_id": 1, "layanan_id": 1, "catatan": "Cepat ya" }
```

## Struktur Folder
```
src/
  config/        koneksi database
  controllers/   controller auth
  docs/          OpenAPI dan Swagger UI
  middleware/    auth, role, error handler
  models/        model Sequelize dan relasi
  repositories/  query auth
  routes/        route tiap resource
  services/      logika auth
  utils/         helper CRUD dan validasi
```

## Status Fitur
Keterangan: ✅ Selesai · ⏳ Belum

| Fitur | Status | Update terakhir |
|---|---|---|
| Inisialisasi project | ✅ | 28/12/2026 |
| Koneksi database (termasuk SSL Supabase) | ✅ | 29/12/2026 |
| Model dan relasi | ✅ | 28/12/2026 |
| Middleware auth, role, dan error handler | ✅ | 28/12/2026 |
| Autentikasi (register, login, refresh, logout) | ✅ | 29/12/2026 |
| CRUDS layanan, customer, motor, pesanan | ✅ | 28/12/2026 |
| CRUDS karyawan | ✅ | 29/12/2026 |
| Dokumentasi Swagger | ✅ | 28/12/2026 |
| Deployment Vercel | ✅ | 29/12/2026 |
| ERD dan Use Case Diagram | ✅ | 29/12/2026 |

## Progress Mingguan
### Minggu 1 dan 2 (28–29 Desember 2026)
**1**
- Inisialisasi project, server Express, health check, dan koneksi PostgreSQL
- Membuat model user, motor, layanan, karyawan, pesanan, refresh token, dan relasinya
- Membuat seed admin dan layanan, error handler, serta middleware auth dan role
- Membuat autentikasi, helper CRUDS, route semua resource, dan dokumentasi Swagger

**2**
- Memperketat validasi register dan karyawan
- Menambahkan koneksi SSL untuk Supabase
- Menambahkan dependency `jsonwebtoken` dan pesan di endpoint root

- Deployment ke Vercel serta melengkapi dokumen ERD dan Use Case Diagram

**Rencana berikutnya:** menguji seluruh endpoint di Vercel dan memperbaiki temuan dari pengujian.
