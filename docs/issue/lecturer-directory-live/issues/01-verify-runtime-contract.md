# 01: Verifikasi runtime kontrak direktori

**What to build:** Jalankan smoke check aman terhadap endpoint Users dan Academic, cocokkan payload dengan DTO/service mobile, dan perbaiki kontrak lokal bila runtime berbeda dari Approved spec.

**Blocked by:** Tidak ada blocker kode; membutuhkan API aktif dan kredensial akun Mitra yang tersedia melalui environment lokal.

**Status:** resolved

- [x] Login smoke test berhasil tanpa mencetak atau menyimpan kredensial/token.
- [x] `/users` list, pencarian `name`, pencarian `expertise`, dan filter UUID diverifikasi dengan `per_page=10`.
- [x] `/academic/faculties` dan `/academic/prodi` default/search/pagination diverifikasi dengan `per_page=10`.
- [x] Bentuk `data.users`, `data.faculties`, `data.study_programs`, `data.meta`, serta nullability field public Dosen dicatat tanpa data privat.
- [x] DTO/service dan unit test batas HTTP diperbaiki bila runtime berbeda dari kontrak lokal.
- [x] Tidak ada token, password, email, telepon, atau payload privat masuk log/repo.
- [x] Lint, typecheck, dan test service lulus.

## Comments

Runtime smoke check lulus pada 30 Oktober 2026 melalui API lokal WSL. Login Mitra, list Users, pencarian nama/kepakaran, kombinasi UUID akademik, serta list/search Fakultas dan Program Studi mengembalikan HTTP 200 dengan `data.meta` canonical. Payload list Dosen hanya memuat field public `id`, `name`, `role`, `is_active`, dan `dosen_profile`; profile runtime saat ini memuat `expertise`, `faculty`, `study_program`, dan `nidn`, tanpa `image_url` atau `summary`. Nilai kredensial, token, dan payload privat tidak dicatat.
