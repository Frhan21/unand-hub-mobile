# Spesifikasi fitur mobile

Diselaraskan dengan kontrak `unand-hub-api/docs/specs/` dan implementasi backend per 28 September 2026. Semua path endpoint di bawah relatif terhadap `/api/v1`; kontrak API tetap menjadi sumber utama bila dokumen ini tertinggal. Dashboard admin tidak termasuk cakupan aplikasi ini.

## Navigasi dan slicing UI — disetujui

Aplikasi memakai empat tab untuk kedua role: **Beranda**, **Chat**, **Notifikasi**, dan **Profil**. Beranda menjadi pusat kerja dengan dua ringkasan aktivitas utama: submission dan project. Direktori dosen diakses dari quick action Beranda, sedangkan logbook diakses dari detail project. Profil menyediakan shortcut sekunder ke aktivitas, bukan menjadi pusat monitoring.

Slicing memakai shell mock Mitra dan Dosen yang berbeda. Mitra melihat submission aktif, project berjalan, kelengkapan profil, organisasi, dan legalitas. Dosen melihat submission yang perlu ditinjau, project bimbingan, identitas akademik, dan kepakaran. Pemilihan role pada login hanya untuk preview UI; setelah integrasi API, role final wajib berasal dari `/auth/me`.

Arah visual mengikuti Stitch dengan pengembangan institusional modern: hijau Unand sebagai warna utama, emas sebagai aksen terbatas, permukaan terang, empat tab yang tidak bertabrakan, dan layout Android-first. Logo `assets/images/Logo ptnbh.png` hanya tampil pada splash/session dan auth. Berita tetap data mock di bawah aktivitas Beranda karena belum termasuk API v1.

Setiap domain perlu memiliki rancangan loading, empty, error/retry, dan success. Selama fase slicing, state tersebut boleh memakai data mock dan tidak menyatakan endpoint telah terintegrasi.

## Authentication — disetujui; endpoint dicatat tersedia

**Aktor:** mitra login dengan telepon, dosen dengan email. Satu form login memakai `identifier` + `password`, dengan switch role visual untuk mengganti label, placeholder, dan keyboard. Setelah login, `/auth/me` tetap menentukan navigasi berdasarkan role.

**Layar:** login, request OTP registrasi mitra, verifikasi OTP enam digit beserta data registrasi, request OTP reset password mitra, verifikasi OTP dan password baru, serta layar loading pemulihan session. Reset password dosen melalui admin dashboard, bukan mobile.

**Aturan:** request OTP selalu menampilkan respons generik (jangan mengungkap apakah nomor terdaftar). OTP berisi enam digit, berlaku lima menit, maksimal tiga percobaan, dan dapat dikirim ulang setelah 60 detik; batas percobaan atau kirim ulang terlalu cepat menghasilkan 429. Verifikasi registrasi yang berhasil menyimpan pasangan token dan menuju pelengkapan profil. Access token berlaku 12 jam; refresh token berlaku tiga hari, sekali pakai, dan dirotasi. 401 → refresh sekali → ulangi request; refresh gagal → hapus session dan kembali ke login. Bila jaringan putus saat verifikasi, user dapat mencoba lagi. Logout menghapus token lokal.

**Endpoint:** `POST /auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/register/request-otp`, `/auth/register/verify`, `/auth/password/forgot`, `/auth/password/reset`; `GET /auth/me`.

## Profil — draft; foto dan attachment menunggu API

**Layar:** onboarding kelengkapan profil mitra, tampil/edit profil mitra, profil dosen sendiri, dan profil publik dosen.

**Aturan:** rancangan field profil mitra meliputi nama lengkap, nomor telepon, jenis kelamin, tanggal lahir, email, institusi, jabatan, posisi, asal daerah, dan foto. Kelengkapan minimum menjadi prasyarat submission; tampilkan indikator lengkap/belum dan jelaskan field yang kurang. Form harus berlabel, tervalidasi, dan dinonaktifkan selama simpan. Data privat dosen (email/telepon) tidak ditampilkan pada profil publik; tampilkan hanya data API yang diizinkan, termasuk fakultas, program studi, kepakaran. Tampilkan nomor telepon hasil normalisasi API (misalnya `+62...`). Upload foto/attachment gagal tidak membatalkan data profil yang sudah tersimpan.

**Menunggu API:** kontrak endpoint profil dan alur upload foto belum final di spec vault. Surat SK dan SIUP (maksimal lima attachment) hanya ditampilkan bila endpoint tersedia. Jangan menganggap endpoint attachment submission dapat dipakai untuk profil tanpa kontrak backend.

## Pencarian dosen — disetujui; endpoint dicatat tersedia

**Aktor:** mitra dan dosen terautentikasi. **Layar:** daftar dosen dengan search/filter/paginasi dan detail profil publik.

**Aturan:** gunakan satu query `GET /users` dengan `role=dosen`, `name`, `expertise`, `faculty`, `study_program`, `page`, `per_page`; default 20 dan maksimum 100 item per halaman. Filter dapat dikombinasikan. Detail memakai `dosen_profile` dari listing atau `GET /users/:id`. Gunakan infinite scroll atau tombol “Muat berikutnya”, tanpa request tambahan setelah halaman terakhir. Batalkan request pencarian lama saat query berubah. Jika kosong, tampilkan ajakan mengubah filter. Jangan tampilkan data privat. Aksi “Mulai chat” dan “Buat submission” pada detail dosen hanya muncul ketika endpoint terkait siap; form submission mengisi dosen tujuan.

## Submission — disetujui; API tersedia

