# Spec: Sinkronisasi readiness dan implementasi API mobile

## Problem Statement

Dokumentasi dan ticket mobile masih mencerminkan snapshot lama ketika hampir seluruh wire DTO dianggap blocked. Register vault terbaru dan backend Mobile Core Contract telah membuka sebagian besar domain menjadi `ready-for-mobile`, tetapi kontrak belum diverifikasi terhadap runtime dan beberapa blocker nyata masih tersisa pada auth, submission list/detail, serta chat. Tanpa sinkronisasi baru, pekerjaan siap dapat tertahan atau implementasi dapat memakai kontrak lama seperti filter akademik berbasis nama, raw `file_path`, dan attachment logbook non-image.

## Solution

Selaraskan dokumentasi dan ticket dengan register DTO terbaru, verifikasi kontrak `ready-for-mobile` terhadap runtime API, selesaikan blocker auth dan submission, lalu implementasikan aplikasi dalam vertical slices. Backend Approved specs tetap menjadi sumber kebenaran; vault melacak readiness dan hasil verifikasi. Chat tetap mock sampai spesifikasinya Approved.

## User Stories

1. Sebagai pengembang mobile, saya ingin mengetahui status setiap kontrak API, sehingga saya tidak menebak field atau perilaku.
2. Sebagai pengembang mobile, saya ingin memverifikasi payload runtime, sehingga type dan mapper mengikuti respons aktual yang disetujui.
3. Sebagai pengguna, saya ingin session dipulihkan dengan aman, sehingga saya tidak perlu login ulang tanpa alasan.
4. Sebagai Mitra atau Dosen, saya ingin navigasi mengikuti role server, sehingga saya hanya melihat fitur yang sesuai.
5. Sebagai pengguna auth, saya ingin error OTP ditampilkan aman, sehingga status akun tidak bocor dan UI tidak bergantung pada teks pesan.
6. Sebagai Mitra, saya ingin mencari Dosen dengan fakultas dan program studi, sehingga hasil menggunakan UUID master akademik yang tepat.
7. Sebagai pengguna, saya ingin profil dan kelengkapannya akurat, sehingga field yang kurang dapat segera diperbaiki.
8. Sebagai Mitra, saya ingin mengunggah foto, SK, dan SIUP dengan metadata aman, sehingga aplikasi tidak bergantung pada storage path internal.
9. Sebagai Mitra, saya ingin membuat dan memantau submission, sehingga pengajuan dapat diteruskan kepada Dosen tujuan.
10. Sebagai Dosen, saya ingin menerima atau menolak submission, sehingga keputusan dan Project hasil penerimaan dapat ditindaklanjuti.
11. Sebagai peserta Project, saya ingin melihat status dan menulis logbook milik saya, sehingga aktivitas tercatat sesuai authorization.
12. Sebagai penulis logbook, saya ingin mengunggah maksimal lima gambar, sehingga dokumentasi mengikuti kebijakan backend.
13. Sebagai pengguna, saya ingin menerima notifikasi dan membuka target yang tersedia, sehingga aktivitas penting tidak terlewat.
14. Sebagai pengguna, saya ingin notifikasi tanpa target tetap terbaca, sehingga aplikasi tidak crash ketika entity hilang atau tidak didukung.
15. Sebagai tim produk, saya ingin chat tetap mock sampai kontrak Approved, sehingga mobile tidak terikat pada protokol Draft.

## Implementation Decisions

- Status kontrak menggunakan `blocked`, `not-ready`, `ready-for-mobile`, dan `verified` sesuai register vault.
- `ready-for-mobile` belum cukup untuk integrasi produksi; setiap domain menjalani runtime contract smoke check dan hasilnya dicatat sebelum implementasi domain.
- Filter direktori Dosen memakai `faculty_id` dan `study_program_id` UUID exact match. Endpoint master prodi tidak menerima `faculty_id`.
- Profil memakai `profile_completeness` canonical dengan urutan `name`, `phone_number`, `agency_name`, `position`, `address`.
- `phone_number` tidak diperbarui melalui partial update profil.
- Foto, SK, dan SIUP memakai attachment terklasifikasi; legacy `mitra_profile.photo` tidak digunakan.
- Mobile hanya memakai attachment metadata publik: ID, authorized relative URL, original name, document type bila relevan, MIME, size, dan creation time. Raw `file_path` dilarang.
- Submission accept memakai Project dari response server. Reject mengirim reason; reject/cancel sukses tanpa payload entity.
- Submission timestamps tidak digunakan sampai mapper backend diperbaiki dan payload runtime diverifikasi. Status `pending` versus `submitted` harus direkonsiliasi sebelum enum mobile dikunci.
- Project status dan action mengikuti role, ownership, participant, dan status server.
- Logbook attachment hanya detected `image/*`, maksimum lima. Date/time response diverifikasi sebelum parser dibuat.
- Notification target v1 hanya submission, project, dan conversation. Target unavailable/unsupported menampilkan message tanpa navigasi.
- Auth tidak boleh branch berdasarkan response message. AUTH-01, AUTH-02, base URL, dan strategi countdown harus selesai sebelum auth/session implementation.
- Setelah auth selesai, directory, profile, dan safe notification inbox dapat berjalan paralel. Submission menunggu directory dan SUBMISSION-01. Project/logbook menunggu submission.
- Chat tetap di luar frontier sampai backend spec berubah dari Draft menjadi Approved.

## Testing Decisions

- Seam pertama adalah konsistensi register vault, Approved backend specs, dokumentasi mobile, dan ticket.
- Seam kontrak adalah runtime API smoke check per domain, dengan fixture respons yang telah disanitasi tanpa token atau data privat.
- Test menguji perilaku eksternal: envelope parsing, optional/null fields, pagination, status/action guards, date/time parsing, dan fallback target; bukan detail implementasi internal.
- Implementasi wajib menjalankan lint, TypeScript check, dan smoke test Expo/Android untuk alur yang berubah.
- Kode dengan parsing, refresh/session branching, pagination, role/status guards, atau upload constraints menyertakan automated test. Test runner disiapkan pada ticket pertama yang membutuhkan seam tersebut bila belum tersedia.

## Out of Scope

- Implementasi chat REST/WebSocket selama spec backend masih Draft.
- Push notification.
- Admin mobile.
- Menebak field yang tidak tercatat pada kontrak Approved/register yang telah diverifikasi.
- Menggunakan raw storage path dari backend.
- Commit, push, atau deployment otomatis.

## Further Notes

- Perubahan lokal yang sudah ada pada `AGENTS.md` dan `package-lock.json` harus dipertahankan.
- Register vault adalah alat tracking; keputusan API final tetap harus konsisten dengan Approved backend specs.
- SUBMISSION-01, AUTH-01, dan AUTH-02 adalah blocker eksternal utama. Chat tetap `not-ready`.
