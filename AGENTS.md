This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Konteks Unand Hub

Repo ini khusus aplikasi mobile untuk **mitra dan dosen**; dashboard admin adalah aplikasi lain. Alur produk: registrasi OTP → profil → cari dosen/chat → submission → project → logbook → penyelesaian. Kode saat ini masih template Expo; kebutuhan di `docs/` adalah target, bukan fitur yang sudah tersedia.

Sebelum merencanakan atau mengubah fitur, baca [produk](docs/PRODUCT.md), [arsitektur dan status aktual](docs/ARCHITECTURE.md), bagian terkait di [spesifikasi mobile](docs/MOBILE.md), lalu [checklist implementasi](docs/TODO.md). Untuk keputusan API, kontrak yang telah disetujui di repo `unand-hub-api/specs/` adalah sumber utama; catatan vault `unand-hub-fe` dan dokumen lokal ini tidak menggantikan kontrak backend. Verifikasi ketersediaan endpoint dan field sebelum menggunakannya; fitur bertanda **menunggu API** tetap tertunda sampai kontraknya siap.

- Ikuti istilah, status, dan izin dari API. Backend menentukan authorization; UI hanya menampilkan aksi sesuai role dan status. Aplikasi mobile tidak menyediakan layar admin.
- Simpan token di secure storage perangkat dan jauhkan token/data sensitif dari log. Sediakan loading, success, empty, error, serta pencegahan submit ganda untuk alur request.
- Saat requirement berubah, perbarui bagian terkait di `docs/MOBILE.md` dan `docs/TODO.md`. Centang checklist hanya untuk fitur yang sudah bekerja di repo ini; progres dashboard atau kesiapan backend bukan progres aplikasi mobile.

## Workflow Agentic (WAJIB)

> Setiap task agentic — tanpa kecuali — wajib lewat 3 fase berurutan di bawah. **Jangan mulai menulis kode sebelum Fase 1 dan Fase 2 selesai.**

### Fase 1 — Planning (`grill`)

Selalu mulai dengan salah satu skill interview:

- `/grill-me` — interview relaks untuk sharpening rencana
- `/grill-with-docs` — sama, tapi sekalian bikin ADR + glossary (`domain-modeling`) sepanjang jalan
- `/grilling` — interview penuh dengan design tree multi-round

Aturan fase ini:

- Tentukan **feature-slug** (kebab-case) untuk task ini — ini nanti jadi nama folder di `docs/issue/`
- Fact finding itu tugas agent (baca codebase, cek env, cari dependensi), **jangan** ditanyakan ke user
- Fase 1 selesai hanya kalau frontier design tree sudah habis dan user mengonfirmasi shared understanding
- Output Fase 1: daftar keputusan yang sudah settled

### Fase 2 — Spec & Tickets (`to-spec` → `to-tickets`)

Setelah Fase 1 selesai, jalankan berurutan:

1. **`/to-spec`** — synthesize spec dari hasil interview (tanpa interview ulang). Tentukan seam testing dulu dan konfirmasi ke user. Spec ditulis ke `docs/issue/<feature-slug>/spec.md`
2. **`/to-tickets`** — pecah spec menjadi tracer-bullet tickets. Quiz granularity + blocking edges ke user, lalu tulis **satu file per ticket** ke `docs/issue/<feature-slug>/issues/<NN>-<slug>.md` (mulai `01`, urut dependency — blocker duluan)

Ticket harus **tracer-bullet vertikal**: potongan tipis tapi lengkap lintas layer (schema → API → UI → test), bukan horizontal per-layer. Format file ticket mengikuti template di `docs/agents/issue-tracker.md`: `What to build`, `Blocked by`, `Status: ready-for-agent`, checklist acceptance criteria.

### Fase 3 — Implementasi (`implement`)

Langsung implementasikan dari ticket + spec:

1. Ambil **frontier ticket** (semua blocker-nya sudah `resolved`) dari `docs/issue/<feature-slug>/issues/`
2. Kerjakan via `/implement` — panggil `/tdd` di seam yang sudah disepakati, jalankan typecheck sering, test suite penuh sekali di akhir. Repo ini belum punya test framework, jadi saat Fase 2 menentukan seam, konfirmasi ke user dulu apakah perlu setup test runner atau verifikasi lewat lint + build + smoke test
3. Setelah selesai, panggil `/code-review` untuk review hasil kerja, lalu perbaiki semua temuan
4. Update file ticket: `Status: resolved` + catat hasil di `## Comments` (atau `## Answer`)
5. Selesai — **jangan commit otomatis**. Tampilkan `git status` + `git diff --stat` plus ringkasan singkat hasil kerja, lalu tunggu user commit sendiri (lihat `## Git & GitHub (WAJIB)`)

