This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Konteks Unand Hub

Repo ini khusus aplikasi mobile untuk **mitra dan dosen**; dashboard admin adalah aplikasi lain. Alur produk: registrasi OTP → profil → cari dosen/chat → submission → project → logbook → penyelesaian. Kode saat ini masih template Expo; kebutuhan di `docs/` adalah target, bukan fitur yang sudah tersedia.

Sebelum merencanakan atau mengubah fitur, baca [produk](docs/PRODUCT.md), [arsitektur dan status aktual](docs/ARCHITECTURE.md), bagian terkait di [spesifikasi mobile](docs/MOBILE.md), lalu [checklist implementasi](docs/TODO.md). Untuk keputusan API, kontrak yang telah disetujui di repo `unand-hub-api/specs/` adalah sumber utama; catatan vault `unand-hub-fe` dan dokumen lokal ini tidak menggantikan kontrak backend. Verifikasi ketersediaan endpoint dan field sebelum menggunakannya; fitur bertanda **menunggu API** tetap tertunda sampai kontraknya siap.

- Ikuti istilah, status, dan izin dari API. Backend menentukan authorization; UI hanya menampilkan aksi sesuai role dan status. Aplikasi mobile tidak menyediakan layar admin.
- Simpan token di secure storage perangkat dan jauhkan token/data sensitif dari log. Sediakan loading, success, empty, error, serta pencegahan submit ganda untuk alur request.
- Saat requirement berubah, perbarui bagian terkait di `docs/MOBILE.md` dan `docs/TODO.md`. Centang checklist hanya untuk fitur yang sudah bekerja di repo ini; progres dashboard atau kesiapan backend bukan progres aplikasi mobile.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
