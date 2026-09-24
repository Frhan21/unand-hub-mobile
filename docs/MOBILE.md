# Spesifikasi fitur mobile

Diselaraskan dari tujuh dokumen `unand-hub-fe/specs/mobile/`. Status kesiapan endpoint berikut adalah **catatan vault**, bukan hasil verifikasi API terkini. Semua path endpoint di bawah relatif terhadap `/api/v1`; untuk implementasi, periksa kontrak `unand-hub-api/specs/` terlebih dahulu. Dashboard admin tidak termasuk cakupan aplikasi ini.

## Authentication — disetujui; endpoint dicatat tersedia

**Aktor:** mitra login dengan telepon, dosen dengan email. Satu form login memakai `identifier` + `password`, dengan petunjuk input menurut mode telepon/email. Setelah login, `/auth/me` menentukan navigasi berdasarkan role.

**Layar:** login, request OTP registrasi mitra, verifikasi OTP enam digit beserta data registrasi, request OTP reset password mitra, verifikasi OTP dan password baru, serta layar loading pemulihan session. Reset password dosen melalui admin dashboard, bukan mobile.

**Aturan:** request OTP selalu menampilkan respons generik (jangan mengungkap apakah nomor terdaftar). Verifikasi registrasi yang berhasil menyimpan pasangan token dan menuju pelengkapan profil. 401 → refresh sekali → ulangi request; refresh gagal → hapus session dan kembali ke login. OTP salah, kedaluwarsa, atau melewati batas percobaan ditampilkan sesuai pesan aman dari API. Bila jaringan putus saat verifikasi, user dapat mencoba lagi. Logout menghapus token lokal.

**Endpoint:** `POST /auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/register/request-otp`, `/auth/register/verify`, `/auth/password/forgot`, `/auth/password/reset`; `GET /auth/me`.

## Profil — draft; foto dan attachment menunggu API

**Layar:** onboarding kelengkapan profil mitra, tampil/edit profil mitra, profil dosen sendiri, dan profil publik dosen.

**Aturan:** rancangan field profil mitra meliputi nama lengkap, nomor telepon, jenis kelamin, tanggal lahir, email, institusi, jabatan, posisi, asal daerah, dan foto. Kelengkapan minimum menjadi prasyarat submission; tampilkan indikator lengkap/belum dan jelaskan field yang kurang. Form harus berlabel, tervalidasi, dan dinonaktifkan selama simpan. Data privat dosen (email/telepon) tidak ditampilkan pada profil publik; tampilkan hanya data API yang diizinkan, termasuk fakultas, program studi, kepakaran. Tampilkan nomor telepon hasil normalisasi API (misalnya `+62...`). Upload foto/attachment gagal tidak membatalkan data profil yang sudah tersimpan.

**Menunggu API:** kontrak endpoint profil dan alur upload foto belum final di spec vault. Surat SK dan SIUP (maksimal lima attachment) hanya ditampilkan bila endpoint tersedia. Jangan menganggap endpoint attachment submission dapat dipakai untuk profil tanpa kontrak backend.

## Pencarian dosen — disetujui; endpoint dicatat tersedia

**Aktor:** mitra dan dosen terautentikasi. **Layar:** daftar dosen dengan search/filter/paginasi dan detail profil publik.

**Aturan:** gunakan satu query `GET /users` dengan `role=dosen`, `name`, `expertise`, `faculty`, `study_program`, `page`, `per_page`; default 20 dan maksimum 100 item per halaman. Filter dapat dikombinasikan. Detail memakai `dosen_profile` dari listing atau `GET /users/:id`. Gunakan infinite scroll atau tombol “Muat berikutnya”, tanpa request tambahan setelah halaman terakhir. Batalkan request pencarian lama saat query berubah. Jika kosong, tampilkan ajakan mengubah filter. Jangan tampilkan data privat. Aksi “Mulai chat” dan “Buat submission” pada detail dosen hanya muncul ketika endpoint terkait siap; form submission mengisi dosen tujuan.

## Submission — sebagian menunggu API

**Aktor:** mitra membuat; dosen tujuan meninjau. **Layar mitra:** daftar/filter status, form dosen tujuan/judul/lokasi/deskripsi, upload maksimal tiga image masing-masing maksimal 20 MB, detail status/attachment/alasan penolakan. **Layar dosen:** daftar submission masuk, detail, keputusan terima atau tolak dengan alasan wajib.

**Aturan:** tidak ada draft UI; kirim form langsung menjadi `submitted`. Setelah submission memiliki ID, upload attachment selama status mengizinkan. Status: `submitted`, `accepted`, `rejected`, `cancelled`. Mitra hanya dapat membatalkan saat `submitted`; perubahan dosen tujuan dilakukan dengan membatalkan submission lama dan membuat yang baru. Submission `accepted` menautkan project. Dosen yang bukan tujuan tidak melihat tombol keputusan, namun backend tetap wajib membatasi akses. Saat upload gagal, submission yang sudah dibuat tetap ada dan upload dapat diulang bila status masih memperbolehkan. Nonaktifkan tombol kirim selama request. Tampilkan error API bila dosen tujuan dinonaktifkan atau batas attachment terlampaui.

