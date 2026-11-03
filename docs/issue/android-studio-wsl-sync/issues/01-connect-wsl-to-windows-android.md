# 01: Hubungkan WSL ke Android tooling Windows

**What to build:** Konfigurasikan terminal WSL agar memakai Android Studio, SDK, ADB, AVD, dan perangkat fisik Windows untuk menjalankan aplikasi Expo Go, lalu dokumentasikan workflow dan verifikasi smoke test.

**Blocked by:** none

**Status:** resolved

- [x] `~/.zshrc` menyediakan helper persisten untuk Android SDK Windows, `adb`, emulator, dan Android Studio tanpa merusak PATH Linux.
- [x] Android SDK Platform 36, build-tools, platform-tools, emulator, dan AVD `Medium_Phone` terdeteksi.
- [x] Emulator Windows dapat dijalankan dan muncul pada `adb devices -l`.
- [x] Workflow HP fisik melalui USB debugging terdokumentasi; perangkat fisik belum tersedia saat verifikasi.
- [x] Expo SDK 57 start dari WSL dan aplikasi terbuka di Expo Go pada target Android.
- [x] Batas bahwa `expo run:android` memerlukan toolchain pada OS yang sama terdokumentasi.
- [x] `npm run lint` dan `npm run typecheck` lulus.
- [x] Code review ditindaklanjuti; ticket diberi `Status: resolved` dan hasil dicatat di Comments.
- [x] `git status` dan `git diff --stat` ditampilkan tanpa commit/push.

## Comments

Selesai 30 Oktober 2026. Windows Android SDK menyediakan Platform 36, Build Tools 36.1.0, platform-tools 36.0.0, emulator 36.2.12, dan AVD `Medium_Phone_API_36.1` (Android 16). Emulator terdeteksi sebagai `emulator-5554 device`. Expo Go 57.0.9 diinstal, `adb reverse tcp:8081 tcp:8081` diterapkan, bundle Android berhasil (1868 modul), dan foreground activity terverifikasi sebagai `host.exp.exponent.experience.ExperienceActivity` tanpa fatal Android log.

Quality gate: `npm run lint` dan `npm run typecheck` lulus. React Native DevTools opsional gagal dibuka karena library WSL `libnspr4.so` tidak ada, tetapi Metro bundling dan app runtime tetap berhasil; dependency sistem tidak ditambah karena tidak diperlukan untuk menjalankan aplikasi.

Follow-up: Expo CLI `Opening on Android` awalnya gagal dengan `spawn adb ENOENT` karena alias zsh tidak diwariskan sebagai executable child process. Fix menambahkan bridge `~/.android-windows-sdk/platform-tools/adb` menuju `adb.exe`, lalu menetapkan `ANDROID_HOME`, `ANDROID_SDK_ROOT`, dan `PATH`. Repro Node `spawnSync("adb", ["devices"])` kini exit 0.
