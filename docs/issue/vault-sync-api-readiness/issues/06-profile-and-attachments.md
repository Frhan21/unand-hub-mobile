# 06: Implementasikan profil Mitra dan attachment

**What to build:** Hadirkan read/partial-update profil, completeness guidance, serta upload/stream foto, SK, dan SIUP menggunakan attachment terklasifikasi dan metadata aman.

**Blocked by:** 02: Verifikasi runtime kontrak ready-for-mobile; 04: Implementasikan auth dan session foundation

**Status:** blocked

- [ ] Completeness mengikuti ordered missing fields backend dan phone number tidak diubah melalui profile update.
- [ ] Form hanya mengirim field berubah serta memiliki validation/pending/error states.
- [ ] Attachment memakai document type photo/sk/siup dan batas maksimal lima.
- [ ] UI memakai authorized URL/original name dan tidak pernah memakai `file_path` atau legacy profile photo.
- [ ] Upload gagal tidak membatalkan update profil yang sudah tersimpan.
- [ ] Test completeness/partial update/upload constraints lulus bersama lint, typecheck, dan smoke Android.
