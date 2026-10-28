import {
  canWriteLogbook,
  isProjectReadOnly,
  projectActionsFor,
  type ProjectAction,
  type ProjectStatus,
  effectiveProjectStatus,
  calendarDayFromLabel,
} from '@/features/post-login/model/project-actions';
import type { AuthRole } from '@/services/auth-service';

const ROLES: AuthRole[] = ['mitra', 'dosen'];
const STATUSES: ProjectStatus[] = ['active', 'completion_requested', 'completed', 'cancelled'];

describe('projectActionsFor', () => {
  test('project aktif: Mitra dapat menambah logbook dan mengajukan penyelesaian', () => {
    expect(projectActionsFor('mitra', 'active')).toEqual(['add_logbook', 'request_completion']);
  });

  test('project aktif: Dosen dapat menambah logbook dan menyelesaikan langsung', () => {
    expect(projectActionsFor('dosen', 'active')).toEqual(['add_logbook', 'complete_project']);
  });

  test('completion_requested: Mitra menunggu tanpa aksi completion', () => {
    expect(projectActionsFor('mitra', 'completion_requested')).toEqual([]);
  });

  test('completion_requested: Dosen menindaklanjuti permintaan penyelesaian', () => {
    expect(projectActionsFor('dosen', 'completion_requested')).toEqual(['complete_project']);
  });

  test('completed dan cancelled read-only untuk kedua role', () => {
    for (const role of ROLES) {
      expect(projectActionsFor(role, 'completed')).toEqual([]);
      expect(projectActionsFor(role, 'cancelled')).toEqual([]);
    }
  });
});

describe('canWriteLogbook', () => {
  test('hanya project aktif yang boleh menulis logbook', () => {
    expect(canWriteLogbook('active')).toBe(true);
    expect(canWriteLogbook('completion_requested')).toBe(false);
    expect(canWriteLogbook('completed')).toBe(false);
    expect(canWriteLogbook('cancelled')).toBe(false);
  });
});

describe('isProjectReadOnly', () => {
  test('tanpa aksi apa pun, project read-only untuk role itu', () => {
    expect(isProjectReadOnly('mitra', 'active')).toBe(false);
    expect(isProjectReadOnly('dosen', 'active')).toBe(false);
    expect(isProjectReadOnly('dosen', 'completion_requested')).toBe(false);
    expect(isProjectReadOnly('mitra', 'completion_requested')).toBe(true);
    for (const role of ROLES) {
      for (const status of ['completed', 'cancelled'] as ProjectStatus[]) {
        expect(isProjectReadOnly(role, status)).toBe(true);
      }
    }
  });
});

describe('effectiveProjectStatus', () => {
  test('Mitra active yang mengajukan penyelesaian menjadi completion_requested', () => {
    expect(effectiveProjectStatus('mitra', 'active', true)).toBe('completion_requested');
  });

  test('Dosen active/completion_requested yang menyelesaikan menjadi completed', () => {
    expect(effectiveProjectStatus('dosen', 'active', true)).toBe('completed');
    expect(effectiveProjectStatus('dosen', 'completion_requested', true)).toBe('completed');
  });

  test('tanpa aksi selesai, status awal dipertahankan', () => {
    expect(effectiveProjectStatus('mitra', 'active', false)).toBe('active');
  });
});

describe('calendarDayFromLabel', () => {
  test('mengambil angka hari dari label Indonesia', () => {
    expect(calendarDayFromLabel('Jumat, 13 Okt')).toBe(13);
    expect(calendarDayFromLabel('Rabu, 1 Nov')).toBe(1);
  });

  test('label tanpa angka hari menghasilkan null', () => {
    expect(calendarDayFromLabel('Belum ada tanggal')).toBeNull();
  });
});

describe('invarian matrix', () => {
  test('setiap kombinasi role/status menghasilkan daftar aksi yang valid dan unik', () => {
    const knownActions: ProjectAction[] = ['add_logbook', 'request_completion', 'complete_project'];

    for (const role of ROLES) {
      for (const status of STATUSES) {
        const actions = projectActionsFor(role, status);
        expect([...actions].sort()).toEqual([...new Set(actions)].sort());
        for (const action of actions) {
          expect(knownActions).toContain(action);
        }
      }
    }
  });
});
