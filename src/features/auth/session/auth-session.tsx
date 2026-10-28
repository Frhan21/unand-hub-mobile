import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { authService, type AuthRole, type AuthUser } from '@/services/auth-service';
import { secureTokenStore } from '@/services/token-store';

export type SessionStatus = 'loading' | 'authenticated' | 'unauthenticated';

type AuthSession = {
  status: SessionStatus;
  user: AuthUser | null;
  role: AuthRole;
  login: (identifier: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthSessionContext = createContext<AuthSession | null>(null);

export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SessionStatus>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);

  const restore = useCallback(async () => {
    const tokens = await secureTokenStore.get();
    if (!tokens) {
      setStatus('unauthenticated');
      return;
    }
    try {
      const current = await authService.me();
      setUser(current);
      setStatus('authenticated');
    } catch {
      await secureTokenStore.clear();
      setUser(null);
      setStatus('unauthenticated');
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => void restore(), 0);
    return () => clearTimeout(timer);
  }, [restore]);

  const login = useCallback(async (identifier: string, password: string) => {
    const current = await authService.login(identifier, password);
    setUser(current);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    // Server tetap dicoba, tapi kondisi lokal dibersihkan di `finally` —
    // kegagalan request logout tidak boleh meninggalkan sesi terkunci
    // di status authenticated.
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setStatus('unauthenticated');
    }
  }, []);

  const value = useMemo<AuthSession>(
    () => ({ status, user, role: user?.role ?? 'mitra', login, signOut }),
    [login, signOut, status, user],
  );

  return <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>;
}

export function useAuthSession() {
  const session = useContext(AuthSessionContext);
  if (!session) throw new Error('useAuthSession must be used inside AuthSessionProvider');
  return session;
}

export function useAuthRole() {
  return useAuthSession().role;
}
