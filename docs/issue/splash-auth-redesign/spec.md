# Spec — Splash Screen & Redesign Autentikasi "Deep Heritage"

> Task desain UI/UX: splash animasi + redesign 5 layar auth. Keputusan arah disepakati bersama user (interview 28 Okt 2026).
>
> **Status: resolved** — diimplementasi penuh; `tsc --noEmit` + `expo lint` bersih; bundle android & web sukses; QA visual via render satori 3 layar kunci (splash, sign-in, register).

## Latar

Kode saat ini masih template: `src/app/index.tsx` adalah placeholder loading polos, layar auth fungsional tapi generik (kartu putih + form standar). Brief: splash berkesan sebelum login, lalu halaman autentikasi **elegan–profesional** dengan memanfaatkan style yang sudah ada (MD3 tokens hijau Unand, Manrope + Inter).

## Keputusan settled

1. **Splash**: layar in-app animasi (bukan native statis saja) → auto-transisi ke sign-in ±2.4s, tap di mana pun untuk skip. Native splash (app.json) dijaga sebagai handoff awal; backgroundColor diubah ke `#012A12` agar menyatu dengan kanvas splash in-app.
2. **Arah visual**: **Deep Heritage** — kanvas hijau tua dramatis (hutan gelap → emerald) dengan cahaya emas, elemen frosted-glass, crest/logo besar di atas gradient. Emas = aksen (progress, glow, step badge, detail mikro), hijau = warna aksi.
3. **Scope**: splash + semua 5 layar auth (sign-in, register, register-verify, forgot-password, reset-password).
4. **Motion**: profesional halus — entrance staggered 250–400ms, transform/opacity saja, easing lembut. Tidak ada animasi yang menghalangi fungsi.

## Bahasa desain "Warisan Andalas"

- **Kanvas brand**: gradient vertikal `#012A12 → #01632A → #018737`, glow radial emas berlapis di belakang crest, lengkungan arc halus (motif sinar logo, putih 4–6%), partikel emas kecil (opacity 15–35%).
- **Crest badge**: lingkaran frosted (putih 10% + border putih 20%) dengan glow emas di belakang; logo PTNBH asli di dalamnya.
- **Sheet form**: ivory `#F5F7F6`, rounded-t 32px, shadow hijau lembut. Isi form tetap terang demi keterbacaan; glass hanya di elemen non-kritis (badge, chip) karena RN tidak punya backdrop-blur universal.
- **Field**: tinggi seragam 56px, rounded-lg (16px), ikon kiri dalam chip tint hijau muda, fokus = border primary + ring lembut, error = border error + pesan di bawah field.
- **CTA**: pill (rounded-full) h-56px, flat emerald + shadow hijau lembut; disabled opacity 40%.
- **AuthAppBar** (layar turunan): band heritage hijau — back button frosted, judul putih Manrope, step badge pill emas-tint. Komponen global `AppBar` TIDAK diubah (dipakai layar lain).
- **Tipografi**: Manrope ExtraBold untuk display, Inter untuk body — mengikuti token tailwind yang ada. Heading max 2 baris.
- **Warna emas**: `#E7C65F` (emas hangat) dan `#FFDD00` (tertiary token yang ada) hanya sebagai aksen cahaya — bukan warna teks utama di atas terang.

## Struktur file

```
src/features/auth/components/
├── reveal.tsx            # wrapper entrance animasi (delay props)
├── auth-backdrop.tsx     # kanvas heritage (gradient + arc + partikel + glow)
├── crest-badge.tsx       # lingkaran frosted + crest + glow emas
├── auth-app-bar.tsx      # band heritage untuk layar turunan
└── auth-field.tsx        # field input terpadu (label, ikon, fokus, error)
```

Layar: `src/app/index.tsx` (splash), `src/app/(auth)/*.tsx` (5 layar), `(auth)/_layout.tsx` (status bar light, bg kanvas).

## Motion spec

- Splash: crest scale 0.82→1 (spring, 500ms) + fade; glow pulse loop 2.4s; wordmark/tagline naik 16px + fade staggered 120ms; progress bar emas scaleX 0→1 (1.9s); selesai → fade out layar → `router.replace('/(auth)/sign-in')`.
- Auth: elemen kanvas stagger 0/90/180ms; sheet naik 28px + fade 320ms; isi sheet stagger 70ms per blok.
- Reduced motion: durasi diperpendek, tanpa travel besar (tetap tampil, tidak hilang).

## Accessibility & UX (dari ui-ux-pro-max)

- Kontras teks ≥ 4.5:1 (putih/putih-70 hanya di atas kanvas gelap; body di sheet pakai on-surface).
- `accessibilityLabel` pada semua input/toggle; label terlihat (bukan placeholder-only); keyboard sesuai tipe (phone-pad, email); OTP pakai `sms-otp` autocomplete + paste diperbolehkan (sudah ada di OtpInput).
- Submit punya feedback: tombol disabled saat validasi belum cukup; state loading ditambahkan pada fase API nanti (menunggu kontrak).
- Touch target ≥ 44px (tombol aksesibilitas field, back button 44px).
- Status bar: light di auth (kanvas atas gelap).

## Yang tidak diubah

- Kontrak navigasi expo-router, nama route, alur mock (`useMockSession`), OtpInput logic, Button global (dipakai lintas app), AppBar global, `app.json` kecuali backgroundColor splash.
- Tanpa perubahan API; semua tombol tetap mock sesuai fase repo.

## Verifikasi

`npx tsc --noEmit` + `npx expo lint` lulus; alur splash → sign-in → register → verify → forgot → reset bisa dibuka tanpa error; tidak ada regression di layar non-auth.
