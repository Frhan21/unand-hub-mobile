import type { SessionStatus } from '@/features/auth/session/auth-session';

/** Tujuan navigasi sesuai keadaan sesi. `null` berarti tunda (jangan redirect). */
export type SessionRoute = '/(tabs)' | '/(auth)/sign-in';

/**
 * Satu-satunya aturan keputusan tujuan berdasarkan status sesi.
 * - `loading` → null: splash/layar saat ini menunggu, tanpa redirect.
 * - `authenticated` → shell utama.
 * - `unauthenticated` → alur autentikasi.
 *
 * Pure function agar dapat diuji tanpa router dan dipakai splash maupun gate.
 */
export function targetRouteForSession(status: SessionStatus): SessionRoute | null {
  switch (status) {
    case 'authenticated':
      return '/(tabs)';
    case 'unauthenticated':
      return '/(auth)/sign-in';
    case 'loading':
      return null;
  }
}
