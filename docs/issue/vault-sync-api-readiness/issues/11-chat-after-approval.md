# 11: Implementasikan chat setelah kontrak Approved

**What to build:** Setelah chat Approved, hadirkan REST conversation/message lebih dahulu, lalu attachment/read/typing dan WebSocket enhancement dengan fallback REST.

**Blocked by:** 04: Implementasikan auth dan session foundation; backend chat spec Approved dan CHAT-01 verified

**Status:** blocked-external

- [ ] REST history/send/retry bekerja tanpa WebSocket.
- [ ] Client message ID dipertahankan saat retry sesuai idempotency contract.
- [ ] Attachment/read/typing mengikuti kontrak final.
- [ ] Reconnect/catch-up dan event payload mengikuti spec Approved.
- [ ] React Native WebSocket auth diverifikasi pada Expo SDK yang digunakan.
- [ ] Test idempotency/reconnect/pagination lulus bersama lint, typecheck, dan smoke Android.
