# 01: Tambahkan navigasi kembali detail Dosen

**What to build:** Lindungi perilaku kembali dengan test, lalu tambahkan AppBar standar ke detail Dosen dengan back-stack behavior dan fallback Direktori Dosen untuk deep link.

**Blocked by:** none

**Status:** resolved

- [x] Test membuktikan riwayat navigasi memakai `back` tanpa menjalankan fallback.
- [x] Test membuktikan ketiadaan riwayat memakai `replace('/dosen')` tanpa menjalankan `back`.
- [x] Detail Dosen yang ditemukan menampilkan AppBar berjudul **Detail Dosen** di atas hero.
- [x] Tombol kembali memakai komponen bersama dengan label aksesibilitas dan target sentuh yang sesuai.
- [x] State Dosen tidak ditemukan memakai perilaku kembali yang sama.
- [x] `WorkHeader` tidak menggandakan top safe-area inset setelah AppBar ditambahkan.
- [x] Test suite, lint, dan typecheck lulus.
- [x] Mechanical design detector dan smoke test Android dijalankan bila environment tersedia.
- [x] Code review ditindaklanjuti dan hasil dicatat di Comments.
- [x] `git status` dan `git diff --stat` ditampilkan tanpa commit/push.

## Comments

Selesai 30 Oktober 2026. Ditambahkan AppBar standar berjudul **Detail Dosen** pada state berhasil dan tidak ditemukan. Helper navigasi memakai `router.back()` saat stack memiliki riwayat dan `router.replace('/dosen')` untuk deep link tanpa riwayat.

Test baru mencakup kedua cabang navigasi. Seluruh 12 test suite (69 test), lint, dan typecheck lulus. Impeccable detector tidak menemukan pelanggaran. Review menemukan top safe-area sempat hilang; `SafeAreaContainer` dikembalikan ke konfigurasi default dan `WorkHeader insetTop={false}` dipertahankan. Smoke test Android memakai Metro yang sudah berjalan pada port 8081; screenshot emulator mengonfirmasi status bar, tombol kembali, judul app bar, dan hero tersusun tanpa overlap.
