# Spec — Role-Aware Post-Login Redesign "Warisan Andalas"

> Redesign seluruh pengalaman setelah login untuk Mitra dan Dosen. Keputusan arah disepakati bersama user melalui interview desain.
>
> **Status: planned** — spec dan ticket siap; implementasi belum dimulai.

## Problem statement

Aplikasi sudah memiliki empat tab bersama dan route untuk direktori dosen, submission, project, logbook, chat, notifikasi, profil, serta settings. Namun, mayoritas layar masih mock generik, kebutuhan Mitra dan Dosen belum dibedakan secara konsisten, beberapa CTA tampak aktif tetapi tidak bekerja, dan action project/submission belum mengikuti role serta status. Bahasa desain "Warisan Andalas" sudah kuat pada splash dan auth, tetapi belum diteruskan ke workspace setelah login.

Redesign harus memperjelas tugas utama setiap role tanpa memecah aplikasi menjadi dua navigasi terpisah atau mengklaim integrasi API yang belum siap.

## User stories

1. Sebagai Mitra, saya ingin menemukan Dosen yang relevan, sehingga pengajuan pengabdian dimulai dari konteks kolaborator yang jelas.
2. Sebagai Mitra, saya ingin melihat submission dan project yang memerlukan perhatian, sehingga saya mengetahui langkah berikutnya.
3. Sebagai Mitra, saya ingin mencatat logbook saat project aktif dan mengajukan penyelesaian, sehingga progres kolaborasi tercatat sesuai alur.
4. Sebagai Dosen, saya ingin melihat antrian pengajuan yang perlu ditinjau, sehingga pekerjaan prioritas langsung terlihat setelah login.
5. Sebagai Dosen, saya ingin melihat project bimbingan dan permintaan penyelesaian, sehingga tindakan saya mengikuti status project.
6. Sebagai pengguna, saya ingin layar kerja konsisten dengan identitas Unand tetapi tetap mudah dipindai, sehingga brand tidak mengganggu produktivitas.
7. Sebagai pengguna, saya ingin setiap CTA berfungsi atau menjelaskan mengapa belum tersedia, sehingga UI tidak menyesatkan.
8. Sebagai pengguna, saya ingin loading, empty, error/retry, dan success state yang jelas, sehingga kondisi data tidak terlihat seperti layar rusak.

## Keputusan settled

### Cakupan

- Seluruh route setelah login masuk redesign: empat tab, direktori/detail Dosen, submission create/list/detail, project list/detail, logbook list/create, chat list/detail, notifikasi, profil/edit, dan settings.
- Empat tab tetap sama untuk kedua role: **Beranda, Chat, Notifikasi, Profil**.
- Dashboard, quick action, konten, CTA, serta guard UX dibedakan menurut role dan status.
- Mitra dan Dosen dikerjakan seimbang melalui vertical slices.
- Tidak ada layar admin mobile.

### Alur utama role

**Mitra:** `Temukan Dosen → profil publik → konsultasi chat (mock) / ajukan pengabdian → pantau submission → project → logbook → ajukan penyelesaian`.

**Dosen:** `Tinjau Pengajuan → review mock terstruktur → project bimbingan → logbook sendiri → selesaikan project / tindak lanjuti permintaan penyelesaian`.

Direktori Dosen bukan jalur prioritas untuk role Dosen. Deep link tetap aman/read-only dan tidak menampilkan CTA pengajuan.

### Dashboard tugas-prioritas

Urutan informasi Beranda:

1. header konteks dan role badge;
2. tugas atau aksi yang membutuhkan perhatian;
3. ringkasan progress/workload;
4. aktivitas dan editorial sekunder.

CTA utama Mitra adalah **Temukan Dosen**. CTA utama Dosen adalah **Tinjau Pengajuan**.

## Bahasa desain — Heritage fungsional

- Gradient heritage `#012A12 → #024016 → #018737` digunakan pada header/hero ringkas, bukan sebagai latar seluruh workspace.
- Emas `#E7C65F` menjadi aksen prioritas, badge, dan detail mikro; hijau tetap warna aksi.
- Area daftar, detail, dan form dominan ivory/putih agar padat informasi dan mudah dipindai.
- Perbedaan role muncul melalui badge, copy, kartu kerja, quick action, dan hierarki konten — bukan palet role terpisah.
- Manrope ExtraBold dipakai untuk heading; Inter untuk body, sesuai design system yang ada.
- Target sentuh minimal 44px; label input selalu terlihat; status busy/disabled/error memiliki semantic accessibility.
- Jangan membungkus input interaktif dengan transform/overlay yang dapat menggeser hitbox Android.

## Information architecture dan action matrix

| Area | Mitra | Dosen |
| --- | --- | --- |
| Beranda | Temukan Dosen; ringkasan submission/project | Tinjau Pengajuan; review queue/project bimbingan |
| Direktori Dosen | Search/filter → profil → chat mock / pengajuan | Tidak diprioritaskan; deep link read-only |
| Submission | Create dan pantau fixture | Antrian/review fixture berlabel non-live |
| Project | Project kolaborasi dan langkah berikutnya | Project bimbingan dan completion work queue |
| Logbook | Entry sendiri pada project aktif | Entry sendiri pada project aktif |
| Chat | Inbox/percakapan mock jujur | Inbox/percakapan mock jujur |
| Profil | Completeness canonical, submission/project | Akademik public-safe, review/project |

### Action matrix project

