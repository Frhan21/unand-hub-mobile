# Arsitektur dan integrasi mobile

Sumber rencana: `unand-hub-fe/ARCHITECTURE.md`; status aktual diperiksa terhadap repo ini. Bagian **Rencana** belum otomatis berarti sudah diterapkan.

## Kondisi saat ini

- Expo SDK 57, React Native, TypeScript, Expo Router (`src/app/`) dengan NativeWind v4 (Tailwind CSS).
- Fondasi desain sudah dipasang: token design system Stitch "Unand Academic Ethos" di `tailwind.config.js` dengan Primary `#018737`, Secondary `#4CAF50`, Tertiary `#FFDD00`, dan Neutral `#F5F7F6`; font Manrope + Inter (`@expo-google-fonts`), ikon Material Design Icons, dan primitives di `src/components/ui/` (`AppText`, `Button`, `Card`, `AppBar`, `OtpInput`, `Screen`/`ScreenScroll`, `SafeAreaContainer`, avatar, chip, search, dan status badge).
- Struktur routing aktif mencakup splash/session placeholder, auth, empat tab utama (Beranda, Chat, Notifikasi, Profil), direktori/detail dosen, serta layar mock submission, project, dan logbook. Semua layar masih UI statis dengan data `src/mocks/data.ts`; belum ada koneksi API, session, upload, keputusan domain, atau persistence.
- Shell mock membedakan tampilan Mitra dan Dosen melalui context memori yang dipilih pada login. Beranda dan Profil menampilkan aktivitas serta informasi role-specific. Ini hanya alat slicing; role final tetap wajib berasal dari `/auth/me` setelah integrasi.
- Belum ada koneksi API atau penyimpanan session. Dependency Axios, secure storage, dan data layer belum terpasang (fase API).
- Dashboard Next.js yang disebut vault berada di luar repo ini. Struktur `mobile/` dan `dashboard/` pada draft vault tidak dipakai: repo ini adalah aplikasi mobile tersendiri.

## Rencana integrasi

- Satu aplikasi untuk mitra dan dosen; navigasi mengikuti role dari `GET /auth/me`. Gunakan route Expo Router di `src/app/` dan simpan komponen, service, serta utilitas di luar direktori route.
- Base path API `/api/v1`; login dengan `identifier` (telepon mitra atau email dosen) dan `password`. Kirim access token sebagai `Authorization: Bearer <access_token>`.
- Simpan access/refresh token di secure storage perangkat; jangan menulis token atau data sensitif ke log. Access token berlaku 12 jam; refresh token berlaku tiga hari, sekali pakai, dan dirotasi.
- Saat 401, lakukan refresh sekali dan ulangi request; bila gagal, bersihkan session dan kembali ke login. Pulihkan session menggunakan `/auth/me` saat aplikasi dibuka. Backend menetapkan izin; UI hanya menyembunyikan aksi yang tidak relevan.
- Semua respons memakai envelope `{code,message,data}`. Paginasi users, projects, dan logbooks berada di `data.meta`; daftar submission hanya memiliki `data.total`. Aksi logout, delete, dan perubahan status berhasil dengan 200, bukan 204.
- Semua aksi persisten chat melalui REST. WebSocket standar `GET /ws` memakai header `Authorization: Bearer <access_token>` dan envelope `{event,data}` untuk `message.new`, `message.read`, `typing.start`, `typing.stop`, dan `conversation.new`. Reconnect dengan jeda 1, 2, 4 detik sampai maksimum 30 detik, lalu ambil pesan tertinggal via REST. Chat harus tetap berfungsi tanpa WebSocket.
- Inbox notifikasi dan push notification belum tersedia di API. Jangan memanggil endpoint rancangan sampai handler backend tersedia.
- Setiap layar/request menyediakan loading, success, empty, dan error state; tombol submit nonaktif selama request berlangsung. Pesan error harus aman dan tidak membocorkan status pendaftaran atau data privat.

## Status domain

| Domain | Kesiapan API dan tampilan yang direncanakan |
| --- | --- |
| Auth dan pencarian dosen | Tersedia. |
| Submission | Tersedia. `submitted` (biru), `accepted` (hijau), `rejected` (merah), `cancelled` (merah). Tidak ada draft UI. |
| Project dan logbook | Tersedia. `active` (hijau), `completion_requested` (kuning), `completed` (abu/hijau gelap), `cancelled` (merah). |
| Chat REST dan WebSocket | Tersedia. |
| Profil/attachment profil | Menunggu API. |
| Inbox notifikasi | Menunggu API. |

Warna adalah panduan UI; status, transisi, authorization, dan pesan error harus mengikuti respons API.
