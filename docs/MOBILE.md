# Spesifikasi fitur mobile

Diselaraskan dengan kontrak `unand-hub-api/docs/specs/` dan register mobile-core vault per 26 Oktober 2026. Semua path endpoint di bawah relatif terhadap `/api/v1`; kontrak backend berstatus Disetujui tetap menjadi sumber utama. Status `ready-for-mobile` berarti kontrak cukup untuk verifikasi frontend, bukan bukti integrasi telah selesai. Dashboard admin tidak termasuk cakupan aplikasi ini.

## Navigasi dan slicing UI — disetujui

Aplikasi memakai empat tab untuk kedua role: **Beranda**, **Chat**, **Notifikasi**, dan **Profil**. Beranda menjadi pusat kerja berbasis peran: CTA utama Mitra **Temukan Dosen** dan CTA utama Dosen **Tinjau Pengajuan**. Direktori dosen diakses dari quick action Beranda, sedangkan logbook dari detail project. Role final berasal dari `/auth/me`; selector role mock tidak lagi dipakai setelah login. Root router melindungi seluruh route domain dengan `Stack.Protected`, sedangkan auth hanya tersedia saat sesi belum terautentikasi.

Arah visual **Deep Heritage / Warisan Andalas** memakai band hijau–emas pada header, CTA prioritas, dan empty state; workspace tetap dominan terang dan mudah dipindai. Berita tetap data mock karena belum termasuk API v1. Post-login memiliki komponen reusable untuk loading, empty, error/retry, priority card, dan label fixture. Implementasi 28 Oktober 2026 masih fixture UI untuk profil, submission, project/logbook, notifikasi, dan chat kecuali session/auth foundation; label non-live wajib dipertahankan sampai runtime contract verification.

## Authentication — integrasi berjalan

**Aktor:** mitra login dengan telepon, dosen dengan email. Login memakai `identifier` + `password`; `/auth/me` menentukan role.

**Layar:** login, request/verifikasi OTP registrasi mitra, request/verifikasi OTP reset password mitra, dan pemulihan session. Reset password dosen dilakukan admin.

**Aturan:** access token berlaku 12 jam; refresh token tiga hari, sekali pakai, dan dirotasi. 401 → refresh sekali → replay sekali; refresh gagal → bersihkan session. Role `/auth/me` cukup untuk route guard; profile completeness dibaca terpisah. OTP enam digit, TTL/cooldown/attempt mengikuti konfigurasi backend dan request OTP selalu merespons generik. Belum ada stable application error code maupun payload TTL/cooldown; mobile tidak branch pada `message`, dan countdown adalah UX client. Secure storage, refresh/replay, session restore, login, dan logout telah diimplementasikan; register/reset API dan smoke Android masih berjalan.

**Endpoint:** `POST /auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/register/request-otp`, `/auth/register/verify`, `/auth/password/forgot`, `/auth/password/reset`; `GET /auth/me`.

## Profil — ready-for-mobile; verifikasi runtime diperlukan

**Layar:** onboarding kelengkapan profil mitra, tampil/edit profil mitra, profil dosen sendiri, dan profil publik dosen.

`GET /profile` dan partial `PUT /profile` memuat `profile_completeness` (`is_complete`, ordered `missing_fields`) dan `attachments`. Urutan canonical kelengkapan adalah `name`, `phone_number`, `agency_name`, `position`, `address`. `phone_number` tidak diubah melalui update profil. Data privat dosen tidak ditampilkan publik.

Attachment profil memakai `POST /profile/attachments` multipart `file` + `document_type` (`photo`, `sk`, `siup`) dan `GET /profile/attachments/:aid`, maksimal lima attachment. Gunakan metadata publik `id`, authorized relative `url`, `original_name`, optional `document_type`, `mime_type`, `size_bytes`, `created_at`; jangan gunakan `file_path` atau legacy `mitra_profile.photo`.

## Pencarian dosen — ready-for-mobile; verifikasi runtime diperlukan

Gunakan `GET /users` dengan `role=dosen`, `name`, `expertise`, UUID exact-match `faculty_id`, UUID exact-match `study_program_id`, `page`, dan `per_page`; default 20 dan maksimum 100. Respons list berada di `data.users` + `data.meta`. Detail memakai `dosen_profile` atau `GET /users/:id`; gunakan `image_url`, bukan `avatar`. Batalkan request lama saat query berubah, reset page, dan jangan tampilkan email/telepon privat. Direktori live memakai `per_page=10`, pencarian nama+kepakaran, pagination virtual, stale-response guard, serta filter Fakultas/Program Studi berbasis UUID. Kontrak runtime list direktori dan master akademik sudah diverifikasi; detail dosen dan smoke Android masih pending.

