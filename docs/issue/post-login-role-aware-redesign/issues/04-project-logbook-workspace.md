# 04: Redesign workspace Project dan logbook

**What to build:** Hadirkan list/detail Project serta list/create logbook yang role-aware dan mengikuti project status action matrix secara konsisten.

**Blocked by:** 01: Bangun role shell dan state/action model; 02: Redesign empat tab dan Beranda role-aware

**Status:** resolved

- [x] List Project Mitra menonjolkan kolaborasi/progress; list Dosen menonjolkan project bimbingan dan completion work queue.
- [x] Detail `active`: kedua role dapat menambah logbook sendiri; Mitra dapat mengajukan penyelesaian; Dosen dapat menyelesaikan langsung.
- [x] Detail `completion_requested`: Mitra read-only/menunggu; Dosen melihat tindak lanjut completion yang sesuai.
- [x] Detail `completed`/`cancelled` tidak menampilkan CTA mutasi.
- [x] Logbook dikontekstualkan dengan project ID; write hanya saat project active dan mutation hanya terlihat bagi creator.
- [x] Create logbook memakai tanggal `YYYY-MM-DD`, waktu `HH:mm`, detail, dan attachment detected `image/*` maksimal lima; form memiliki busy/duplicate-submit guard.
- [ ] Unit test role/status matrix dan active-only gate, lint, serta typecheck lulus; smoke Android menunggu perangkat/emulator (dilacak di ticket 07).

## Comments

Selesai. Fixture diganti dari `project` tunggal menjadi `projects` (dua project dengan status `active` dan `completion_requested` — matrix teruji visual), `logbooks` mendapat `projectId` + `by` (kepemilikan), dan tipe status memakai `ProjectStatus` dari model post-login.

List project: hero role-aware (Mitra: kolaborasi + CTA **Temukan Dosen**; Dosen: work queue bimbingan tanpa CTA pengajuan), angka statistik kini diturunkan dari fixture (bukan hardcoded), progress bar dari data, kartu navigable; section "Dosen Tersimpan" dengan bookmark palsu dihapus.

Detail project: CTA kini dikendalikan `projectActionsFor` — `add_logbook` → form (dengan params project), `request_completion` (Mitra, active) → busy + banner "belum tersinkron", `complete_project` (Dosen active/completion_requested) → busy + banner; `completion_requested`+Mitra read-only dengan banner "menunggu tindak lanjut dosen"; `completed`/`cancelled` note read-only tanpa CTA mutasi. Kalender kehilangan chevron inert; titik-titik hari kini diturunkan dari fixture logbook; "Lihat semua" menunjuk `/logbook?project=<id>`.

Logbook list: params `project` (tanpa asumsi single-project), CTA "Tambah" hanya bila `canWriteLogbook`, entry dirender sebagai View non-pressable (tanpa affordance inert) dengan label pembuat + status badge, empty state dengan aksi kondisional, MockTag "Contoh data".

Logbook new: gate project aktif (WorkEmpty "Project tidak aktif" bila bukan active), fields memakai AuthField (pola aman fokus), tanggal `YYYY-MM-DD` & waktu `HH:mm` dengan validasi model (`isValidLogbookDate`/`isValidLogbookTime`, 9 test baru — total 33), lampiran image-only maks 5 **disabled dengan alasan jujur**, busy + duplicate-submit guard.

Catatan: smoke Android dijadwalkan ticket 07. Quality gate: `tsc --noEmit` ✅, `expo lint` ✅, `npm test` 7 suite / 33 test ✅.
