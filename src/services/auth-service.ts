import { API_BASE_URL } from '@/services/api-config';
import { createApiClient, type TokenPair } from '@/services/api-client';
import { secureTokenStore } from '@/services/token-store';

export type AuthRole = 'mitra' | 'dosen';

export type AuthUser = {
  id: string;
  name: string;
  email?: string | null;
  phone_number?: string | null;
  role: AuthRole;
};

type TokenResponse = {
  access_token: string;
  refresh_token: string;
  access_expires_at: string;
  refresh_expires_at: string;
  token_type: string;
  user: AuthUser;
};

const client = createApiClient({ baseUrl: API_BASE_URL, tokenStore: secureTokenStore });

function toTokenPair(response: TokenResponse): TokenPair {
  return { accessToken: response.access_token, refreshToken: response.refresh_token };
}

export const authService = {
  async login(identifier: string, password: string) {
    const response = await client.request<TokenResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password }),
    });
    await secureTokenStore.set(toTokenPair(response));
    return response.user;
  },

  async me() {
    return client.request<AuthUser>('/auth/me', { authenticated: true });
  },

  async logout() {
    const tokens = await secureTokenStore.get();
    try {
      if (tokens?.refreshToken) {
        await client.request('/auth/logout', {
          method: 'POST',
          body: JSON.stringify({ refresh_token: tokens.refreshToken }),
        });
      }
    } finally {
      await secureTokenStore.clear();
    }
  },
};
