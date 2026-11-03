import {
  initialDirectoryState,
  mergeDirectoryPage,
  resetDirectoryState,
  type LecturerDirectoryItem,
} from '@/features/post-login/model/dosen-directory';

const items: LecturerDirectoryItem[] = [
  { id: 'surya', name: 'Prof. Dr. Surya Darma', faculty: 'FTI', program: 'SI', bio: '', expertise: [], image: null },
  { id: 'rina', name: 'Dr. Rina Fitriana', faculty: 'FTI', program: 'TK', bio: '', expertise: [], image: null },
];

describe('live directory pagination model', () => {
  test('merges successful sources and leaves a failed source retryable at its exact page', () => {
    const state = resetDirectoryState(initialDirectoryState, 'iot');
    const next = mergeDirectoryPage(state, state.requestId, [
      { source: 'name', items, page: 1, totalPages: 1 },
    ], ['expertise']);

    expect(next.items).toEqual(items);
    expect(next.sources).toEqual({
      name: { page: 1, hasMore: false },
      expertise: { page: 0, hasMore: true, error: true },
    });
  });

  test('successful retry clears source error and advances only that source', () => {
    const state = resetDirectoryState(initialDirectoryState, 'iot');
    const failed = mergeDirectoryPage(state, state.requestId, [], ['expertise']);
    const retried = mergeDirectoryPage(failed, state.requestId, [
      { source: 'expertise', items: items.slice(1), page: 1, totalPages: 2 },
    ]);

    expect(retried.sources.expertise).toEqual({ page: 1, hasMore: true });
  });

  test('ignores stale responses and empty query enables only list', () => {
    const old = resetDirectoryState(initialDirectoryState, 'lama');
    const current = resetDirectoryState(old, 'baru');
    expect(mergeDirectoryPage(current, old.requestId, [{ source: 'name', items, page: 1, totalPages: 1 }])).toBe(current);
    expect(resetDirectoryState(current, '  ').sources).toEqual({ list: { page: 0, hasMore: true } });
  });
});