Untuk banyak ticket yang bisa jalan paralel, `/implement-spec` (variant multi-agent + worktree per ticket) boleh dipakai; hasilnya tetap masuk ke branch yang sama.

### Struktur folder issue

```
docs/issue/
├── 01-<slug>.md     # ticket — blocker duluan
├── 02-<slug>.md
└── 03-<slug>.md
```

## Git & GitHub (WAJIB)

> Agent **tidak boleh** melakukan aksi tulis ke GitHub secara otomatis. Aturan ini berlaku di semua fase workflow dan untuk semua task, tanpa kecuali.

### Dilarang (tanpa persetujuan eksplisit user di percakapan itu)

- **`git commit`** — termasuk `git commit -a`, `git commit --amend`. Setelah pekerjaan selesai, agent hanya menampilkan `git status` + `git diff --stat` dan menunggu user commit sendiri
- **`git push`** — ke branch mana pun, ke remote mana pun
- **`git push --force` / `--force-with-lease`** — tanpa kecuali
- **`git reset --hard`, `git rebase`, `git cherry-pick`, `git revert`** pada branch yang sudah pernah di-push, atau pada branch `production`
- **`gh issue create` / `gh issue comment` / `gh issue close` / `gh pr create` / `gh pr merge` / `gh pr review` / `gh label create`** — lewat `gh` CLI maupun GitHub MCP
- **Push workflow CI/CD**, trigger deploy, atau menyalakan GitHub Action

### Boleh (read-only, untuk mencari fakta)

- `git status`, `git diff`, `git log`, `git show`, `git remote -v`, `git branch`, `git blame`
- `gh issue view`, `gh pr view`, `gh repo view`, `gh api` (method GET), `gh search`
- Fetch URL publik (webfetch, firecrawl)

### Kalau sebuah langkah butuh commit/push

Agent **berhenti** dan meminta persetujuan eksplisit lebih dulu. Sebutkan command persisnya, branch tujuan, dan apa yang bakal masuk. Contoh: "Saya siap commit `feat: tambah filter kategori` ke branch `feature/filter-kategori` (3 file berubah). Lanjut?"

Jangan pernah menganggap "melanjutkan workflow" atau "finalisasi" sebagai izin commit.

Aturan ini **mengoverride** langkah bawaan skill yang menyebut commit/push — termasuk langkah "Commit your work to the current branch" di skill `/implement` dan `/implement-spec`. Kalau sebuah skill memerintahkan commit/push, agent berhenti dan minta izin, bukan langsung menjalankan.

## Struktur Folder Acuan 
Untuk struktur folder yang jadi acuan dalam menyusun aplikasi dan juga fitur-fitur yang dikembangkan ada sebagai berikut 
```
my-app/
├── app/                     # 📂 Expo Router file-based navigation
│   ├── (auth)/              # Group: Login, Signup, Forgot Password
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/              # Group: Bottom tab layout 
│   │   ├── _layout.tsx
│   │   ├── index.tsx        # Home Screen (localhost/)
│   │   └── profile.tsx      # Profile Screen (localhost/profile)
│   ├── _layout.tsx          # Root layout (Providers, Theme, Splash)
│   └── +not-found.tsx       # 404 Fallback page
├── assets/                  # 📂 Static assets
│   ├── images/              # App images, logos, icons
│   └── fonts/               # Custom TTF/OTF fonts
├── src/                     # 📂 Application Source (Keeps 'app/' clean)
│   ├── components/          # Reusable shared UI items (Button, Input, Card)
│   ├── context/             # Global React Context providers (Auth, Theme)
│   ├── features/            # Feature-scoped logic (scalable pattern)
│   │   └── cart/            # Example modular domain
│   │       ├── components/  # Components used ONLY by this feature
│   │       ├── hooks/       # Hooks used ONLY by this feature
│   │       └── cartSlice.ts # State specific to this feature
│   ├── hooks/               # Global custom React hooks (useAuth, useDebounce)
│   ├── services/            # API clients, network layer (Axios config)
│   │   └── api.ts
│   ├── types/               # TypeScript type definitions and interfaces
│   └── utils/               # Helper functions (formatters, validators)
├── .gitignore               # Ignored version-controlled files
├── app.json                 # Expo configuration file (app name, splash screen)
├── package.json             # App dependencies & run scripts
└── tsconfig.json            # TypeScript configuration file

```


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
