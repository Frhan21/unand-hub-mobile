# 07: Jalankan Android quality pass dan sinkronisasi vault

**What to build:** Verifikasi seluruh redesign post-login untuk kedua role, perbaiki regression UX/accessibility, dan selaraskan dokumentasi repo serta vault dengan implementasi aktual.

**Blocked by:** 01–06 resolved untuk release frontier yang dipilih

**Status:** blocked

- [x] `npm test`, `npx tsc --noEmit`, dan `npx expo lint` lulus.
- [ ] Smoke Android Mitra lulus: session entry → Beranda → Temukan Dosen → submission fixture → project/logbook → profile/settings/logout.
- [ ] Smoke Android Dosen lulus: session entry → Beranda → review fixture → project completion matrix → profile/settings/logout.
- [ ] Form auth dan post-login dapat ditap/diisi tanpa focus-jump; keyboard, safe area, touch target, contrast, fallback image, dan accessibility diaudit.
- [x] Tidak ada CTA inert, data mock yang diklaim live, capability Chat unsupported, atau data Dosen privat/unconfirmed.
- [ ] Visual QA selesai pada dashboard kedua role, review Dosen, detail project active/completion-requested, detail Dosen, form logbook, dan profil.
- [ ] `docs/MOBILE.md`, `docs/TODO.md`, `docs/ARCHITECTURE.md` bila relevan, ticket, serta vault `frontend-mobile/` mencerminkan status aktual.
- [ ] Code review ditindaklanjuti; seluruh ticket selesai diberi `Status: resolved` dan Comments; `git status` + `git diff --stat` ditampilkan tanpa commit/push.

## Comments

Quality gate final 28 Oktober 2026: `npx tsc --noEmit` ✅, `npx expo lint` ✅, `npm test` ✅ (10 suite / 64 test). Android JS export dengan `npx expo export --platform android --output-dir /tmp/opencode/unand-hub-dist` ✅; ini hanya build smoke dan **bukan** pengganti smoke interaksi perangkat.

Smoke Android Mitra/Dosen dan visual QA perangkat belum dapat dilakukan: environment tidak memiliki `adb`, Android SDK, atau emulator. Karena itu ticket tetap `blocked` dan acceptance gabungan pada ticket 02–06 sengaja dikembalikan ke unchecked walaupun test/lint/typecheck lulus.

`npx expo-doctor --verbose`: 20/21 check lulus. Satu check gagal karena patch mismatch yang sudah ada: `@expo/ui` expected `~57.0.26` (found `57.0.22`), `expo ~57.0.31` (`57.0.27`), `expo-constants ~57.0.22` (`57.0.21`), `expo-linking ~57.0.13` (`57.0.12`), `expo-router ~57.0.29` (`57.0.25`), dan `expo-splash-screen ~57.0.10` (`57.0.9`). `npx expo install --fix` tidak dijalankan otomatis agar tidak mengubah dependency/lock working tree tanpa keputusan eksplisit.

Code review dua sumbu sudah dijalankan dan temuan ditindaklanjuti: auth debug logging dan facade role mock dihapus; register verify tidak lagi pseudo-login; seluruh route domain memakai `Stack.Protected`; submission fixture memakai `decisionPending` + scope role tanpa timestamp/enum API blocked; target notifikasi juga divalidasi terhadap inventory route; bug link Beranda, effective project status/action, parsing hari kalender, invalid logbook project, guard create submission, safe-area header, raw title Android, dan utility `h-13` diperbaiki. Audit source tidak menemukan CTA `onPress={() => {}}`, raw `file_path`, NIP/email/telepon Dosen publik, atau capability Chat live; link teks Beranda dinaikkan ke touch target minimum 44dp.

Dokumen repo `docs/MOBILE.md`, `docs/ARCHITECTURE.md`, `docs/TODO.md`, serta ticket 01–06 telah diselaraskan dengan status fixture dan batas integrasi aktual. Folder/path vault `frontend-mobile/` tidak ditemukan di workspace ini, sehingga sinkronisasi vault masih tertunda.

Android emulator review dari screenshot pengguna menemukan gutter horizontal hilang pada semua band `LinearGradient`: padding sebelumnya dipasang lewat `className` langsung pada komponen pihak ketiga sehingga interop NativeWind tidak konsisten di Android. Fix memindahkan gutter ke `View` native/style eksplisit (`WORKSPACE_GUTTER` 20dp, `AUTH_APP_BAR_GUTTER` 16dp), memindahkan radius/clipping WorkHeader ke native style, merapatkan ritme header profil, serta menghapus navigasi Profil yang duplikat. Regression test frame ditambahkan; quality gate setelah fix: `tsc` ✅, lint ✅, 11 suite / 67 test ✅, Android export ✅. Verifikasi screenshot emulator setelah fix tetap diperlukan.
