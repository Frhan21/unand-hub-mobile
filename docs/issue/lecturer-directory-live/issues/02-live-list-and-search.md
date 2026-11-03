# 02: Integrasikan daftar dan pencarian Dosen live

**What to build:** Ganti fixture direktori dengan list API tervirtualisasi, pencarian nama/kepakaran gabungan, pagination 10 item, stale-request protection, dan state async yang dapat dipulihkan.

**Blocked by:** 01: Verifikasi runtime kontrak direktori

**Status:** resolved

- [x] `FlatList` menampilkan mapper public-safe dari payload Dosen tanpa email/telepon.
- [x] Query kosong memakai satu request list; query berisi memakai request `name` dan `expertise` paralel.
- [x] Hasil paralel digabung dan dideduplikasi berdasarkan ID.
- [x] Pagination dan `hasMore` dilacak per sumber dengan `per_page=10`.
- [x] Perubahan query mereset halaman dan respons stale tidak menimpa hasil baru.
- [x] Chip expertise dihapus dari kartu.
- [x] Initial loading, refresh, empty, initial error/retry, load-more loading, dan load-more error/retry bekerja.
- [x] Pure model dan service seam dilindungi Jest; lint dan typecheck lulus.

## Comments

Direktori kini memakai `FlatList` live, mapper field publik, pencarian dua sumber paralel, pagination per sumber, dedupe ID, stale guard, pull-to-refresh, serta state async yang dapat dipulihkan. Verifikasi: 12 targeted Jest tests, TypeScript, dan Expo lint lulus.
