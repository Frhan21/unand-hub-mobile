import type { AuthRole } from '@/services/auth-service';

/** Aksi keputusan pada UI fixture — backend tetap otoritas sebenarnya. */
export type SubmissionAction = 'accept' | 'reject' | 'cancel';

export interface SubmissionActionContext {
  /** Fixture masih menunggu keputusan; bukan enum status API. */
  decisionPending: boolean;
  /** Item memang berada dalam scope pengguna fixture saat ini. */
  inUserScope: boolean;
}

/**
 * Matrix aksi fixture: item harus berada dalam scope pengguna dan masih
 * menunggu keputusan. Mitra dapat membatalkan miliknya; Dosen memberi
 * keputusan pada item yang ditujukan kepadanya. Tidak mengunci enum API
 * submission yang masih blocked.
 */
export function submissionActionsFor(
  role: AuthRole,
  context: SubmissionActionContext,
): SubmissionAction[] {
  if (!context.inUserScope || !context.decisionPending) return [];
  return role === 'dosen' ? ['accept', 'reject'] : ['cancel'];
}
