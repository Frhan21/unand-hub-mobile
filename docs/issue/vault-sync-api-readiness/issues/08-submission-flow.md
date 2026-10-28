# 08: Implementasikan submission end-to-end

**What to build:** Hadirkan create/list/detail submission, profile-incomplete recovery, attachment upload/retry, cancel, accept/reject, dan navigasi ke Project hasil server.

**Blocked by:** 02: Verifikasi runtime kontrak ready-for-mobile; 04: Implementasikan auth dan session foundation; 05: Implementasikan direktori Dosen dan master akademik; 07: Selesaikan baseline submission list/detail

**Status:** blocked

- [ ] Form mengirim Dosen tujuan dan field final tanpa draft atau ID hard-coded.
- [ ] Incomplete profile menampilkan ordered missing fields dan mengarahkan ke profil.
- [ ] Attachment dibuat setelah submission, maksimal tiga/20 MB, memakai metadata aman tanpa `file_path`.
- [ ] Cancel/accept/reject mengikuti ownership/status; reject wajib reason.
- [ ] Accept memakai Project response server; cancel/reject menangani `data:null`.
- [ ] Test status/upload/action guards lulus bersama lint, typecheck, dan smoke Android.
