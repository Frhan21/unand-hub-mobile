# 01: Selaraskan kontrak service mobile

**What to build:** Perbaiki service/type Users, Academic, dan Post agar mengikuti kontrak backend, lalu lindungi request/response behavior dengan unit test Jest pada batas HTTP.

**Blocked by:** Tidak ada blocker kode; runtime contract verification tetap pending.

**Status:** resolved

- [x] Academic memakai endpoint publik, query yang benar, default `per_page=20`, dan key `study_programs`.
- [x] Post list mengirim search/pagination dan detail meng-encode ID.
- [x] DTO Post memakai field serializer backend termasuk `cover_url` dan safe author.
- [x] DTO Dosen aman terhadap field privat/opsional/null dan memuat `image_url`.
- [x] Unit test memverifikasi URL/query, auth behavior, response payload, detail ID, dan error.
- [x] `docs/MOBILE.md` dan `docs/TODO.md` mencatat service foundation tanpa mengklaim UI/runtime verified.
- [x] Test suite, lint, dan typecheck lulus.

## Comments

Selesai 30 Oktober 2026. Academic diperbaiki ke default 20 dan key `study_programs`; Post kini mengirim query, memakai nama detail konsisten, dan DTO mengikuti serializer backend; DTO Users/Academic dibuat null-safe sesuai backend. Ditambahkan test Academic dan Post serta cakupan filter UUID Users.

Verifikasi akhir: typecheck lulus, lint tanpa warning, 15 suite / 79 test lulus. Code review ditindaklanjuti untuk DTO Academic, error Academic, default pagination Post, dan filter UUID Users. UI dan runtime contract smoke check tetap pending.