**Aktor:** mitra membuat; dosen tujuan meninjau. **Layar mitra:** daftar/filter status, form dosen tujuan/judul/lokasi/deskripsi, upload maksimal tiga attachment masing-masing maksimal 20 MB, detail status/attachment/alasan penolakan. **Layar dosen:** daftar submission masuk, detail, keputusan terima atau tolak dengan alasan wajib.

**Aturan:** tidak ada draft UI; kirim form langsung menjadi `submitted`. Setelah submission memiliki ID, upload attachment selama status mengizinkan. Status: `submitted`, `accepted`, `rejected`, `cancelled`. Mitra hanya dapat membatalkan saat `submitted`; perubahan dosen tujuan dilakukan dengan membatalkan submission lama dan membuat yang baru. Submission `accepted` membuat tepat satu project. Dosen yang bukan tujuan tidak melihat tombol keputusan, sedangkan backend membatasi akses. Saat upload gagal, submission yang sudah dibuat tetap ada dan upload dapat diulang bila status masih memperbolehkan. Daftar mengembalikan `data.submissions` dan `data.total` tanpa pagination meta.

**Endpoint:** `POST /submissions`, `GET /submissions`, `GET /submissions/:id`, `POST /submissions/:id/attachments`, `GET /submissions/:id/attachments/:aid`, `POST /submissions/:id/accept`, `POST /submissions/:id/reject`, `POST /submissions/:id/cancel`. Streaming attachment mendukung `?download=1` dan HTTP Range.

## Project dan logbook — disetujui; API tersedia

**Layar:** daftar/detail project dan status, daftar logbook terbaru dulu, form tanggal/waktu/detail/lokasi/attachment, edit/hapus entry milik penulis, serta aksi penyelesaian dan pembatalan.

**Aturan:** project berasal dari submission yang diterima; tidak ada form pembuatan project tersendiri. Status `active` → `completion_requested` oleh mitra; dosen dapat mengubah `active` atau `completion_requested` menjadi `completed`. Mitra dan dosen peserta project dapat membatalkan. Mitra dan dosen dapat membuat logbook; edit, hapus, dan upload attachment hanya untuk entry milik penulis. Maksimal lima attachment per entry. Penulisan hanya diizinkan saat project `active`; project `completed` atau `cancelled` bersifat terminal. Daftar project dan logbook memakai pagination pada `data.meta`. Tampilkan riwayat status hanya bila API menyediakannya.

**Endpoint:** `GET /projects`, `GET /projects/:id`, `POST /projects/:id/request-completion`, `POST /projects/:id/complete`, `POST /projects/:id/cancel`, `GET/POST /projects/:id/logbooks`, `GET/PUT/DELETE /logbooks/:id`, `POST /logbooks/:id/attachments`, `GET /logbooks/:id/attachments/:aid`.

## Chat — disetujui; API tersedia

**Layar:** conversation terbaru dulu dengan avatar/nama/preview, thread dengan composer/attachment dan status pending/failed, serta entry dari detail dosen. Chat bisa dimulai tanpa submission.

**Aturan:** aksi persisten memakai REST. WebSocket standar di `GET /ws` menggunakan `Authorization: Bearer <access_token>` dan menerima envelope `{event,data}` untuk `message.new`, `message.read`, `typing.start`, `typing.stop`, dan `conversation.new`; chat tetap berfungsi melalui REST bila socket gagal. Buat UUID v4 `client_msg_id` sebelum kirim dan gunakan kembali saat retry untuk idempotensi. Maksimal satu attachment per pesan: upload lebih dulu dengan `client_msg_id`, lalu kirim message berisi `attachment_id`. Paginasi pesan memakai `before`, `after`, `limit` dengan default 30 dan maksimum 100. Jeda reconnect 1, 2, 4 detik hingga maksimum 30 detik, lalu ambil pesan tertinggal memakai `after`. Kirim typing indicator paling sering sekali per tiga detik dan read marker tanpa body ketika thread dibuka/difokus. Tidak ada edit/hapus message.

**Endpoint:** `POST /conversations`, `GET /conversations`, `GET/POST /conversations/:id/messages`, `POST /conversations/:id/read`, `POST /conversations/:id/typing`, `POST /conversations/:id/attachments`, `GET /conversations/:id/attachments/:aid`, `GET /ws`.

## Notifikasi — draft; menunggu API

**Layar:** badge unread, inbox terbaru dulu dengan paginasi cursor `before`, dan navigasi ke submission/project/conversation dari `entity_type` + `entity_id`.

**Aturan:** tanpa push notification; tarik inbox ketika aplikasi dibuka, kembali ke foreground, dan setelah aksi utama (submission, keputusan, pesan). Pesan notifikasi adalah snapshot dari API, bukan teks yang dibangun ulang oleh client. Deep link ke entity hilang/tidak dapat diakses menampilkan pesan umum tanpa crash. Unread chat mengikuti read state conversation, terpisah dari badge inbox. Backend mencegah notifikasi atas aksi sendiri; FE tidak membuat ulang notifikasi yang gagal dibuat backend. Tampilkan data retensi sesuai API.

**Endpoint rancangan:** `GET /notifications` (`before`, `limit`), `GET /notifications/unread-count`, `POST /notifications/:id/read`, `POST /notifications/read-all`. Seluruhnya **menunggu API**; belum ada handler backend.

## Kontrak respons dan error

Semua respons memakai envelope `{code,message,data}`. Aksi logout, delete, dan perubahan status yang berhasil mengembalikan 200 dengan envelope, bukan 204. Gunakan pesan aman dari API: 400 untuk input tidak valid, 401 untuk autentikasi, 403 untuk izin atau kepemilikan, 404 untuk resource hilang, 409 untuk konflik status/batas attachment, dan 429 untuk pembatasan OTP. Backend tetap menjadi sumber keputusan authorization; UI hanya menyembunyikan aksi yang tidak berlaku.