**Endpoint tercatat:** `POST /submissions`; rencana `POST /submissions/:id/attachments` dan `GET /submissions/:id/attachments/:aid` (stream dengan kontrol akses). Listing, detail, keputusan, cancel, dan streaming attachment **menunggu kontrak/implementasi API lengkap** menurut vault; jangan mengarang path atau memanggilnya sebelum siap.

## Project dan logbook — draft; menunggu API

**Layar:** daftar/detail project dan status, daftar logbook terbaru dulu, form tanggal/waktu/detail/lokasi/attachment, edit/hapus entry milik mitra, serta aksi penyelesaian dan pembatalan.

**Aturan:** project berasal dari submission yang diterima; tidak ada form pembuatan project tersendiri. Status `active` → `completion_requested` oleh mitra; dosen dapat mengubah `active` atau `completion_requested` menjadi `completed`. Mitra dan dosen pada project dapat membatalkan. Logbook ditulis mitra, dibaca dosen; edit/hapus hanya untuk entry milik penulis. Maksimal lima attachment per entry. Project `completed` tidak menerima entry baru atau aksi perubahan status. Tampilkan riwayat status hanya bila API menyediakan; jangan menyimpulkan riwayat dari status saat ini. Simpan tanggal/waktu kegiatan sesuai input, termasuk kegiatan lintas hari. Bila slot attachment penuh, sembunyikan tombol tambah. Saat upload/penyimpanan gagal, ikuti respons API dan beri kesempatan mengulang.

**Endpoint rancangan:** `POST /projects/:id/logbooks`, `POST /logbooks/:id/attachments`, `GET /logbooks/:id/attachments/:aid`. Listing/detail project, update/delete logbook, penyelesaian, dan pembatalan **menunggu kontrak API**; seluruh domain ditunda sampai backend tersedia.

## Chat — draft; menunggu API

**Layar:** conversation terbaru dulu dengan avatar/nama/preview, thread dengan composer/attachment dan status pending/failed, serta entry dari detail dosen. Chat bisa dimulai tanpa submission.

**Aturan:** semua aksi memakai REST. WebSocket `/ws` hanya menerima event `message.new`, `message.read`, `typing.start`, `conversation.new`; chat tetap berfungsi melalui REST bila socket gagal. Buat UUID v4 `client_msg_id` sebelum kirim dan gunakan kembali saat retry untuk idempotensi. Maksimal satu attachment per pesan: upload lebih dulu dengan `client_msg_id`, lalu kirim message berisi `attachment_id`. Paginasi pesan memakai `before`, `after`, `limit` (default 30); `after` mengambil pesan tertinggal setelah reconnect. Jeda reconnect 1, 2, 4 detik hingga maksimum 30 detik. Kirim typing indicator paling sering sekali per tiga detik; kirim read marker ketika thread dibuka/difokus. Tidak ada edit/hapus message. Perbarui preview conversation untuk pesan masuk. Attachment yang berhasil diunggah tetapi pesan gagal dikirim ditangani menurut keputusan API.

**Endpoint rancangan:** `POST /conversations`, `GET /conversations`, `GET/POST /conversations/:id/messages`, `POST /conversations/:id/read`, `POST /conversations/:id/typing`, `POST /conversations/:id/attachments`, `GET /conversations/:id/attachments/:aid`, `GET /ws` (handshake token). Seluruhnya **menunggu API** menurut vault.

## Notifikasi — draft; menunggu API

**Layar:** badge unread, inbox terbaru dulu dengan paginasi cursor `before`, dan navigasi ke submission/project/conversation dari `entity_type` + `entity_id`.

**Aturan:** tanpa push notification; tarik inbox ketika aplikasi dibuka, kembali ke foreground, dan setelah aksi utama (submission, keputusan, pesan). Pesan notifikasi adalah snapshot dari API, bukan teks yang dibangun ulang oleh client. Deep link ke entity hilang/tidak dapat diakses menampilkan pesan umum tanpa crash. Unread chat mengikuti read state conversation, terpisah dari badge inbox. Backend mencegah notifikasi atas aksi sendiri; FE tidak membuat ulang notifikasi yang gagal dibuat backend. Tampilkan data retensi sesuai API.

**Endpoint rancangan:** `GET /notifications` (`before`, `limit`), `GET /notifications/unread-count`, `POST /notifications/:id/read`, `POST /notifications/read-all`. Seluruhnya **menunggu API** menurut vault.
