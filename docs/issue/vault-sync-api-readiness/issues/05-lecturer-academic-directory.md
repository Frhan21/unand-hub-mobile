# 05: Implementasikan direktori Dosen dan master akademik

**What to build:** Ganti mock dengan list/detail Dosen, search, filter fakultas/prodi UUID, pagination, stale-request protection, dan state loading/empty/error yang bekerja end-to-end.

**Blocked by:** 02: Verifikasi runtime kontrak ready-for-mobile; 04: Implementasikan auth dan session foundation

**Status:** blocked

- [ ] `/users` memakai `role=dosen`, `faculty_id`, dan `study_program_id` sesuai kontrak.
- [ ] Fakultas/prodi berasal dari endpoint publik dan `/academic/prodi` tidak menerima `faculty_id`.
- [ ] Search/filter mereset page dan response stale tidak menimpa hasil baru.
- [ ] Detail memakai public-safe fields dan `image_url`, tanpa email/telepon privat.
- [ ] CTA chat tetap unavailable selama CHAT-01 not-ready.
- [ ] Test query/pagination/cancellation lulus bersama lint, typecheck, dan smoke Android.
