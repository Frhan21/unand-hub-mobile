# 05: Redesign Profil, edit profil, dan Settings

**What to build:** Bedakan profil kerja Mitra dan Dosen, selaraskan completeness/edit dengan kontrak canonical, dan rapikan Settings agar tidak memiliki row inert yang menyesatkan.

**Blocked by:** 01: Bangun role shell dan state/action model; 02: Redesign empat tab dan Beranda role-aware

**Status:** resolved

- [x] Profil Mitra memakai canonical `missing_fields`: `name`, `phone_number`, `agency_name`, `position`, `address`, bukan persentase/kriteria hardcoded.
- [x] Profil Dosen menampilkan informasi akademik public-safe, expertise, entry review queue, dan project bimbingan tanpa data privat.
- [x] Edit Mitra menandai `phone_number` read-only dan form menyediakan loading/error/success serta duplicate-save guard.
- [x] Attachment profil hanya memakai metadata publik untuk `photo`, `sk`, dan `siup`; raw `file_path` tidak masuk UI/log.
- [x] Settings membedakan preference mock dari session/security nyata; row inert dihapus atau diberi status/penjelasan.
- [x] Logout tetap memakai session service, aman saat request server gagal, dan kembali ke sign-in.
- [ ] Unit test role/action visibility dan phone read-only, lint, serta typecheck lulus; smoke Android menunggu perangkat/emulator (dilacak di ticket 07).

## Comments

Selesai. Model baru `src/features/post-login/model/profile.ts` (TDD, 11 test): `missingProfileFields` mengikuti daftar kanonik per role (Mitra: `name`/`phone_number`/`agency_name`/`position`/`address`; Dosen: `name`/`faculty`/`study_program`/`expertise` — tanpa NIP/email/telepon), `profileFieldSpecs` menandai `phone_number` read-only dengan alasan identitas OTP dan akademik Dosen read-only (ditetapkan LPPM), `profileQuickLinks` mengunci entri aktivitas ke route nyata, `profileFieldLabel` untuk chip.

Profil tab: seluruh identitas dari sesi (`user.name`, email, telepon; avatar inisial — tidak ada lagi nama/avatar hardcode); kartu kelengkapan Mitra menampilkan **chip field yang belum terisi** (bukan persentase 85% hardcode) dan kartu akademik Dosen jujur "menyusul dari server"; semua menu menunjuk route nyata (edit, submission, project, settings); keluar dengan busy state.

Edit profil: field dibentuk dari `profileFieldSpecs` — telepon dan akademik Dosen read-only dengan `AuthField editable={false}` + hint alasan; save menyediakan loading (busy + ActivityIndicator), success banner, error state (try/catch siap API), duplicate-save guard (`settled` ref + `dirty` + validasi nama), dan banner jujur "belum terkirim ke server". Kartu attachment Mitra menjelaskan hanya metadata publik photo/SK/SIUP yang akan ditampilkan — raw `file_path` tidak pernah masuk UI/log.

Settings: preferensi switch tetap berlabel eksplisit "contoh — belum tersimpan ke server"; section **Keamanan** (kata sandi, sesi perangkat) dan **Dukungan** (pusat bantuan) sebagai row nonaktif dengan chip status ("Menunggu API akun" dll) **tanpa chevron menyesatkan**; "Tentang aplikasi" kini data nyata (versi dari `expo-constants`); logout `await signOut()` + busy state, kembali ke sign-in.

Perbaikan session: `AuthSessionProvider.signOut` kini membersihkan state di `finally` — kegagalan request logout tidak lagi meninggalkan status `authenticated` terkunci (token store dibersihkan oleh service).

Perbaikan warisan ticket 03 yang ikut dibereskan: `Section` di detail dosen kini membungkus title string dengan `AppText` (sebelumnya string mentah di View — crash di Android); `h-13` (utility tidak ada) → `h-12`; `WorkHeader` mendapat prop `insetTop` sehingga pemakaian di bawah AppBar (`submission/[id]`, `project/[id]`) tidak dobel safe-area, dan `dosen/[id]` memakai `edges={['bottom']}` karena WorkHeader jadi elemen teratas.

Catatan: smoke Android tetap dijadwalkan ticket 07. `useMockSession` telah dihapus seluruhnya; registrasi OTP tidak lagi melakukan pseudo-login dan menampilkan status non-live sampai endpoint registrasi terhubung. Angka test historis saat ticket dikerjakan: 8 suite / 44 test; quality gate final dilaporkan di ticket 07.
