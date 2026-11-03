function response(data: unknown, status = 200, message = 'ok') {
  return new Response(JSON.stringify({ code: status, message, data }), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

describe('academicService', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  test.each([
    ['getFaculties', '/academic/faculties', 'faculties'],
    ['getStudyPrograms', '/academic/prodi', 'study_programs'],
  ] as const)('loads public %s with contract defaults', async (method, path, key) => {
    const payload = { [key]: [], meta: { page: 1, per_page: 20, total: 0, total_pages: 0 } };
    const fetcher = jest.fn().mockResolvedValue(response(payload));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { academicService } = require('../academic-service') as typeof import('../academic-service');

    await expect(academicService[method]()).resolves.toEqual(payload);

    const [rawUrl, init] = fetcher.mock.calls[0] as [string, RequestInit];
    const url = new URL(rawUrl);
    expect(url.pathname).toContain(path);
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1', per_page: '20' });
    expect((init.headers as Headers).get('Authorization')).toBeNull();
  });

  test('loads picker pages in batches of 10 and never sends faculty_id to prodi', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      response({ study_programs: [], meta: { page: 1, per_page: 10, total: 0, total_pages: 0 } }),
    );
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { academicService } = require('../academic-service') as typeof import('../academic-service');

    await academicService.getStudyPrograms({ search: 'informatika', page: 1, per_page: 10 });

    const url = new URL(fetcher.mock.calls[0][0] as string);
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1', per_page: '10', search: 'informatika' });
    expect(url.searchParams.has('faculty_id')).toBe(false);
  });

  test('preserves academic backend errors', async () => {
    const fetcher = jest.fn().mockResolvedValue(response(null, 400, 'Pagination tidak valid'));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { academicService } = require('../academic-service') as typeof import('../academic-service');

    await expect(academicService.getFaculties({ page: 0 })).rejects.toMatchObject({
      status: 400,
      message: 'Pagination tidak valid',
    });
  });

  test('sends academic search and pagination', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      response({ faculties: [], meta: { page: 2, per_page: 50, total: 0, total_pages: 0 } }),
    );
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { academicService } = require('../academic-service') as typeof import('../academic-service');

    await academicService.getFaculties({ search: 'teknik', page: 2, per_page: 50 });

    const url = new URL(fetcher.mock.calls[0][0] as string);
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: '2', per_page: '50', search: 'teknik' });
  });
});
