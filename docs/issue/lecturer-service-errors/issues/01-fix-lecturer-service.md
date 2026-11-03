# 01: Perbaiki service Dosen dan propagasi error

**What to build:** Perbaiki list/detail Dosen agar memakai kontrak response, auth, pagination, dan meneruskan `ApiError.message` backend ke caller.

**Blocked by:** Tidak ada blocker kode; runtime contract verification tetap pending.

**Status:** resolved

- [x] List membentuk query `/users` yang benar dan mengembalikan `users` + `meta`.
- [x] List/detail mengirim request authenticated.
- [x] Detail memakai `getDosenById(id)` tanpa `await` pada string.
- [x] Error backend tetap berupa `ApiError` dengan message backend.
- [x] Unit test, lint, dan typecheck lulus.

## Comments

- Menambahkan 3 unit test untuk query/default pagination, auth, detail ID encoding, dan error message backend.
- Verifikasi: lint lulus, typecheck lulus, 13 suite/72 test lulus.
- Runtime contract smoke check tetap pending.
