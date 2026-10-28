# Arsitektur dan integrasi mobile

Status aktual diperiksa terhadap repo, Approved backend specs, dan register `frontend-mobile/DTO-BLOCKERS.md`. Bagian **Rencana** belum otomatis berarti sudah diterapkan.

## Kondisi saat ini

- Expo SDK 57, React Native, TypeScript, Expo Router (`src/app/`), dan NativeWind v4.
- Fondasi desain Deep Heritage, font Manrope/Inter, ikon, dan primitives UI sudah tersedia.
- Routing mencakup auth, empat tab, direktori/detail dosen, submission, project, logbook, chat, notifikasi, dan profil. Root `Stack.Protected` menutup seluruh route domain untuk sesi unauthenticated; group auth/tabs tetap memiliki `SessionGate` untuk mencegah flash route saat restore.
- Model pure post-login berada di `src/features/post-login/model/` (session route, role/status actions, home, profile, directory, logbook form, notifications, chat) dan diuji dengan Jest.
- Permukaan reusable post-login berada di `src/features/post-login/components/` (`WorkHeader`, `WorkStates`, `PriorityCard`, `MockTag`, `SessionGate`).
- Banyak domain masih UI fixture dan diberi label non-live; jangan menyamakan slicing dengan integrasi API. Submission tidak menampilkan timestamp/enum API yang masih blocked, dan Chat tidak menawarkan capability live.
- Dashboard admin berada di luar repo mobile.

## Rencana integrasi

- Satu aplikasi untuk mitra dan dosen; role final berasal dari `GET /auth/me`.
- Base path API `/api/v1`; base URL development/production masih harus ditetapkan pada ticket auth.
- Simpan access/refresh token di secure storage. Access token 12 jam; refresh token tiga hari, sekali pakai, dan dirotasi.
- Saat 401, refresh single-flight satu kali lalu replay satu kali; gagal refresh membersihkan session.
- Semua respons memakai `{code,message,data}`. Mobile tidak boleh branch pada `message` karena belum ada stable application error code.
- Paginasi users, academic, projects, logbooks, dan notifications memakai `data.meta`. Submission list saat ini hanya `data.submissions` dan `data.total`, tetapi baseline list/detail masih blocked.
- Attachment mobile hanya memakai metadata publik (`url`, `original_name`, MIME, size, timestamps, dan document type bila relevan); raw `file_path` dilarang.
- Submission timestamps tidak dipercaya sampai mapper backend diperbaiki dan runtime diverifikasi.
- Chat tetap mock sampai backend spec Approved.
- Setiap request memiliki loading/success/empty/error dan duplicate-submit guard.

## Status domain

| Domain | Readiness |
| --- | --- |
| Auth/session | `in-progress`: base URL, secure token store, refresh/replay, `/auth/me`, login, dan logout tersedia; OTP/register/reset serta smoke Android belum selesai. |
| Pencarian dosen/master akademik | `ready-for-mobile`: runtime verification pending; gunakan UUID `faculty_id`/`study_program_id`. |
| Profil dasar | `ready-for-mobile`: completeness canonical; runtime verification pending. |
| Attachment profil | `ready-for-mobile`: photo/sk/siup dan metadata aman; runtime verification pending. |
| Submission list/detail | `blocked`: timestamp, status creation, dan list/detail scope belum final. |
| Submission actions/attachment | `ready-for-mobile`: runtime verification pending. |
| Project/logbook | `ready-for-mobile`: runtime verification pending; logbook image-only. |
| Notifikasi | `ready-for-mobile`: runtime verification pending; target fallback sudah ditetapkan. |
| Chat REST/WebSocket | `not-ready`: backend spec masih Draft. |

`ready-for-mobile` berarti kontrak siap diverifikasi, bukan fitur sudah terintegrasi. Status berubah menjadi `verified` hanya setelah runtime contract smoke check frontend dicatat di vault.
