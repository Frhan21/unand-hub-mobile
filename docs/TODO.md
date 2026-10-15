# Rencana implementasi mobile

Diadaptasi dari `unand-hub-fe/TODO-MOBILE.md`. Checklist ini melacak **kode dalam repo ini**, bukan progres dashboard atau kesiapan backend. Slicing UI memakai data mock dan tidak berarti integrasi fiturnya selesai. Periksa status endpoint pada kontrak API sebelum memulai item bertanda **menunggu API**. Detail perilaku dan kriteria tiap fitur ada di [MOBILE.md](MOBILE.md).

## Prasyarat API (diverifikasi 28 September 2026)

- Tersedia: auth (login, OTP, refresh/logout, `/auth/me`, reset password), user CRUD dan pencarian dosen, submission beserta attachment/keputusan/cancel, project/logbook beserta attachment dan perubahan status, serta chat REST/WebSocket.
- Menunggu: endpoint profil dan attachment profil (foto, SK/SIUP), serta inbox notifikasi.

## 0. Fondasi

- [x] Sesuaikan aplikasi template dengan identitas dan desain Unand Hub dari [Stitch](https://stitch.withgoogle.com/projects/15242648493969521595).
- [x] Pasang design system Stitch (NativeWind v4, token warna/tipografi, font Manrope/Inter, Material Design Icons) beserta primitives di `src/components/ui/`; routing `(auth)`, `(tabs)`, dan detail mock sudah berjalan.
- [x] Slice layar auth dari Stitch (sign-in, registrasi mitra OTP 2 langkah, reset password 2 langkah) sebagai UI statis; validasi lokal saja.
- [x] Slice Home, direktori/detail dosen, chat list/detail, notifikasi, profil mitra, submission, project, dan logbook menggunakan data mock dari Stitch; belum terhubung API.
- [x] Rapikan slicing shell utama: empat tab (Beranda, Chat, Notifikasi, Profil), shell mock Mitra/Dosen, Beranda sebagai pusat aktivitas, profil role-specific, auth memakai logo resmi, serta token warna Stitch (Primary `#018737`, Secondary `#4CAF50`, Tertiary `#FFDD00`, Neutral `#F5F7F6`).
- [ ] Lanjutkan penyelarasan pixel-level seluruh route terhadap screen Stitch dan validasi Android; detail visual masih dapat berubah.
- [ ] Lengkapi state mock loading, empty, error/retry, dan success pada domain utama; data mock tidak menandakan integrasi API selesai.
- [ ] Audit seluruh route, target navigasi, safe area, keyboard, touch target, fallback image, dan konsistensi komponen; validasi perangkat Android dilakukan setelah audit kode/visual.
- [ ] Tentukan base URL untuk development/production dan siapkan client HTTP, penanganan 401/refresh sekali, serta type dari kontrak API.
- [ ] Siapkan komponen form, badge, modal, loading, empty, dan error sesuai kebutuhan layar; evaluasi styling Tailwind-compatible/pola shadcn yang direncanakan vault terhadap stack Expo yang sudah ada.

## 1. Session dan autentikasi

- [ ] Simpan token di secure storage, pulihkan session lewat `/auth/me`, dan arahkan navigasi mitra/dosen menurut role. Layar loading session (`src/app/index.tsx`) masih placeholder.
- [ ] Hubungkan layar auth statis ke endpoint (`login`, `register/request-otp`, `register/verify`, `password/forgot`, `password/reset`); jaga pesan request OTP tetap generik.
- [ ] Hapus session saat refresh gagal; uji login, token kedaluwarsa/rotasi, pemulihan, logout, dan jaringan terputus.

## 2. Profil dan pencarian dosen

- [ ] Onboarding dan edit profil mitra, indikator kelengkapan, profil dosen sendiri dan publik; batasi tampilan data privat.
- [ ] Foto serta attachment profil (SK/SIUP) — **menunggu API**.
- [ ] Daftar dosen dengan pencarian/filter gabungan, paginasi, pembatalan request lama, dan detail publik.
- [ ] Aksi chat/submission dari detail dosen dan isi dosen tujuan pada form submission.

## 3. Submission

- [ ] Form submission tanpa draft dan upload hingga tiga attachment; pertahankan submission jika upload gagal.
- [ ] Daftar/detail/filter submission mitra dan dosen, cancel saat `submitted`, keputusan terima/tolak dengan alasan, serta link project.

## 4. Project dan logbook

- [ ] Daftar/detail project beserta status; logbook terbaru dulu, buat/edit/hapus entry milik penulis, upload maksimal lima attachment.
- [ ] Request completion mitra, complete dosen, cancel, dan sembunyikan aksi logbook setelah project tidak lagi `active`.

## 5. Chat

- [ ] Daftar/detail conversation, pengiriman REST dengan `client_msg_id` yang tetap saat retry, attachment, read marker, dan typing indicator.
- [ ] WebSocket receive-only, reconnect bertahap, ambil pesan tertinggal, dan pastikan chat tetap berjalan lewat REST tanpa socket.

## 6. Notifikasi — menunggu API

- [ ] Badge unread, inbox cursor, tandai satu/semua dibaca, deep link ke entity, dan pesan umum saat entity hilang.
- [ ] Refresh inbox ketika app dibuka/foreground serta setelah aksi utama; pisahkan unread chat dan inbox.

## 7. Pemeriksaan dan rilis

- [ ] Tiap layar punya loading/success/empty/error, submit tidak ganda, warna status konsisten, layout layak di berbagai ukuran layar.
- [ ] Uji alur mitra (registrasi → profil → dosen → submission → project → logbook) dan dosen (login → submission → keputusan → project → selesai), termasuk offline/retry/reconnect.
- [ ] Pastikan token/data sensitif tidak masuk log; jalankan lint, typecheck, dan build Android/iOS sesuai target.

Submission, project/logbook, dan chat dapat mulai diintegrasikan. Saat requirement berubah, perbarui [MOBILE.md](MOBILE.md) lalu checklist ini; centang hanya jika sudah terimplementasi di repo ini.
