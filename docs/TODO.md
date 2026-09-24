# Rencana implementasi mobile

Diadaptasi dari `unand-hub-fe/TODO-MOBILE.md`. Checklist ini melacak **kode dalam repo ini**, bukan progres dashboard atau kesiapan backend. Semua item belum dicentang karena aplikasi masih template Expo. Periksa status endpoint pada kontrak API sebelum memulai item bertanda **menunggu API**. Detail perilaku dan kriteria tiap fitur ada di [MOBILE.md](MOBILE.md).

## Prasyarat API (catatan vault saat sinkronisasi)

- Dicatat tersedia: auth (login, OTP, refresh/logout, `/auth/me`, reset password), user CRUD dan pencarian dosen.
- Dicatat menunggu: streaming attachment dan listing/detail/keputusan/cancel submission; project/logbook; chat REST dan WebSocket; inbox notifikasi.

## 0. Fondasi

- [ ] Sesuaikan aplikasi template dengan identitas dan desain Unand Hub dari [Stitch](https://stitch.withgoogle.com/projects/15242648493969521595).
- [ ] Tentukan base URL untuk development/production dan siapkan client HTTP, penanganan 401/refresh sekali, serta type dari kontrak API.
- [ ] Siapkan komponen form, badge, modal, loading, empty, dan error sesuai kebutuhan layar; evaluasi styling Tailwind-compatible/pola shadcn yang direncanakan vault terhadap stack Expo yang sudah ada.

## 1. Session dan autentikasi

- [ ] Simpan token di secure storage, pulihkan session lewat `/auth/me`, dan arahkan navigasi mitra/dosen menurut role.
- [ ] Login telepon mitra/email dosen, registrasi OTP mitra, reset password mitra, logout; jaga pesan request OTP tetap generik.
- [ ] Hapus session saat refresh gagal; uji login, token kedaluwarsa/rotasi, pemulihan, logout, dan jaringan terputus.

## 2. Profil dan pencarian dosen

- [ ] Onboarding dan edit profil mitra, indikator kelengkapan, profil dosen sendiri dan publik; batasi tampilan data privat.
- [ ] Foto serta attachment profil (SK/SIUP) — **menunggu API**.
- [ ] Daftar dosen dengan pencarian/filter gabungan, paginasi, pembatalan request lama, dan detail publik.
- [ ] Aksi chat/submission dari detail dosen — tampilkan setelah API masing-masing siap.

## 3. Submission

- [ ] Form submission tanpa draft dan upload hingga tiga attachment — verifikasi API upload/streaming dahulu.
- [ ] Daftar/detail/filter submission mitra dan dosen, cancel saat `submitted`, keputusan terima/tolak dengan alasan, serta link project — **menunggu API**.

## 4. Project dan logbook — menunggu API

- [ ] Daftar/detail project beserta status; logbook terbaru dulu, buat/edit/hapus entry milik mitra, upload maksimal lima attachment.
- [ ] Request completion mitra, complete dosen, cancel, dan sembunyikan aksi logbook setelah project `completed`.

## 5. Chat — menunggu API

- [ ] Daftar/detail conversation, pengiriman REST dengan `client_msg_id` yang tetap saat retry, attachment, read marker, dan typing indicator.
- [ ] WebSocket receive-only, reconnect bertahap, ambil pesan tertinggal, dan pastikan chat tetap berjalan lewat REST tanpa socket.

## 6. Notifikasi — menunggu API

- [ ] Badge unread, inbox cursor, tandai satu/semua dibaca, deep link ke entity, dan pesan umum saat entity hilang.
- [ ] Refresh inbox ketika app dibuka/foreground serta setelah aksi utama; pisahkan unread chat dan inbox.

## 7. Pemeriksaan dan rilis

- [ ] Tiap layar punya loading/success/empty/error, submit tidak ganda, warna status konsisten, layout layak di berbagai ukuran layar.
- [ ] Uji alur mitra (registrasi → profil → dosen → submission → project → logbook) dan dosen (login → submission → keputusan → project → selesai), termasuk offline/retry/reconnect.
- [ ] Pastikan token/data sensitif tidak masuk log; jalankan lint, typecheck, dan build Android/iOS sesuai target.

Chat boleh didahulukan dari submission jika endpoint backend tersedia lebih dahulu. Saat requirement berubah, perbarui [MOBILE.md](MOBILE.md) lalu checklist ini; centang hanya jika sudah terimplementasi di repo ini.
