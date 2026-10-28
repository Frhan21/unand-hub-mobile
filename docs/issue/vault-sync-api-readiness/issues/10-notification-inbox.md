# 10: Implementasikan inbox notifikasi aman

**What to build:** Hadirkan inbox page-based, unread count, read/read-all, lifecycle refresh, dan deep-link aman dengan fallback message ketika target tidak tersedia.

**Blocked by:** 02: Verifikasi runtime kontrak ready-for-mobile; 04: Implementasikan auth dan session foundation

**Status:** blocked

- [ ] List memakai page/per-page dan badge memakai count server.
- [ ] Read/read-all konsisten dengan server dan menangani `data:null`.
- [ ] Nullable/omitted actor, target, dan read fields tidak menyebabkan crash.
- [ ] Hanya submission/project/conversation yang dipertimbangkan untuk navigasi.
- [ ] Target unsupported/unavailable tetap menampilkan message tanpa navigasi.
- [ ] Test pagination/fallback/deep-link lulus bersama lint, typecheck, dan smoke Android.