| Status | Mitra | Dosen |
| --- | --- | --- |
| `active` | Tambah logbook sendiri; ajukan penyelesaian | Tambah logbook sendiri; selesaikan langsung |
| `completion_requested` | Menunggu; completion action read-only | Tinjau request dan selesaikan sesuai otorisasi server |
| `completed` / `cancelled` | Read-only | Read-only |

Logbook hanya dapat dibuat saat project `active`; edit/delete/upload hanya terlihat bagi creator dan tetap harus diotorisasi backend.

## Batas readiness dan data safety

- **Auth/session:** gunakan role dari session server (`GET /auth/me`), bukan selector atau role mock. Jangan menimpa perubahan auth/API yang sedang berjalan.
- **Chat:** contract masih Draft. Tetap mock jujur; jangan menawarkan call, presence, group semantics, attachment, typing, delivery/read receipt, atau WebSocket sebagai fitur live.
- **Submission list/detail:** baseline masih blocked. Review queue Dosen memakai fixture berlabel non-live. Jangan mengunci status creation, timestamp, urutan, enum, atau mapper API.
- **Directory/profile/project/logbook/notifications:** contract `ready-for-mobile` tetapi runtime verification pending. Redesign dapat menyiapkan state/IA tanpa mengklaim integrasi selesai.
- Profil publik Dosen tidak menampilkan NIP, email, telepon, atau data yang belum dipastikan public DTO.
- Submission attachment maksimal tiga file, masing-masing 20 MB. Logbook attachment hanya detected `image/*`, maksimal lima.
- Attachment UI hanya memakai metadata publik; raw `file_path` tidak boleh masuk UI/log.
- Backend tetap sumber authorization; guard UI hanya mencegah affordance yang salah.

## Correctness UX

- Tidak ada Pressable/CTA inert yang terlihat aktif. Setiap action harus menavigasi, menjalankan fixture yang jelas, dinonaktifkan dengan alasan, atau tidak dirender.
- Setiap domain menyediakan loading, empty, error/retry, dan success state yang relevan.
- Form submit menyediakan busy state dan duplicate-submit guard.
- Notification target hanya mempertimbangkan `submission`, `project`, atau `conversation`; target null/unsupported/unavailable menampilkan message tanpa navigasi.
- Unread notifikasi tetap terpisah dari unread chat.
- Filter yang tidak didukung server tidak boleh diklaim server-side; filter lokal harus benar-benar bekerja terhadap fixture.

## Struktur implementasi

Implementasi dilakukan sebagai vertical slices:

1. role shell dan state/action model;
2. empat tab + Beranda role-aware;
3. discovery Mitra + submission review Dosen;
4. project/logbook workspace;
5. profile/edit/settings;
6. notifications + honest chat;
7. Android quality pass, dokumentasi, dan sinkronisasi vault.

Feature-scoped helper hanya dibuat bila dipakai lintas layar, terutama action matrix role/status dan reusable post-login states. Hindari dependency baru; gunakan Expo SDK 57, Expo Router, NativeWind, Reanimated, dan primitives yang sudah terpasang.

## Testing decisions

- Jest unit test wajib untuk branch role/status action matrix, route/CTA availability, logbook active-only gate, dan notification target fallback.
- Screen/component test difokuskan pada behavior dan semantic state, bukan timing animasi.
- Setiap ticket menjalankan `npx tsc --noEmit` dan `npx expo lint`; frontier penuh menjalankan `npm test`.
- Android smoke test dilakukan untuk kedua role: session entry → Beranda → primary CTA → project/logbook guard → profile → notification fallback → settings/logout.
- Form auth dan post-login yang berubah diuji tap/input pada emulator Android agar focus-jump tidak regresi.
- Visual QA dilakukan pada dashboard Mitra, dashboard/review Dosen, project active/completion-requested, detail Dosen, form logbook, dan profil.

## Out of scope

- Admin mobile.
- Implementasi Chat REST/WebSocket sebelum contract Approved.
- Mengarang field/status/timestamp/list behavior submission yang masih blocked.
- Push notification.
- Mengubah kontrak backend atau mengganti authorization server dengan guard UI.
- Menambah edit/delete detail logbook tanpa seam detail/ownership yang siap.
- Commit, push, atau deployment otomatis.

## Acceptance criteria global

- [ ] Shell tetap memiliki tepat empat tab untuk kedua role.
- [ ] Beranda Mitra mengutamakan **Temukan Dosen**; Beranda Dosen mengutamakan **Tinjau Pengajuan**.
- [ ] Role/status action matrix project dipakai konsisten dan dilindungi unit test.
- [ ] Dosen tidak melihat CTA pengajuan pada direktori/detail Dosen.
- [ ] Submission review dan Chat diberi penanda mock/non-live serta tidak mengklaim capability API yang belum siap.
- [ ] Profil publik Dosen tidak mengekspos data privat/unconfirmed.
- [ ] Tidak ada CTA inert yang terlihat aktif pada route scope.
- [ ] Loading, empty, error/retry, success, busy, dan duplicate-submit state tersedia sesuai konteks.
- [ ] Touch target, keyboard, safe area, contrast, dan accessibility state lulus audit Android.
- [ ] `npm test`, `npx tsc --noEmit`, dan `npx expo lint` lulus.
- [ ] Dokumentasi repo dan vault disinkronkan setelah implementasi aktual selesai.
- [ ] `git status` dan `git diff --stat` ditampilkan tanpa commit/push otomatis.
