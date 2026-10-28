# 03: Redesign discovery Mitra dan review submission Dosen

**What to build:** Hadirkan alur Mitra dari direktori/profil Dosen ke submission, serta antrian/detail review Dosen berbasis fixture yang jujur selama baseline submission masih blocked.

**Blocked by:** 01: Bangun role shell dan state/action model; 02: Redesign empat tab dan Beranda role-aware

**Status:** resolved

- [x] Direktori Mitra mendukung pola search/filter yang siap memetakan ke `name`, `expertise`, UUID `faculty_id`, dan UUID `study_program_id`.
- [x] Profil publik Dosen tidak menampilkan NIP, email, telepon, atau data yang belum dikonfirmasi public DTO.
- [x] Mitra melihat CTA chat mock dan ajukan pengabdian; Dosen hanya mendapat deep-link read-only tanpa CTA pengajuan.
- [x] Submission create membawa stable lecturer ID/context, bukan nama display saja, dan menjelaskan batas attachment maksimal tiga file/20 MB.
- [x] List/detail review Dosen jelas berlabel fixture/non-live dan tidak mengunci status creation, timestamp, urutan, enum, atau mapper API blocked.
- [x] CTA review/create berfungsi terhadap route/mock state yang jelas atau dinonaktifkan dengan alasan; tidak ada Pressable inert.
- [ ] Unit test role guard dan CTA availability, lint, serta typecheck lulus; smoke Android menunggu perangkat/emulator (dilacak di ticket 07).

## Comments

Selesai. Model baru (TDD): `dosen-directory.ts` (`filterLecturers` — query+filter bekerja nyata; filter saat ini diturunkan dari label fixture dan seam pemetaan UUID API tetap menunggu kontrak runtime) dan `submission-actions.ts` (aksi hanya tersedia bila fixture `decisionPending` dan `inUserScope`: Mitra → `cancel`, Dosen → `accept`/`reject`; item settled/out-of-scope read-only). Model tidak mengunci enum status submission API yang masih blocked.

Direktori & detail dosen: **NIP dihapus** dari seluruh UI publik; header detail memakai band Heritage + kepakaran; CTA chat & "Ajukan Kolaborasi" hanya Mitra — Dosen melihat profil read-only dengan penjelasan; riwayat pengabdian diberi MockTag. Pengajuan membawa `params: { dosen: lecturer.id }` (stable ID).

Form create (`submission/new.tsx`): fields memakai `AuthField` (pola aman fokus Android, kini mendukung multiline + `inputClassName`); dosen tujuan dari fixture by ID dengan fallback "pilih dosen dulu" → `/dosen`; konsultasi chat adalah Link nyata; unggah berkas **disabled dengan alasan jujur** (integrasi menyusul, batas 3×20 MB tetap dijelaskan); submit punya busy state + guard ganda + banner "belum terkirim ke server".

Detail submission (`submission/[id].tsx`): data fixture dibatasi `audience` per role (fallback WorkEmpty bila tidak ada/di luar scope), tanpa timestamp atau enum API blocked; band Heritage + MockTag, lampiran tanpa ikon unduh inert, dan panel keputusan per matrix — Mitra: batalkan; Dosen: terima/tolak dengan alasan wajib; hasil aksi berubah lokal dengan banner "belum tersinkron ke server". Ikon dots/inert dihapus.

Catatan: smoke Android dijadwalkan ticket 07. Quality gate: `tsc --noEmit` ✅, `expo lint` ✅, `npm test` 6 suite / 29 test ✅.
