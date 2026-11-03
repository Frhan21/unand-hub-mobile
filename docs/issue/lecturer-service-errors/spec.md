# Spec: Lecturer service errors

## Problem

Service dosen belum mempertahankan metadata pagination, detail memakai nama/parameter yang keliru, request terautentikasi belum ditandai, dan perilaku error belum diuji.

## Decisions

- `getDosen` mengembalikan `DosenListResponse` (`users` + `meta`).
- Query memakai satu `?`, `role=dosen`, dan parameter opsional yang dikontrak.
- List dan detail memakai session terautentikasi.
- Detail bernama `getDosenById(id)`.
- `ApiError.message` backend diteruskan ke caller untuk ditampilkan; service tidak mengubah pesan.
- Scope hanya service, type terkait, dan unit test; layar tetap fixture.

## Testing seam

Unit test Jest pada batas HTTP: URL/query, Authorization, payload list/detail, dan propagasi error backend.

## Out of scope

Integrasi layar direktori, pagination UI, master akademik, runtime contract verification, dan perubahan API client.
