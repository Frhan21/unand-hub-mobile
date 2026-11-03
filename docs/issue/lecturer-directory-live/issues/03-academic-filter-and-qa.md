# 03: Tambahkan filter akademik dan quality pass

**What to build:** Tambahkan bottom sheet Filter dengan pemilih Fakultas dan Program Studi yang searchable/lazy, sambungkan draft/apply/reset ke directory API, lalu selesaikan QA Android dan dokumentasi.

**Blocked by:** 02: Integrasikan daftar dan pencarian Dosen live

**Status:** blocked

- [x] Tombol Filter membuka bottom sheet yang aman terhadap safe area, keyboard, backdrop, dan Android back.
- [x] Fakultas dan Program Studi independen serta menyimpan UUID + label.
- [x] Setiap pemilih memuat 10 opsi awal, mencari dengan debounce, dan lazy-load halaman berikutnya.
- [x] Request pencarian master lama dibatalkan/diabaikan dan tidak menimpa hasil baru.
- [x] `/academic/prodi` tidak pernah menerima `faculty_id`.
- [x] Draft pilihan tidak mengubah daftar sampai `Terapkan Filter`; Reset menghapus draft.
- [x] Tombol Filter menunjukkan jumlah filter aktif dengan teks/angka, bukan warna saja.
- [x] Loading, empty, error/retry, dan end-of-list tersedia pada kedua pemilih.
- [x] Jest pure filter model, test suite penuh, lint, typecheck, dan mechanical design detector lulus.
- [ ] Smoke Android memeriksa small phone, keyboard, list pagination, selector pagination, focus/touch target, dan fallback image.
- [x] `docs/MOBILE.md` dan `docs/TODO.md` diperbarui sesuai hasil nyata.
- [x] Quality pass statis ditindaklanjuti dan hasil dicatat tanpa commit/push.

Ticket tetap blocked sampai smoke Android selesai.

## Comments

Implementasi selesai 30 Oktober 2026: modal filter aksesibel tanpa dependency baru, dua master picker independen dengan debounce/pagination/stale guard, draft apply/reset, active count, dan UUID tersambung ke request direktori. Review ditindaklanjuti untuk partial failure pencarian, retry halaman picker, duplicate-request guard, safe area/keyboard, empty state filter, dan fetch saat modal tertutup. Verifikasi akhir: 16 suite / 80 test lulus, typecheck lulus, lint lulus, dan mechanical design detector tanpa temuan. Smoke Android tidak dijalankan karena environment agent tidak memiliki `adb` atau emulator/perangkat; acceptance item tersebut tetap terbuka. Tidak ada commit/push.
