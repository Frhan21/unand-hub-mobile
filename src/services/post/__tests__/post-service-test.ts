function response(data: unknown, status = 200, message = 'ok') {
  return new Response(JSON.stringify({ code: status, message, data }), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

describe('postService', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  test('loads public posts with search and pagination', async () => {
    const payload = { posts: [], meta: { page: 2, per_page: 20, total: 0, total_pages: 0 } };
    const fetcher = jest.fn().mockResolvedValue(response(payload));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { postService } = require('../post-service') as typeof import('../post-service');

    await expect(postService.getPost({ search: 'kampus', page: 2 })).resolves.toEqual(payload);

    const [rawUrl, init] = fetcher.mock.calls[0] as [string, RequestInit];
    const url = new URL(rawUrl);
    expect(url.pathname).toContain('/posts');
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: '2', per_page: '20', search: 'kampus' });
    expect((init.headers as Headers).get('Authorization')).toBeNull();
  });

  test('uses contract pagination defaults', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      response({ posts: [], meta: { page: 1, per_page: 20, total: 0, total_pages: 0 } }),
    );
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { postService } = require('../post-service') as typeof import('../post-service');

    await postService.getPost();

    const url = new URL(fetcher.mock.calls[0][0] as string);
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: '1', per_page: '20' });
  });

  test('loads post detail with encoded ID and preserves backend errors', async () => {
    const post = { id: 'post-1', title: 'Berita', cover_url: 'https://example.com/cover.jpg' };
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(response(post))
      .mockResolvedValueOnce(response(null, 404, 'Post tidak ditemukan'));
    globalThis.fetch = fetcher;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { postService } = require('../post-service') as typeof import('../post-service');

    await expect(postService.getPostById('post/1')).resolves.toEqual(post);
    expect(fetcher.mock.calls[0][0]).toContain('/posts/post%2F1');
    await expect(postService.getPostById('missing')).rejects.toMatchObject({
      status: 404,
      message: 'Post tidak ditemukan',
    });
  });
});
