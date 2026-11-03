# Spec: Service contract fixes

## Problem

Service Academic dan Post belum sepenuhnya mengikuti kontrak backend. Academic memakai default pagination 10 dan salah menamai key `study_programs`; Post membentuk query tetapi tidak mengirimkannya serta memakai field cover yang keliru. DTO Dosen juga menganggap field privat/opsional selalu tersedia.

## Decisions

- Feature slug: `service-contract-fixes`.
- Scope hanya service/type Users, Academic, dan Post; UI tetap fixture.
- Academic memakai default `page=1`, `per_page=20`, key `faculties`/`study_programs`, dan endpoint publik.
- Post mengirim `search`, `page`, dan `per_page`; default `per_page=20`; DTO mengikuti `cover_url`, nullable `published_at`, dan optional safe author.
- DTO Dosen mengikuti serializer backend: email opsional/null, `dosen_profile` opsional/null, dan field profil nullable termasuk `image_url`.
- Runtime contract verification tetap pending. Berita tidak dihubungkan ke UI karena masih di luar scope live mobile.

## Testing seam

Unit test Jest pada batas HTTP memverifikasi URL/query, default pagination, auth behavior, ID encoding, response shape, dan propagasi `ApiError`. Tidak menambah dependency atau render-test runner.

## Acceptance criteria

- Academic faculties/prodi mengirim query yang dikontrak dengan default 20 dan mempertahankan metadata.
- Tipe respons prodi memakai `study_programs`.
- Post list benar-benar mengirim query dan detail meng-encode ID.
- DTO Post dan Dosen selaras dengan serializer backend yang disetujui.
- Unit test, lint, dan typecheck lulus.
- Dokumentasi status menyatakan service siap diuji tetapi UI dan runtime verification belum selesai.

## Out of scope

Integrasi layar, pagination UI, runtime API smoke check, perubahan backend, dan aktivasi berita sebagai fitur live.
