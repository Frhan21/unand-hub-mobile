# Android development dari WSL2

Project dan Metro berjalan di WSL2. Android Studio, SDK, emulator, serta ADB berjalan di Windows.

## Setup mesin ini

- Android Studio: `C:\Program Files\Android\Android Studio`
- Android SDK: `C:\Users\Asus\AppData\Local\Android\Sdk`
- Platform/build tools: API 36
- AVD: `Medium_Phone_API_36.1`
- Helper WSL berada di `~/.zshrc`: `adb`, `android-studio`, dan `android-emulator`.
- `ANDROID_HOME` menunjuk ke `~/.android-windows-sdk`, bridge berisi executable tanpa ekstensi yang di-symlink ke SDK Windows. Bridge diperlukan karena Expo menjalankan `adb` sebagai child process; alias shell ke `adb.exe` tidak cukup.

Path memakai akun Windows mesin ini. Developer lain harus mengganti `Asus` dengan user Windows-nya dan menyesuaikan nama AVD dari output `emulator.exe -list-avds`.

Muat helper pada terminal baru atau jalankan:

```sh
source ~/.zshrc
```

## Emulator

1. Buka Android Studio Windows dan jalankan AVD dari **Tools → Device Manager**. Cara ini lebih andal daripada memulai GUI emulator dari proses WSL non-interaktif.
2. Dari root project, jalankan:

```sh
npm run android
```

Command ini otomatis menyalakan AVD bila belum berjalan, menunggu Android selesai boot, memasang reverse port Metro, menjalankan Expo, dan membuka Expo Go.

Untuk pemeriksaan manual:

```sh
adb devices -l
```

Jika Expo Go belum ada, unduh versi yang cocok dengan SDK 57 lalu instal APK melalui ADB Windows.

## HP Android fisik

1. Aktifkan Developer options dan USB debugging.
2. Sambungkan USB, izinkan prompt sidik kunci RSA pada HP, lalu cek `adb devices -l`.
3. Jalankan `adb reverse tcp:8081 tcp:8081`, kemudian buka project dari Expo Go. `--tunnel` dapat dipakai bila koneksi LAN/USB tidak tersedia.

## Batasan

Workflow ini untuk Expo Go. `expo run:android` dan native local build membutuhkan JDK serta Android SDK pada OS yang menjalankan command. Gunakan toolchain Windows dengan project di filesystem Windows, atau instal toolchain Linux terpisah di WSL. Jangan membuat/mengedit folder native secara manual; project memakai Expo CNG.
