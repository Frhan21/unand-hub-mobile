# 03: Selesaikan kontrak auth dan environment

**What to build:** Tetapkan kontrak AUTH-01/AUTH-02 dan base URL agar mobile dapat membangun session tanpa branch pada message atau menebak state onboarding.

**Blocked by:** 01: Sinkronkan readiness docs dan ticket

**Status:** resolved

- [x] Diputuskan bahwa `/auth/me` role cukup untuk route guard; profile completeness dibaca terpisah.
- [x] Login/refresh/logout/me diverifikasi terhadap backend lokal; OTP tetap memakai pesan generik tanpa branch pada `message`.
- [x] Countdown OTP diperlakukan sebagai UX client dan tidak menganggap server mengirim TTL/cooldown.
- [x] Development default `http://localhost:8080/api/v1` dapat dioverride lewat `EXPO_PUBLIC_API_BASE_URL`; production sengaja belum diisi.
- [x] AUTH-01 memiliki runtime evidence lokal; AUTH-02 dibatasi pada kontrak perilaku aman yang tersedia.

## Comments

Login lokal terverifikasi untuk Mitra dan Dosen. Credential development dicatat hanya pada vault `TEST-ACCOUNTS.md` atas keputusan pengguna.
