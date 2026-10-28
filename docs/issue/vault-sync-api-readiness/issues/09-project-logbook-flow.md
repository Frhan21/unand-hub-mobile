# 09: Implementasikan Project dan logbook

**What to build:** Hadirkan list/detail Project, status actions, serta list/create/detail/edit/delete logbook dengan attachment gambar dan authorization yang benar.

**Blocked by:** 02: Verifikasi runtime kontrak ready-for-mobile; 08: Implementasikan submission end-to-end

**Status:** blocked

- [ ] Project detail memakai route ID aktual dan submission summary server.
- [ ] Request completion, complete, dan cancel mengikuti role/participant/status.
- [ ] Logbook write hanya saat Project active dan mutation hanya oleh creator.
- [ ] Date/time parser mengikuti payload runtime verified.
- [ ] Attachment hanya detected image, maksimum lima, tanpa raw storage path.
- [ ] Test role/status/date/pagination lulus bersama lint, typecheck, dan smoke Android.
