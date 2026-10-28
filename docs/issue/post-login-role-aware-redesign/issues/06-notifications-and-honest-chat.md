# 06: Redesign Notifikasi dan Chat mock yang jujur

**What to build:** Hadirkan inbox notifikasi yang siap contract dan bersihkan Chat agar berguna sebagai fixture visual tanpa mengklaim capability backend Draft.

**Blocked by:** 01: Bangun role shell dan state/action model; 02: Redesign empat tab dan Beranda role-aware

**Status:** resolved

- [x] Notifikasi memiliki unread/read, read-all, pagination, loading, empty, error/retry, dan success presentation; unread inbox terpisah dari unread chat.
- [x] Target hanya mempertimbangkan `submission`, `project`, atau `conversation`; target null/unsupported/unavailable menampilkan message tanpa navigasi.
- [x] Filter server palsu dihapus; filter lokal yang dipertahankan benar-benar bekerja terhadap fixture dan diberi konteks client-side.
- [x] Search conversation bekerja terhadap fixture mock.
- [x] Chat tidak menawarkan call, presence, group semantics, attachment, typing, delivery/read receipt, atau WebSocket sebagai fitur live.
- [x] Composer/action mock diberi penjelasan atau state non-live; tidak ada control inert yang tampak aktif.
- [ ] Unit test notification fallback dan chat capability availability, lint, serta typecheck lulus; smoke Android menunggu perangkat/emulator (dilacak di ticket 07).

## Comments

Selesai. Model baru (TDD, 14 test): `notifications.ts` — `notificationTargetHref` hanya memetakan `submission`/`project`/`conversation` ke route typed (target null/unsupported → `null`, tanpa navigasi), `filterNotifications` (Semua/Belum dibaca/Pengajuan/Project/Pesan — filter lokal yang benar-benar menyaring), `unreadCount` (inbox terpisah dari badge chat), `paginateNotifications`; `chat.ts` — `CHAT_CAPABILITIES` (liveDelivery/calls/presence/attachments/typingIndicator/readReceipts/groupConversations semua `false` sampai CHAT-01 Approved, teruji) dan `filterConversations` (nama+preview, trim).

Inbox notifikasi: header Heritage + chip "Tandai semua dibaca" (nonaktif bila 0 unread, toast sukses); read state lokal per item (unread dot + border primary); kartu ditekan → target valid menandai dibaca dan navigasi, target null menampilkan pesan inline "Tautan belum tersedia" tanpa navigasi; pagination "Muat lebih banyak" dengan spinner dan hitungan sisa; RefreshControl (pull-to-refresh) dengan try/catch → WorkError + Coba Lagi; empty state per filter; MockTag "Contoh data · belum tersinkron"; konten fixture diperluas jadi 9 item dengan target nyata (irigasi, umkm-pendampingan, surya, rina).

Chat list: search bekerja via `filterConversations` (state terikat), grup "Tim Pengmas 2024" dihapus (grup menunggu CHAT-01), ID percakapan diselaraskan ke dosen fixture, MockTag di band, footer jujur "kirim dan terima pesan live menyusul".

Chat detail: "Online" (presence) dan tombol panggilan **dihapus**; bubble lampiran PDF dan centang ✓✓ (delivery/read receipt) **dihapus** — pesan fixture teks saja; header "Percakapan contoh"; fallback percakapan tak dikenal → WorkEmpty; composer non-live: input + tombol kirim dirender nonaktif dengan opacity + banner "Chat live belum aktif — pesan belum dapat dikirim", tombol lampiran tidak ditawarkan sama sekali.

Catatan: smoke Android dijadwalkan ticket 07. Quality gate: `tsc --noEmit` ✅, `expo lint` ✅, `npm test` 10 suite / 55 test ✅.
