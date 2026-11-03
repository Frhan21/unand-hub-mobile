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

export type DirectorySource = 'list' | 'name' | 'expertise';
export type DirectorySourceState = { page: number; hasMore: boolean; error?: boolean };
export type DirectoryState = {
  query: string;
  requestId: number;
  items: LecturerDirectoryItem[];
  sources: Partial<Record<DirectorySource, DirectorySourceState>>;
};
export type DirectoryPage = {
  source: DirectorySource;
  items: LecturerDirectoryItem[];
  page: number;
  totalPages: number;
};

export const initialDirectoryState: DirectoryState = {
  query: '',
  requestId: 0,
  items: [],
  sources: { list: { page: 0, hasMore: true } },
};

export function resetDirectoryState(state: DirectoryState, query: string): DirectoryState {
  const normalized = query.trim();
  return {
    query: normalized,
    requestId: state.requestId + 1,
    items: [],
    sources: normalized
      ? { name: { page: 0, hasMore: true }, expertise: { page: 0, hasMore: true } }
      : { list: { page: 0, hasMore: true } },
  };
}

export function mergeDirectoryPage(
  state: DirectoryState,
  requestId: number,
  pages: DirectoryPage[],
  failed: DirectorySource[] = [],
): DirectoryState {
  if (requestId !== state.requestId) return state;

  const byId = new Map(state.items.map((item) => [item.id, item]));
  const sources = { ...state.sources };
  for (const result of pages) {
    for (const item of result.items) byId.set(item.id, item);
    sources[result.source] = { page: result.page, hasMore: result.page < result.totalPages };
  }
  for (const source of failed) {
    const current = sources[source];
    if (current) sources[source] = { ...current, error: true };
  }
  return { ...state, items: [...byId.values()], sources };
}
