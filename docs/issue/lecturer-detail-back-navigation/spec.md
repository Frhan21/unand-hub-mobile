# Spec — Navigasi Kembali Detail Dosen

> Menambahkan affordance kembali yang terlihat dan aman pada profil publik Dosen.
>
> **Status: planned** — keputusan UX dan seam verifikasi telah disetujui.

## Problem statement

Layar `src/app/dosen/[id].tsx` menyembunyikan native stack header dan tidak menyediakan tombol kembali pada state profil yang berhasil dimuat. Pengguna hanya dapat mengandalkan gesture atau tombol sistem Android, sehingga arah kembali tidak terlihat. State Dosen tidak ditemukan memiliki aksi kembali, tetapi belum menyediakan fallback saat route dibuka lewat deep link tanpa riwayat.

## User story

Sebagai Mitra atau Dosen yang membuka profil publik Dosen, saya ingin melihat tombol kembali yang jelas agar dapat kembali ke konteks sebelumnya atau ke Direktori Dosen bila profil dibuka langsung.

## Keputusan settled

- Feature slug: `lecturer-detail-back-navigation`.
- Tampilkan `AppBar` standar berwarna putih di atas hero hijau.
- Judul app bar: **Detail Dosen**.
- Gunakan kontrol kembali bersama yang sudah menyediakan ikon konsisten, target sentuh 44dp, pressed state, dan accessibility label **Kembali**.
- Jika stack memiliki riwayat, jalankan `router.back()`.
- Jika tidak ada riwayat, jalankan `router.replace('/dosen')` agar deep link tidak menghasilkan aksi buntu dan tidak menumpuk detail di atas direktori.
- Terapkan perilaku yang sama pada state profil tidak ditemukan.
- Set `WorkHeader` ke `insetTop={false}` karena safe-area atas ditangani oleh app bar.
- Jangan mengubah isi profil, CTA, data fixture, kontrak API, atau bahasa visual lain.

## Seam testing

Seam publik yang diuji adalah perilaku aksi kembali detail Dosen melalui helper navigasi yang menerima kemampuan router:

1. Saat riwayat tersedia, aksi memanggil `back` dan tidak memanggil fallback.
2. Saat riwayat tidak tersedia, aksi mengganti route dengan `/dosen` dan tidak memanggil `back`.

Test ini menangkap regresi keputusan navigasi termasuk deep-link fallback. Test tidak memverifikasi rendering native atau tata letak visual; lint, typecheck, mechanical design detector, dan smoke test emulator menutup bagian tersebut.

## Acceptance criteria

- [ ] Profil Dosen yang berhasil dimuat menampilkan app bar berjudul **Detail Dosen** sebelum hero.
- [ ] Tombol kembali dapat ditemukan screen reader sebagai tombol bernama **Kembali** dan memenuhi target sentuh yang sudah ditetapkan komponen bersama.
- [ ] Tombol memanggil `router.back()` saat riwayat tersedia.
- [ ] Tombol menuju `/dosen` dengan replace saat layar dibuka tanpa riwayat.
- [ ] State Dosen tidak ditemukan memakai perilaku fallback yang sama.
- [ ] Hero tidak menggandakan inset status bar.
- [ ] Test navigasi, test suite, lint, dan typecheck lulus.
- [ ] Tampilan diverifikasi pada emulator Android bila runtime tersedia.
- [ ] Tidak ada commit atau push otomatis.

## Out of scope

- Redesign profil Dosen.
- Integrasi endpoint detail Dosen.
- Perubahan struktur navigator global atau anchor route.
- Perubahan copy dan data profil selain judul app bar.
