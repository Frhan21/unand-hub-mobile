const tokens = { accessToken: 'access-token', refreshToken: 'refresh-token' };

jest.mock('@/services/token-store', () => ({
  secureTokenStore: {
    get: jest.fn().mockResolvedValue(tokens),
    set: jest.fn(),
    clear: jest.fn(),
  },
}));

function response(data: unknown, status = 200, message = 'ok') {
  return new Response(JSON.stringify({ code: status, message, data }), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

describe('userService', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  test('loads a paginated lecturer list with filters and authentication', async () => {
    const payload = {
      users: [{ id: 'dosen-1', name: 'Dr. Andalas' }],
      meta: { page: 2, per_page: 20, total: 1, total_pages: 1 },
    };
    const fetcher = jest.fn().mockResolvedValue(response(payload));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { userService } = require('../users-service') as typeof import('../users-service');

    await expect(
      userService.getDosen({
        name: 'Andalas',
        expertise: 'AI',
        faculty_id: 'faculty-1',
        study_program_id: 'program-1',
        page: 2,
        per_page: 20,
      }),
    ).resolves.toEqual(payload);

    const [url, init] = fetcher.mock.calls[0] as [string, RequestInit];
    const parsedUrl = new URL(url);
    expect(url.match(/\?/g)).toHaveLength(1);
    expect(Object.fromEntries(parsedUrl.searchParams)).toEqual({
      role: 'dosen',
      page: '2',
      per_page: '20',
      name: 'Andalas',
      expertise: 'AI',
      faculty_id: 'faculty-1',
      study_program_id: 'program-1',
    });
    expect((init.headers as Headers).get('Authorization')).toBe('Bearer access-token');
  });

  test('uses contract defaults for lecturer list', async () => {
    const payload = {
      users: [],
      meta: { page: 1, per_page: 20, total: 0, total_pages: 0 },
    };
    const fetcher = jest.fn().mockResolvedValue(response(payload));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { userService } = require('../users-service') as typeof import('../users-service');

    await userService.getDosen();

    const url = new URL(fetcher.mock.calls[0][0] as string);
    expect(Object.fromEntries(url.searchParams)).toEqual({ role: 'dosen', page: '1', per_page: '20' });
  });

  test('loads lecturer detail and preserves backend error messages', async () => {
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(response({ id: 'dosen-1', name: 'Dr. Andalas' }))
      .mockResolvedValueOnce(response(null, 404, 'Dosen tidak ditemukan'));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { userService } = require('../users-service') as typeof import('../users-service');

    await expect(userService.getDosenById('dosen/1')).resolves.toMatchObject({ id: 'dosen-1' });
    const [detailUrl, detailInit] = fetcher.mock.calls[0] as [string, RequestInit];
    expect(detailUrl).toContain('/users/dosen%2F1');
    expect((detailInit.headers as Headers).get('Authorization')).toBe('Bearer access-token');

    await expect(userService.getDosenById('missing')).rejects.toMatchObject({
      status: 404,
      message: 'Dosen tidak ditemukan',
    });
  });
});
