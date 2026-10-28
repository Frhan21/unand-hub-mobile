import { submissionActionsFor } from '@/features/post-login/model/submission-actions';

describe('submissionActionsFor', () => {
  test('Mitra dapat membatalkan fixture miliknya yang masih menunggu keputusan', () => {
    expect(submissionActionsFor('mitra', { decisionPending: true, inUserScope: true })).toEqual(['cancel']);
  });

  test('Dosen dapat menerima atau menolak fixture yang ditujukan kepadanya', () => {
    expect(submissionActionsFor('dosen', { decisionPending: true, inUserScope: true })).toEqual(['accept', 'reject']);
  });

  test('item settled read-only untuk kedua role', () => {
    for (const role of ['mitra', 'dosen'] as const) {
      expect(submissionActionsFor(role, { decisionPending: false, inUserScope: true })).toEqual([]);
    }
  });

  test('item di luar scope pengguna tidak pernah menampilkan aksi', () => {
    for (const role of ['mitra', 'dosen'] as const) {
      expect(submissionActionsFor(role, { decisionPending: true, inUserScope: false })).toEqual([]);
    }
  });
});
