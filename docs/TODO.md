# Rencana implementasi mobile

Checklist ini melacak kode dalam repo, bukan kesiapan backend. Slicing mock tidak berarti fitur terintegrasi. Status kontrak terperinci ada pada vault `frontend-mobile/DTO-BLOCKERS.md`; urutan kerja ada di `docs/issue/vault-sync-api-readiness/`.

## Prasyarat API

- `blocked`: SUBMISSION-01. AUTH-01 telah diputuskan memakai role `/auth/me`; AUTH-02 memakai generic response tanpa branch pada `message`.
- `ready-for-mobile`, menunggu runtime verification: USER-01, ACADEMIC-01, PROFILE-01/02, SUBMISSION-02, ATTACHMENT-01, PROJECT-01, LOGBOOK-01/02, NOTIFICATION-01.
- `not-ready`: CHAT-01 karena backend spec masih Draft.
- [x] Tetapkan base URL development `http://localhost:8080/api/v1` dengan override `EXPO_PUBLIC_API_BASE_URL`; production masih kosong.
- [ ] Jalankan runtime contract smoke check dan ubah status vault menjadi `verified` hanya untuk kontrak yang lulus.

## 0. Fondasi

- [x] Pasang identitas/design system Deep Heritage, empat tab, shell role-aware Mitra/Dosen, auth UI, dan route detail fixture.
- [x] Lindungi auth/tabs dan seluruh deep-link domain dengan session guard berbasis `/auth/me` tanpa selector role mock.
- [x] Tambahkan model pure dan unit test untuk route/session, role/status action matrix, home, profil, direktori, logbook, notifikasi, dan capability Chat.
- [ ] Selesaikan audit visual perangkat, route, safe area, keyboard, touch target, fallback image, dan Android. Audit statis + Android JS export lulus 28 Oktober 2026; smoke emulator/perangkat belum dilakukan karena ADB/SDK tidak tersedia di environment agent.
- [x] Siapkan API/session foundation: base URL, secure token, refresh/replay, restore, login, dan logout lokal-aman.
- [ ] Pastikan semua async action terintegrasi memiliki loading/empty/error/retry/success serta submit guard; fixture UI sudah menyediakan presentasi state reusable, tetapi banyak jalur error belum dapat dipicu sebelum API terhubung.

## 1. Session dan autentikasi — implementasi berjalan

- [x] Gunakan role `/auth/me` untuk route guard; profile completeness dibaca terpisah.
- [x] Tetapkan countdown OTP sebagai UX client dan jangan branch pada response `message`.
- [x] Simpan token di secure storage, pulihkan session, refresh sekali, dan logout aman.
- [x] Hubungkan login nyata dengan pending/error state.
- [ ] Hubungkan register OTP dan reset password ke API.

## 2. Profil dan pencarian dosen — ready-for-mobile

- [ ] Verifikasi lalu implementasikan profile completeness dan partial update; `phone_number` read-only pada profile update.
- [ ] Verifikasi lalu implementasikan attachment `photo`/`sk`/`siup`, maksimal lima, tanpa `file_path` atau legacy profile photo.
- [ ] Verifikasi runtime direktori/detail dosen; direktori sudah live memakai `faculty_id` dan `study_program_id` UUID, tetapi detail/runtime smoke masih pending.
- [x] Muat master fakultas/prodi secara searchable dan lazy `per_page=10`; tidak mengirim `faculty_id` ke `/academic/prodi`.
- [x] Abaikan respons pencarian stale dan jangan tampilkan data privat dosen pada direktori.
- [x] Siapkan service/type Users dan Academic beserta unit test query, auth, detail, error, dan pagination; integrasi layar serta runtime verification tetap pending.

## 2a. Berita — service-only

- [x] Selaraskan service/type public Post dengan query pagination/search dan DTO backend; UI berita tetap mock karena di luar scope live mobile v1.

## 3. Submission — baseline blocked

- [ ] Perbaiki/verifikasi timestamp, rekonsiliasi status `submitted`/`pending`, dan finalkan list/detail scope.
- [ ] Setelah SUBMISSION-01 verified, implementasikan create/list/detail tanpa draft.
- [ ] Upload maksimal tiga attachment, masing-masing 20 MB, dengan metadata aman tanpa `file_path`.
- [ ] Implementasikan cancel, reject dengan reason, dan accept yang memakai Project response server.

## 4. Project dan logbook — ready-for-mobile

- [ ] Verifikasi lalu implementasikan list/detail Project dan action role/status.
- [ ] Verifikasi serialization date/time sebelum membuat parser logbook.
- [ ] Implementasikan CRUD logbook creator-only saat Project `active`.
- [ ] Upload maksimal lima attachment logbook yang terdeteksi `image/*`.

## 5. Chat — not-ready

- [ ] Finalisasi dan setujui backend chat spec.
- [ ] Setelah CHAT-01 verified, implementasikan REST baseline sebelum WebSocket enhancement.

## 6. Notifikasi — ready-for-mobile

- [ ] Verifikasi lalu implementasikan inbox page-based, unread count, read, dan read-all.
- [ ] Tangani nullable/omitted actor, target, dan read fields.
- [ ] Navigasikan hanya target submission/project/conversation yang tersedia; selain itu tampilkan message tanpa navigasi.
- [ ] Pisahkan unread chat dari inbox; tidak ada push/filter/delete v1.

## 7. Pemeriksaan dan rilis

- [x] Tambahkan test pure untuk session routing, role/status guards, home/profile visibility, directory filtering, date/time validation, notification pagination/fallback, dan Chat capability (10 suite / 64 test per 28 Oktober 2026).
- [ ] Tambahkan test integrasi untuk refresh/session provider dan upload constraints setelah test runner React Native/integrasi disepakati.
- [ ] Jalankan smoke test Android perangkat/emulator untuk setiap vertical slice. Android JS export lulus; ADB/Android SDK tidak tersedia di environment agent.
- [x] Audit source: tidak ada token/data sensitif, raw storage path, auth input, atau OTP masuk log/UI; log `AUTH-DBG` telah dihapus.
- [ ] Sinkronkan hasil implementasi ke vault `frontend-mobile/`; docs repo dan ticket sudah diperbarui, vault belum disentuh tanpa akses/izin terpisah.
