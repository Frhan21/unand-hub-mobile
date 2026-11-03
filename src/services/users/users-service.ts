import type { Dosen, DosenListResponse, DosenQueryParams } from "@/types/users";
import { createApiClient } from "../api-client";
import { API_BASE_URL } from "../api-config";
import { secureTokenStore } from "../token-store";

const client = createApiClient({ baseUrl: API_BASE_URL, tokenStore: secureTokenStore });

export const userService = {
    getDosen(params: DosenQueryParams = {}) {
        const searchParams = new URLSearchParams({
            role: "dosen",
            page: String(params.page ?? 1),
            per_page: String(params.per_page ?? 20),
        });

        if (params.name) searchParams.set("name", params.name);
        if (params.expertise) searchParams.set("expertise", params.expertise);
        if (params.faculty_id) searchParams.set("faculty_id", params.faculty_id);
        if (params.study_program_id) searchParams.set("study_program_id", params.study_program_id);

        return client.request<DosenListResponse>(`/users?${searchParams.toString()}`, {
            method: "GET",
            authenticated: true,
        });
    },

    getDosenById(id: string) {
        return client.request<Dosen>(`/users/${encodeURIComponent(id)}`, {
            method: "GET",
            authenticated: true,
        });
    },
};
