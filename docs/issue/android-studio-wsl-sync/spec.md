# Spec — Android Studio WSL Sync

> Hubungkan project Expo SDK 57 di WSL2 dengan Android Studio, Android SDK, emulator, dan perangkat fisik yang berjalan di Windows.
>
> **Status: approved**

## Problem statement

Project berjalan di WSL2, sedangkan Android Studio dan Android SDK sudah terpasang di Windows. WSL belum memiliki `adb`, `ANDROID_HOME`, Java, atau SDK Linux sehingga Expo belum dapat membuka target Android dari terminal project.

## Keputusan settled

- Gunakan instalasi Windows yang sudah ada; jangan duplikasi Android Studio/SDK di WSL.
- Metro/Expo tetap berjalan dari repo WSL.
- Gunakan Expo Go untuk smoke test; native local build `expo run:android` di luar cakupan karena toolchain berada di OS berbeda.
- Dukung AVD terpasang `Medium_Phone_API_36.1` dan HP Android fisik melalui Windows `adb.exe`.
- Tambahkan helper persisten ke `~/.zshrc`; jangan simpan konfigurasi mesin lokal ke source aplikasi.
- Expo SDK 57 membutuhkan Android API 36; instalasi Windows harus menyediakan platform/build tools tersebut.

## Implementasi

1. Definisikan lokasi SDK Windows versi WSL dan alias/fungsi untuk `adb`, emulator, serta Android Studio.
2. Pastikan helper menangani path dengan spasi dan tidak menambahkan binary Windows mentah ke `PATH` Linux.
3. Jalankan AVD Windows, tunggu boot, lalu verifikasi lewat ADB.
4. Jalankan Expo dari WSL dengan koneksi yang dapat dijangkau emulator/HP.
5. Catat workflow dan batas native build di dokumentasi repo.

## Testing seam

Tidak menambah test runner. Verifikasi pada batas lingkungan nyata:

- helper shell memanggil `adb.exe` dan Android Studio Windows;
- ADB melihat emulator atau HP;
- `npx expo start` SDK 57 berjalan tanpa error;
- aplikasi terbuka di Expo Go;
- lint dan typecheck tetap lulus.

## Non-goals

- Instal SDK/JDK Linux.
- Menghasilkan folder `android/` atau mengubah native project secara manual.
- Development build/native local build.
- Mengubah source fitur aplikasi.
