/**
 * Pure logic direktori Dosen. Filter yang dihitung dari data (fakultas +
 * kepakaran) siap memetakan ke `faculty_id` / `study_program_id` UUID saat
 * kontrak runtime terverifikasi — UI tidak perlu mengubah polanya.
 */

export interface LecturerDirectoryItem {
  id: string;
  name: string;
  faculty: string;
  program: string;
  bio: string;
  expertise: string[];
  image?: string | null;
}

export const DIRECTORY_ALL = 'Semua Bidang';

/** Gabungkan kueri bebas dan filter bidang menjadi satu penyaringan. */
export function filterLecturers(
  items: LecturerDirectoryItem[],
  query: string,
  filter: string,
): LecturerDirectoryItem[] {
  const normalized = query.trim().toLowerCase();

  return items.filter((item) => {
    if (filter !== DIRECTORY_ALL) {
      const inScope =
        item.faculty.toLowerCase().includes(filter.toLowerCase()) ||
        item.expertise.some((skill) => skill.toLowerCase().includes(filter.toLowerCase()));
      if (!inScope) return false;
    }

    if (!normalized) return true;
    const haystack = `${item.name} ${item.program} ${item.expertise.join(' ')}`.toLowerCase();
    return haystack.includes(normalized);
  });
}

/** Opsi filter dihitung dari data — semua bidang dulu, lalu nilai unik. */
export function directoryFilters(items: LecturerDirectoryItem[]): string[] {
  const values = new Set<string>();

  for (const item of items) {
    values.add(item.faculty);
    for (const skill of item.expertise) {
      values.add(skill);
    }
  }

  return [DIRECTORY_ALL, ...values];
}
