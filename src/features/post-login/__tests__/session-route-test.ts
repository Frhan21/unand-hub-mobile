import { targetRouteForSession } from '@/features/post-login/model/session-route';
import type { SessionStatus } from '@/features/auth/session/auth-session';

describe('targetRouteForSession', () => {
  test('menunda keputusan saat sesi masih loading', () => {
    const status: SessionStatus = 'loading';

    expect(targetRouteForSession(status)).toBeNull();
  });

  test('mengarahkan sesi terautentikasi ke tab utama', () => {
    const status: SessionStatus = 'authenticated';

    expect(targetRouteForSession(status)).toBe('/(tabs)');
  });

  test('mengarahkan sesi tanpa autentikasi ke halaman masuk', () => {
    const status: SessionStatus = 'unauthenticated';

    expect(targetRouteForSession(status)).toBe('/(auth)/sign-in');
  });
});
