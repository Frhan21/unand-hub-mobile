# Spec — Direktori Dosen Live

> **Status: approved** — shared understanding, testing seam, dan granularitas ticket dikonfirmasi pada 30 Oktober 2026.

## Problem statement

Direktori Dosen masih memakai fixture dan merender semua kartu di dalam `ScrollView`. Filter berupa chip fakultas dan kepakaran tidak cocok untuk jumlah kepakaran Dosen yang besar. Mitra membutuhkan daftar live yang hemat render, pencarian nama atau kepakaran, serta filter Fakultas dan Program Studi yang mengambil master akademik secara bertahap.

## User story

Sebagai Mitra, saya ingin mencari dan memfilter Dosen tanpa memuat seluruh direktori atau master akademik sekaligus, sehingga saya dapat menemukan calon kolaborator dengan cepat pada perangkat mobile.

## Keputusan settled

- Feature slug: `lecturer-directory-live`.
- Integrasi live dimulai setelah runtime smoke check kontrak Users dan Academic lulus.
- Daftar Dosen memakai `GET /users?role=dosen`, pagination server `per_page=10`, dan lazy loading saat pengguna mendekati akhir daftar.
- Query kosong memakai satu request list. Query berisi teks menjalankan pencarian `name` dan `expertise` secara paralel, lalu menggabungkan hasil dan menghapus duplikat berdasarkan ID.
- Pagination dan `hasMore` pencarian gabungan dilacak per sumber. Sumber yang sudah habis tidak diminta lagi.
- Perubahan query atau filter mereset halaman dan membatalkan atau mengabaikan respons lama.
- Chip expertise di kartu direktori dihapus. Kartu menampilkan nama, Fakultas, Program Studi, ringkasan bila tersedia, avatar aman, dan CTA profil.
- Tombol Filter membuka bottom sheet dengan draft pilihan Fakultas dan Program Studi.
- Fakultas dan Program Studi independen. Keduanya boleh aktif bersamaan.
- Filter baru diterapkan setelah pengguna menekan `Terapkan Filter`; `Reset` menghapus draft.
- Setiap pemilih master memuat 10 opsi awal, memakai pencarian server debounced, list virtual, pagination, loading, empty, error, dan retry.
- `/academic/prodi` tidak pernah menerima `faculty_id`.
- UI tidak menampilkan email, telepon, atau data privat Dosen.
- Chat tetap mengikuti capability produk saat ini dan tidak dianggap live oleh integrasi direktori.

## UX dan visual

- Pertahankan arah visual Deep Heritage yang sudah ada: workspace terang, primary hijau, aksen emas hanya untuk prioritas.
- Ganti `ScrollView` daftar dengan `FlatList` agar kartu tervirtualisasi.
- Tombol Filter memiliki target sentuh minimal 48dp dan menunjukkan jumlah filter aktif tanpa mengandalkan warna saja.
- Bottom sheet memiliki judul, tombol tutup, field Fakultas/Program Studi, Reset, dan Terapkan Filter.
- Sheet dapat ditutup lewat tombol, backdrop, dan Android back. Keyboard tidak menutupi hasil atau CTA.
- Initial loading memakai state layar; load-more memakai footer agar hasil yang sudah tampil tidak hilang.
- Error halaman berikutnya mempertahankan hasil yang sudah dimuat dan menyediakan retry.
- Empty state membedakan direktori kosong dari hasil pencarian/filter kosong.

## Data dan kontrak

- Users: `data.users` dan `data.meta`; filter mobile memakai UUID `faculty_id` dan `study_program_id`.
- Academic faculties: `data.faculties` dan `data.meta`.
- Academic prodi: `data.study_programs` dan `data.meta`.
- Gunakan `dosen_profile.image_url`, bukan `avatar`.
- Nullability payload runtime diverifikasi sebelum mapper UI dikunci.
- Jangan mencatat token, kredensial, email, telepon, atau payload privat selama smoke check.

## Testing seam

Testing seam yang disetujui tidak menambah render-test dependency:

1. **Batas HTTP service**: URL/query, auth, pagination 10 item, filter UUID, Academic search, dan jaminan `/academic/prodi` tanpa `faculty_id`. Seam ini menangkap drift kontrak request, tetapi tidak memverifikasi render native.
2. **Pure directory model**: merge/dedup hasil nama+expertise, pagination per sumber, `hasMore`, reset, dan stale-response guard. Seam ini menangkap aturan kompleks tanpa mengikat test ke hook internal.
3. **Pure filter draft model**: draft/apply/reset dan serialisasi UUID. Seam ini menangkap agar perubahan pilihan tidak memengaruhi daftar sebelum diterapkan.
4. **Smoke Android**: virtualized list, keyboard, sheet/backdrop/back, scroll pagination, loading/error/empty, dan touch target. Ini menutup perilaku render/interaksi yang tidak dicakup Jest.

## Acceptance criteria

- Runtime contract Users dan Academic diverifikasi dengan payload sanitasi atau blocker dicatat jujur.
- Direktori tidak lagi membaca fixture Dosen.
- Initial list dan halaman berikutnya memakai `per_page=10`.
- Query nama/kepakaran digabung tanpa kartu duplikat.
- Query/filter baru tidak dapat ditimpa respons lama.
- Chip expertise tidak tampil pada kartu.
- Fakultas dan Program Studi berasal dari endpoint publik dan dimuat 10 item per halaman.
- Filter hanya mengubah daftar setelah `Terapkan Filter`.
- Loading, refresh, empty, initial error, dan load-more error memiliki UI yang dapat dipulihkan.
- Data privat Dosen tidak tampil.
- Jest, lint, typecheck, mechanical design detector, dan smoke Android lulus; blocker environment dilaporkan bila ada.
- `docs/MOBILE.md` dan `docs/TODO.md` diperbarui hanya sesuai kemampuan yang benar-benar bekerja.

## Out of scope

- Mengubah kontrak backend.
- Filter prodi server-side berdasarkan Fakultas.
- Ranking relevansi baru di luar urutan hasil backend.
- Mengaktifkan chat live.
- Integrasi penuh halaman detail Dosen jika payload detail runtime belum diverifikasi.
- Commit, push, PR, atau deployment otomatis.
