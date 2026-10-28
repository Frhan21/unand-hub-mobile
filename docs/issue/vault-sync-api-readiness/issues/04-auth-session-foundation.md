# 04: Implementasikan auth dan session foundation

**What to build:** Hadirkan login, OTP registration/reset, secure session restore, refresh sekali, role-based routing, dan logout sebagai vertical slice yang bekerja di Android.

**Blocked by:** 03: Selesaikan kontrak auth dan environment

**Status:** in-progress

- [x] Token disimpan dengan secure storage Expo SDK 57 dan tidak masuk log.
- [x] Identity/role session berasal dari `/auth/me`, bukan selector mock.
- [x] 401 melakukan satu refresh single-flight dan satu replay; gagal refresh membersihkan session.
- [ ] OTP/register/reset dihubungkan ke API dan tidak branch pada message.
- [x] Login mencegah submit ganda dan logout membersihkan session lokal walau request server gagal.
- [ ] Smoke Android diselesaikan; automated session/refresh tests, lint, dan typecheck sudah lulus.

## Comments

API client berbasis native `fetch`, secure token store, auth session provider, login nyata, dan Jest seam telah ditambahkan tanpa mengganti redesign visual auth yang sudah ada.
