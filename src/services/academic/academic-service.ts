import type { AcademicQueryParams, FacultyListResponse, StudyProgramListResponse } from "@/types/academic";
import { createApiClient } from "../api-client";
import { API_BASE_URL } from "../api-config";
import { secureTokenStore } from "../token-store";

const client = createApiClient({ baseUrl: API_BASE_URL, tokenStore: secureTokenStore });

export const academicService = {
    async getFaculties(params: AcademicQueryParams = {}) {
        const query = new URLSearchParams({
            page: String(params.page ?? 1),
            per_page: String(params.per_page ?? 20),
            ...(params.search ? { search: params.search } : {}),
        });

        return client.request<FacultyListResponse>(`/academic/faculties?${query.toString()}`);
    },

    async getStudyPrograms(params: AcademicQueryParams = {}) {
        const query = new URLSearchParams({
            page: String(params.page ?? 1),
            per_page: String(params.per_page ?? 20),
            ...(params.search ? { search: params.search } : {}),
        });

        return client.request<StudyProgramListResponse>(`/academic/prodi?${query.toString()}`);
    },
};
