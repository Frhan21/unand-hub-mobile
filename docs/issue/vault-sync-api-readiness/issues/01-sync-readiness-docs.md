# 01: Sinkronkan readiness docs dan ticket

**What to build:** Selaraskan dokumentasi mobile dan ticket dengan register DTO terbaru agar setiap domain dibedakan sebagai blocked, ready-for-mobile, verified, atau not-ready dan seluruh kontrak lama yang salah dihapus.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] Docs dan ticket memakai `faculty_id`/`study_program_id`, bukan filter nama legacy.
- [x] Profil dan attachment profil tercatat ready-for-mobile, pending runtime verification.
- [x] Attachment publik melarang `file_path`; logbook tercatat image-only maksimal lima.
- [x] Auth dan SUBMISSION-01 tetap blocked; chat tetap not-ready.
- [x] Vault dan repo tetap sinkron tanpa menimpa perubahan lokal awal.
- [x] Pemeriksaan konsistensi dan whitespace docs lulus.

## Comments

Readiness repo telah diselaraskan dengan register vault 26 Oktober 2026. Tidak ada source aplikasi yang diubah pada ticket ini.
