import { createApiClient, type TokenPair } from '@/services/api-client';

describe('API client', () => {
  test('uses the configured API base URL', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: 200, message: 'ok', data: { id: 'user-1' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    const client = createApiClient({ baseUrl: 'http://localhost:8080/api/v1', fetcher });

    await client.request('/auth/me');

    expect(fetcher).toHaveBeenCalledWith(
      'http://localhost:8080/api/v1/auth/me',
      expect.objectContaining({ headers: expect.any(Headers) }),
    );
  });

  test('refreshes once and replays an unauthorized request', async () => {
    const initialTokens: TokenPair = {
      accessToken: 'expired-access',
      refreshToken: 'refresh-1',
    };
    const refreshedTokens: TokenPair = {
      accessToken: 'fresh-access',
      refreshToken: 'refresh-2',
    };
    const tokenStore = {
      get: jest.fn().mockResolvedValue(initialTokens),
      set: jest.fn().mockResolvedValue(undefined),
      clear: jest.fn().mockResolvedValue(undefined),
    };
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ code: 401, message: 'unauthorized', data: null }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            code: 200,
            message: 'refreshed',
            data: {
              access_token: refreshedTokens.accessToken,
              refresh_token: refreshedTokens.refreshToken,
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ code: 200, message: 'ok', data: { id: 'user-1' } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      );
    const client = createApiClient({
      baseUrl: 'http://localhost:8080/api/v1',
      fetcher,
      tokenStore,
    });

    await expect(client.request('/auth/me', { authenticated: true })).resolves.toEqual({ id: 'user-1' });
    expect(tokenStore.set).toHaveBeenCalledWith(refreshedTokens);
    expect(fetcher).toHaveBeenCalledTimes(3);
    const replayHeaders = fetcher.mock.calls[2][1].headers as Headers;
    expect(replayHeaders.get('Authorization')).toBe('Bearer fresh-access');
  });

  test('clears the session when refresh fails', async () => {
    const tokenStore = {
      get: jest.fn().mockResolvedValue({ accessToken: 'expired', refreshToken: 'invalid' }),
      set: jest.fn().mockResolvedValue(undefined),
      clear: jest.fn().mockResolvedValue(undefined),
    };
    const fetcher = jest.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: 401, message: 'unauthorized', data: null }), {
        status: 401,
        headers: { 'content-type': 'application/json' },
      }),
    );
    const client = createApiClient({ baseUrl: 'http://localhost:8080/api/v1', fetcher, tokenStore });

    await expect(client.request('/auth/me', { authenticated: true })).rejects.toMatchObject({ status: 401 });
    expect(tokenStore.clear).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
});
