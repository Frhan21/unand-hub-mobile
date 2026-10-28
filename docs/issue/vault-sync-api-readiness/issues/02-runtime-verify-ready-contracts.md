# 02: Verifikasi runtime kontrak ready-for-mobile

**What to build:** Verifikasi payload nyata untuk seluruh domain ready-for-mobile terhadap register dan Approved specs, lalu catat hasil sanitized agar kontrak dapat berubah menjadi verified tanpa mengekspos token atau data privat.

**Blocked by:** 01: Sinkronkan readiness docs dan ticket

**Status:** blocked

- [ ] USER-01 dan ACADEMIC-01 diverifikasi, termasuk UUID filter, wrapper, nullable fields, dan invalid UUID.
- [ ] PROFILE-01/02 diverifikasi, termasuk completeness, partial update, attachment metadata, dan absence legacy photo.
- [ ] SUBMISSION-02 dan ATTACHMENT-01 diverifikasi, termasuk accept Project dan metadata aman.
- [ ] PROJECT-01, LOGBOOK-01/02 diverifikasi, termasuk actions, pagination, serialization date/time, dan image-only upload.
- [ ] NOTIFICATION-01 diverifikasi, termasuk nullable target, count, read action, dan fallback.
- [ ] Register vault diperbarui dari ready-for-mobile menjadi verified hanya untuk kontrak yang lulus.
