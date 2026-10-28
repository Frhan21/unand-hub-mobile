import { useRouter } from 'expo-router';
import { useEffect, type ReactNode } from 'react';

import { useAuthSession } from '@/features/auth/session/auth-session';
import { targetRouteForSession } from '@/features/post-login/model/session-route';

export interface SessionGateProps {
  /** Sesi yang diizinkan melewati gate ini. */
  allow: 'authenticated' | 'unauthenticated';
  children: ReactNode;
}

/**
 * Penjaga route berbasis sesi. Saat sesi masih `loading`, konten sengaja
 * dirender null agar tidak ada flash layar yang salah. Saat sesi tidak
 * sesuai, redirect deterministik ke tujuan `targetRouteForSession`.
 *
 * Catatan: gate ini hanya menyembunyikan affordance UI — authorization
 * tetap ditentukan backend.
 */
export function SessionGate({ allow, children }: SessionGateProps) {
  const { status } = useAuthSession();
  const router = useRouter();

  const target = targetRouteForSession(status);
  const allowed = allow === 'authenticated' ? status === 'authenticated' : status === 'unauthenticated';

  useEffect(() => {
    if (!allowed && target) {
      router.replace(target);
    }
  }, [allowed, target, router]);

  if (!allowed) return null;

  return <>{children}</>;
}
