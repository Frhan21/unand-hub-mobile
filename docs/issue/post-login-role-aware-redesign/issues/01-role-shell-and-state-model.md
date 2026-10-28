# 01: Bangun role shell dan state/action model

**What to build:** Selaraskan entry session dan route guard pasca-login, lalu buat seam minimum untuk role/status action matrix serta reusable post-login states yang dipakai slice berikutnya.

**Blocked by:** Tidak ada; pertahankan perubahan auth/session/API yang sudah ada dan jangan reset working tree.

**Status:** resolved

- [x] Session `loading`, `authenticated`, dan `unauthenticated` menghasilkan entry/redirect deterministik tanpa flash route yang salah.
- [x] Role UI hanya berasal dari authenticated user `/auth/me`, bukan role selector atau mock session.
- [x] Deep link post-login tidak menampilkan tindakan yang salah untuk role/status; backend tetap sumber authorization.
- [x] Helper/view model minimum memetakan role + project status ke action visibility tanpa duplikasi conditional antar-screen.
- [x] Reusable post-login surfaces mencakup compact Heritage header/role context dan loading/empty/error-retry state tanpa mengubah global primitive yang tidak perlu.
- [x] Unit test action matrix dan route/session decision lulus bersama lint dan typecheck.

## Comments

Selesai (TDD: RED → GREEN). Pure models di `src/features/post-login/model/`: `session-route.ts` (`targetRouteForSession` — loading → null/tunda, authenticated → `/(tabs)`, unauthenticated → `/(auth)/sign-in`) dan `project-actions.ts` (matrix role × status, `canWriteLogbook`, `isProjectReadOnly`). Komponen baru `src/features/post-login/components/`: `session-gate` (render null saat loading, redirect deterministik), `work-header` (band Heritage + badge emas per role), `work-states` (loading/empty/error-retry).

Wiring: splash kini menunggu sesi final sebelum keluar (label "Memeriksa sesi…" saat menunggu; tap saat loading tidak memaksa pindah); `SessionGate` membungkus `(tabs)` (authenticated) dan `(auth)` (unauthenticated). `SessionStatus` kini diekspor dari `auth-session.tsx`.

Catatan: guard role-level per layar (konsumsi `projectActionsFor`) diterapkan di ticket domain berikutnya; matrix sudah teruji sebagai satu-satunya sumber kebenaran. Quality gate: `tsc --noEmit` ✅, `expo lint` ✅ (0 masalah), `npm test` 3 suite / 14 test ✅. Smoke Android menyusul di ticket 02 (layar belum berubah visualnya pada ticket ini).
