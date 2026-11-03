import type { PaginationMeta } from "@/services/api-client";

export type UserRole = "dosen" | "mitra";

export type Dosen = {
    id: string;
    name: string;
    role: UserRole;
    email?: string | null;
    is_active: boolean;
    dosen_profile?: DosenProfile | null;
};

export type DosenProfile = {
    position?: string | null;
    expertise: string[];
    study_program?: string | null;
    faculty?: string | null;
    summary?: string | null;
    image_url?: string | null;
    nidn?: string | null;
};

export type DosenQueryParams = {
    name?: string;
    page?: number;
    per_page?: number;
    expertise?: string;
    faculty_id?: string;
    study_program_id?: string;
};

export type DosenListResponse = {
    users: Dosen[];
    meta: PaginationMeta;
};
