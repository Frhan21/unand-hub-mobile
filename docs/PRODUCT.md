# Produk Unand Hub Mobile

Sumber: `unand-hub-fe/PRODUCT.md` (bagian mobile). Dokumen ini merangkum kebutuhan produk; perilaku final mengikuti kontrak `unand-hub-api/specs/`.

## Tujuan dan aktor

- **Mitra** menyelesaikan alur pengabdian dari ponsel: registrasi melalui OTP WhatsApp, melengkapi profil, mencari dosen, chat, submission, project, logbook, hingga penyelesaian.
- **Dosen** menggunakan aplikasi yang sama untuk melihat profil, chat, meninjau submission, membina project dan menyelesaikannya.
- **Admin** menggunakan dashboard web terpisah untuk monitoring dan administrasi; bukan role aplikasi mobile.

## Alur utama

1. Mitra mendaftar dengan nomor telepon dan memverifikasi OTP WhatsApp, lalu melengkapi profil.
2. Mitra mencari dosen menurut nama, kepakaran, fakultas, atau program studi; dapat memulai chat secara independen dari submission.
3. Mitra mengirim submission ke satu dosen dengan maksimal tiga attachment.
4. Dosen menerima atau menolak submission; penolakan wajib disertai alasan.
5. Submission diterima membentuk project aktif. Mitra dan dosen dapat menulis logbook miliknya, maksimal lima attachment per entry.
6. Mitra meminta penyelesaian atau dosen menyelesaikan project langsung.

## Cakupan versi pertama

Autentikasi (login, registrasi mitra, OTP, reset password mitra, refresh, logout), profil, pencarian dan detail dosen, submission, project/logbook, chat REST dengan WebSocket untuk event realtime, serta inbox notifikasi dalam aplikasi. Direktori/master akademik, profil beserta attachment, submission actions/attachment, project/logbook, dan notifikasi memiliki kontrak `ready-for-mobile` yang masih memerlukan runtime verification. Auth/session dan baseline submission list/detail masih blocked; kontrak rinci chat tetap Draft sehingga UI chat tetap mock.

Di luar cakupan: push notification, SSO/login pihak ketiga, diskusi publik, komentar, berita, banner, rating, eksplorasi pengabdian, edit/hapus pesan chat, dan statistik yang tidak tersedia dari API. Reset password dosen dilakukan admin melalui dashboard.

## Prioritas sumber

Jika catatan tidak selaras, ikuti kontrak API yang telah disetujui di `unand-hub-api/specs/`, lalu spesifikasi fitur mobile di [MOBILE.md](MOBILE.md), lalu ringkasan produk dan [arsitektur](ARCHITECTURE.md). Referensi desain: [Stitch Unand Hub Mobile](https://stitch.withgoogle.com/projects/15242648493969521595). Jangan membuat endpoint, field, atau perilaku bisnis berdasarkan asumsi UI.
