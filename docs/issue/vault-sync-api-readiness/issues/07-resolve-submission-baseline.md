# 07: Selesaikan baseline submission list/detail

**What to build:** Backend dan frontend menyepakati serta memverifikasi SUBMISSION-01 agar status, timestamp, list/detail, dan scope filter/pagination aman dipakai mobile.

**Blocked by:** 01: Sinkronkan readiness docs dan ticket

**Status:** blocked-external

- [ ] Mapper backend mengisi timestamps yang valid dan runtime tidak menghasilkan zero time.
- [ ] Status creation direkonsiliasi menjadi satu nilai kontrak antara `submitted` dan contoh `pending`.
- [ ] List wrapper dan keputusan tanpa/dengan filter-pagination disetujui eksplisit.
- [ ] Detail fields, participant/project reference, dan nullable fields diverifikasi.
- [ ] SUBMISSION-01 ditandai verified di register vault.
