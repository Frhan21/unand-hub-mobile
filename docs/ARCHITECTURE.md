# Arsitektur dan integrasi mobile

Sumber rencana: `unand-hub-fe/ARCHITECTURE.md`; status aktual diperiksa terhadap repo ini. Bagian **Rencana** belum otomatis berarti sudah diterapkan.

## Kondisi saat ini

- Expo SDK 57, React Native, TypeScript, Expo Router (`src/app/`), dan komponen contoh bawaan template.
- Belum ada koneksi API, penyimpanan session, alur berdasarkan role, atau layar domain Unand Hub. Dependency Axios, secure storage, dan styling Tailwind-compatible yang disebut dalam vault belum terpasang.
- Dashboard Next.js yang disebut vault berada di luar repo ini. Struktur `mobile/` dan `dashboard/` pada draft vault tidak dipakai: repo ini adalah aplikasi mobile tersendiri.

## Rencana dari vault

- Satu aplikasi untuk mitra dan dosen; navigasi mengikuti role dari `GET /auth/me`. Gunakan route Expo Router di `src/app/` dan simpan komponen, service, serta utilitas di luar direktori route.
- Base path API `/api/v1`; login dengan `identifier` (telepon mitra atau email dosen) dan `password`. Kirim access token sebagai `Authorization: Bearer <access_token>`.
- Simpan access/refresh token di secure storage perangkat; jangan menulis token atau data sensitif ke log. Durasi menurut catatan vault: access token 12 jam, refresh token 3 hari, refresh token sekali pakai dan dirotasi. Verifikasi kembali dengan kontrak API saat integrasi.
- Saat 401, lakukan refresh sekali dan ulangi request; bila gagal, bersihkan session dan kembali ke login. Pulihkan session menggunakan `/auth/me` saat aplikasi dibuka. Backend menetapkan izin; UI hanya menyembunyikan aksi yang tidak relevan.
- Semua aksi chat melalui REST; WebSocket hanya menerima `message.new`, `message.read`, `typing.start`, dan `conversation.new`. Reconnect dengan jeda 1, 2, 4 detik dan seterusnya sampai maksimum 30 detik, lalu ambil pesan tertinggal via REST. Chat harus tetap berfungsi tanpa WebSocket.
- Tanpa push notification: ambil inbox saat aplikasi dibuka, kembali ke foreground, dan setelah aksi utama. Jangan menghitung statistik dari data parsial atau menyimpan cache domain di luar kebutuhan layar.
- Setiap layar/request menyediakan loading, success, empty, dan error state; tombol submit nonaktif selama request berlangsung. Pesan error harus aman dan tidak membocorkan status pendaftaran atau data privat.

## Status domain

| Domain | Status dan tampilan yang direncanakan |
| --- | --- |
| Submission | `submitted` (biru), `accepted` (hijau), `rejected` (merah), `cancelled` (merah). Tidak ada draft UI. |
| Project | `active` (hijau), `completion_requested` (kuning), `completed` (abu/hijau gelap), `cancelled` (merah). |

Warna adalah panduan UI; status dan transisi harus mengikuti respons API. Endpoint yang belum tersedia tidak dipanggil dan layarnya tetap ditandai **menunggu API**.
