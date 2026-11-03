export type ApiEnvelope<T> = {
    code: number;
    message: string;
    data: T;
};

export type PaginationMeta = {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
};

export type TokenPair = {
    accessToken: string;
    refreshToken: string;
};

export type TokenStore = {
    get: () => Promise<TokenPair | null>;
    set: (tokens: TokenPair) => Promise<void>;
    clear: () => Promise<void>;
};

type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

type ClientOptions = {
    baseUrl: string;
    fetcher?: Fetcher;
    tokenStore?: TokenStore;
};

type RequestOptions = RequestInit & {
    authenticated?: boolean;
};

export class ApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly data: unknown,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

function normalizeBaseUrl(baseUrl: string) {
    return baseUrl.replace(/\/+$/, "");
}

async function parseEnvelope<T>(response: Response): Promise<ApiEnvelope<T>> {
    const body = (await response.json()) as ApiEnvelope<T>;
    if (!response.ok) throw new ApiError(response.status, body.message || "Request gagal", body.data);
    return body;
}

export function createApiClient({ baseUrl, fetcher = fetch, tokenStore }: ClientOptions) {
    const root = normalizeBaseUrl(baseUrl);
    let refreshPromise: Promise<TokenPair> | null = null;

    async function refresh(): Promise<TokenPair> {
        if (!tokenStore) throw new ApiError(401, "Session tidak tersedia", null);
        if (refreshPromise) return refreshPromise;

        refreshPromise = (async () => {
            const current = await tokenStore.get();
            if (!current?.refreshToken) throw new ApiError(401, "Session telah berakhir", null);

            const response = await fetcher(`${root}/auth/refresh`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ refresh_token: current.refreshToken }),
            });
            const envelope = await parseEnvelope<{ access_token: string; refresh_token: string }>(response);
            const next = {
                accessToken: envelope.data.access_token,
                refreshToken: envelope.data.refresh_token,
            };
            await tokenStore.set(next);
            return next;
        })();

        try {
            return await refreshPromise;
        } catch (error) {
            await tokenStore.clear();
            throw error;
        } finally {
            refreshPromise = null;
        }
    }

    async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
        const { authenticated = false, headers: inputHeaders, ...init } = options;
        const headers = new Headers(inputHeaders);
        if (!headers.has("Content-Type") && init.body) headers.set("Content-Type", "application/json");

        if (authenticated && tokenStore) {
            const tokens = await tokenStore.get();
            if (tokens?.accessToken) headers.set("Authorization", `Bearer ${tokens.accessToken}`);
        }

        let response = await fetcher(`${root}${path}`, { ...init, headers });
        if (authenticated && response.status === 401 && tokenStore) {
            const tokens = await refresh();
            headers.set("Authorization", `Bearer ${tokens.accessToken}`);
            response = await fetcher(`${root}${path}`, { ...init, headers });
        }

        return (await parseEnvelope<T>(response)).data;
    }

    return { request };
}
