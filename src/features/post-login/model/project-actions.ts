import type { AuthRole } from '@/services/auth-service';

/** Status project dari kontrak backend (subset yang dipakai UI). */
export type ProjectStatus = 'active' | 'completion_requested' | 'completed' | 'cancelled';

/** Aksi yang dapat dirender pada UI project, sesuai role dan status. */
export type ProjectAction = 'add_logbook' | 'request_completion' | 'complete_project';

/**
 * Action matrix role × status — satu-satunya sumber kebenaran visibility CTA
 * project di list maupun detail. Backend tetap sumber authorization; matrix
 * ini hanya mencegah affordance yang salah muncul di UI.
 *
 * - `active`: Mitra menambah logbook + mengajukan penyelesaian;
 *   Dosen menambah logbook + menyelesaikan langsung.
 * - `completion_requested`: Mitra menunggu (read-only);
 *   Dosen menindaklanjuti permintaan penyelesaian.
 * - `completed`/`cancelled`: read-only untuk semua.
 */
const PROJECT_ACTION_MATRIX: Record<AuthRole, Record<ProjectStatus, ProjectAction[]>> = {
  mitra: {
    active: ['add_logbook', 'request_completion'],
    completion_requested: [],
    completed: [],
    cancelled: [],
  },
  dosen: {
    active: ['add_logbook', 'complete_project'],
    completion_requested: ['complete_project'],
    completed: [],
    cancelled: [],
  },
};

/** Daftar aksi yang boleh tampil untuk kombinasi role dan status project. */
export function projectActionsFor(role: AuthRole, status: ProjectStatus): ProjectAction[] {
  return PROJECT_ACTION_MATRIX[role][status];
}

/** Logbook hanya dapat dibuat saat project aktif, untuk role mana pun. */
export function canWriteLogbook(status: ProjectStatus): boolean {
  return status === 'active';
}

/** Project read-only bila tidak ada satu pun aksi untuk role tersebut. */
export function isProjectReadOnly(role: AuthRole, status: ProjectStatus): boolean {
  return projectActionsFor(role, status).length === 0;
}

/**
 * Status efektif setelah simulasi aksi completion lokal. Mitra hanya
 * mengajukan (`completion_requested`); Dosen menyelesaikan (`completed`).
 */
export function effectiveProjectStatus(
  role: AuthRole,
  initialStatus: ProjectStatus,
  completionDone: boolean,
): ProjectStatus {
  if (!completionDone) return initialStatus;
  return role === 'dosen' ? 'completed' : 'completion_requested';
}

/** Ambil angka hari dari label fixture seperti "Jumat, 13 Okt". */
export function calendarDayFromLabel(label: string): number | null {
  const match = label.match(/(?:^|,\s*)(\d{1,2})(?:\s|$)/);
  if (!match) return null;
  const day = Number(match[1]);
  return day >= 1 && day <= 31 ? day : null;
}
