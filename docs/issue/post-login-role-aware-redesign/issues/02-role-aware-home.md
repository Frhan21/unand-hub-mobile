# 02: Redesign empat tab dan Beranda role-aware

**What to build:** Pertahankan empat tab bersama, lalu hadirkan dashboard tugas-prioritas yang membedakan konteks, CTA, dan workload Mitra versus Dosen dengan bahasa Heritage fungsional.

**Blocked by:** 01: Bangun role shell dan state/action model

**Status:** resolved

- [x] Shell tetap memiliki tepat empat tab: Beranda, Chat, Notifikasi, dan Profil untuk kedua role.
- [x] Beranda Mitra mengutamakan CTA **Temukan Dosen**, submission/project yang perlu perhatian, dan progress kolaborasi.
- [x] Beranda Dosen mengutamakan CTA **Tinjau Pengajuan**, review queue mock berlabel non-live, project bimbingan, dan completion request.
- [x] Role dikenali melalui badge/copy/kartu/CTA, bukan palet terpisah; header/priority memakai Heritage, workspace tetap terang dan scannable.
- [x] Setiap primary CTA dan “lihat semua” mengarah ke destination nyata; tidak ada affordance inert.
- [x] Dashboard memiliki loading, empty, error/retry, dan success fixtures serta test perbedaan CTA/kartu kedua role.
- [ ] Lint, typecheck, dan unit test lulus; smoke Android Beranda kedua role menunggu perangkat/emulator (dilacak di ticket 07).

## Comments

Selesai. Beranda ditata ulang sesuai urutan tugas-prioritas: **WorkHeader** Heritage fixed (greeting dari `user.name` sesi + badge emas peran) berisi **kartu CTA utama emas** per role (`homePrimaryAction` — Mitra `Temukan Dosen → /dosen`, Dosen `Tinjau Pengajuan → /submission`), lalu strip ringkasan 2 angka (`homeSummaryStats`), lalu section tugas prioritas (`PriorityCard` baru, Dosen diberi `MockTag` "Contoh data · belum tersinkron"), dan editorial (slider kegiatan + berita) didemote ke bawah. "Lihat semua" inert pada Aktivitas/Berita dihapus; link pengganti "Buka antrian lengkap / Lihat semua pengajuan" menunjuk route nyata.

Destination baru `src/app/submission/index.tsx` (tracer bullet tipis): Dosen melihat antrian review fixture berlabel non-live; Mitra melihat pengajuan sendiri + CTA `Ajukan Pengabdian → /submission/new`. Model baru `src/features/post-login/model/home.ts` + 6 unit test (CTA, greeting fallback, stats per role). `WorkHeader` kini menangani safe-area sendiri; `blocks.tsx` mengekspor `StatusTone`.

Catatan: visual tab shell (FloatingTabButton) belum diubah — shell 4 tab dipertahankan sesuai spec; smoke Android kedua role dijadwalkan pada ticket 07. Quality gate: `tsc --noEmit` ✅, `expo lint` ✅, `npm test` 4 suite / 20 test ✅.