## Master akademik — ready-for-mobile; verifikasi runtime diperlukan

`GET /academic/faculties?search=&page=1&per_page=20` dan `GET /academic/prodi?search=&page=1&per_page=20` bersifat publik. `/academic/prodi` tidak menerima `faculty_id`. Array berada pada `data.faculties` atau `data.study_programs` dan pagination pada `data.meta`. ID master dipakai sebagai nilai `faculty_id`/`study_program_id` pada `/users`. Filter akademik telah memakai pemilih independen yang searchable, debounced, virtual, dan lazy-loaded `per_page=10`; apply/reset memakai draft terpisah. Runtime contract verification dan smoke Android belum dilakukan.

## Berita — service-only; UI tetap mock

Service public `GET /posts` dan `GET /posts/:id` mengikuti query `search`, `page`, `per_page` serta DTO `cover_url` dan safe author. Unit test batas HTTP sudah tersedia, tetapi berita tetap data mock dan di luar scope live mobile v1 sampai keputusan produk berubah.

## Submission — baseline list/detail blocked

Mitra membuat submission kepada satu dosen; dosen tujuan menerima atau menolak. Attachment opsional maksimal tiga, masing-masing maksimal 20 MB, dan diunggah setelah submission memiliki ID.

SUBMISSION-01 masih blocked: mapper timestamp harus diperbaiki dan diverifikasi agar tidak menghasilkan zero time; kontrak status creation `submitted` versus contoh runtime/register `pending` harus direkonsiliasi; keputusan list/filter/pagination serta detail reference harus final. Jangan mengunci enum, mengurutkan, atau menampilkan timestamp sebelum blocker selesai.

SUBMISSION-02 dan ATTACHMENT-01 ready-for-mobile: accept tanpa body mengembalikan Project lengkap; reject mengirim `{reason}`; reject/cancel sukses memakai `data:null`. Attachment memakai metadata publik aman dan tidak pernah `file_path`. Streaming mendukung `?download=1` dan HTTP Range.

## Project dan logbook — ready-for-mobile; verifikasi runtime diperlukan

Project berasal dari submission accepted. Status: `active` → `completion_requested` → `completed`, `active` → `completed`, atau `active` → `cancelled`. Action status tanpa body dan sukses memakai `data:null`. List memakai `data.projects` + `data.meta`.

Logbook hanya dapat ditulis saat project `active`; edit/delete/upload hanya oleh creator. Input tanggal/waktu memakai `YYYY-MM-DD` dan `HH:mm`; format response runtime harus diverifikasi sebelum parser dibuat. Attachment logbook hanya detected `image/*`, maksimum lima, dan memakai metadata publik aman.

## Chat — not-ready; kontrak rinci masih Draft

UI chat tetap mock. `unand-hub-api/docs/specs/chat.md` masih Draft; jangan mengintegrasikan REST, attachment, read/typing, atau WebSocket sampai spec Approved dan CHAT-01 verified.

## Notifikasi — ready-for-mobile; verifikasi runtime diperlukan

Endpoint: `GET /notifications?page=1&per_page=20`, `GET /notifications/unread-count`, `POST /notifications/:id/read`, dan `POST /notifications/read-all`. List memakai `data.notifications` + `data.meta`, unread memakai `data.count`, dan read actions sukses memakai `data:null`.

`entity_type` v1 hanya `submission`, `project`, atau `conversation`. Field actor/target/read dapat null atau omitted. Jika target unsupported, hilang, atau tidak dapat diakses, tampilkan `message` tanpa navigasi. Tidak ada push, filter server, atau delete pada v1; unread chat terpisah dari inbox.

## Kontrak respons dan error

Semua respons memakai envelope `{code,message,data}`. Aksi tanpa entity berhasil mengembalikan 200 dengan `data:null`. Backend menentukan authorization; UI hanya menyembunyikan aksi yang tidak berlaku. Belum ada stable application error code lintas domain, sehingga mobile tidak boleh branch pada `message`. Gunakan HTTP status dan field data yang secara eksplisit dikontrak.
