# Unand Hub Mobile

Aplikasi Expo/React Native untuk **mitra** dan **dosen** dalam alur pengabdian: mencari dosen, berkomunikasi, mengirim submission, mengelola project, dan mencatat logbook. Dashboard admin merupakan aplikasi web terpisah dan tidak termasuk repo ini.

## Dokumentasi

1. [Produk dan alur](docs/PRODUCT.md) — aktor, tujuan, batas versi pertama.
2. [Spesifikasi fitur mobile](docs/MOBILE.md) — layar, aturan, endpoint yang direncanakan, dan kondisi menunggu API.
3. [Arsitektur dan status implementasi](docs/ARCHITECTURE.md) — keputusan teknis serta perbedaan antara rencana dan kode saat ini.
4. [Rencana kerja](docs/TODO.md) — tahapan pengembangan mobile.

Dokumen ini diselaraskan dari vault `unand-hub-fe` (`PRODUCT.md`, `ARCHITECTURE.md`, `TODO-MOBILE.md`, dan `specs/mobile/`) di `/home/frhn12/Projects/Ngoding/unand-hub-fe`. Spesifikasi API di repo `unand-hub-api/specs/` adalah rujukan utama untuk kontrak endpoint dan perilaku bisnis; pastikan versi terbaru sebelum mengimplementasikan fitur. Status **menunggu API** di dokumen ini mengikuti catatan vault saat sinkronisasi, bukan pemeriksaan langsung ke server.

## Status repo

Masih template Expo SDK 57 dengan Expo Router di `src/app/`. Layar autentikasi, profil, pencarian dosen, submission, project, chat, dan notifikasi belum diimplementasikan. Daftar kebutuhan di `docs/` adalah target, bukan daftar fitur yang sudah berjalan.

## Menjalankan

```bash
npm install
npx expo start
```

Untuk pemeriksaan: `npx expo lint` dan `npx tsc --noEmit`.
