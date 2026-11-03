import type { PaginationMeta } from "@/services/api-client";

export type AcademicQueryParams = {
    page?: number;
    per_page?: number;
    search?: string;
};

export type Faculty = {
    id: string;
    name: string;
    category?: string;
    code?: string;
    created_at: string;
    updated_at: string;
};

export type StudyProgram = {
    id: string;
    faculty_id: string | null;
    name: string;
    code?: string;
    faculty?: Faculty;
    created_at: string;
    updated_at: string;
};

export interface AcademicEntityMap {
    faculty: {
        key: "faculties";
        item: Faculty;
    };
    study_program: {
        key: "study_programs";
        item: StudyProgram;
    };
}

export type AcademicPaginationList<K extends keyof AcademicEntityMap> = {
    [P in AcademicEntityMap[K]["key"]]: AcademicEntityMap[K]["item"][];
} & {
    meta: PaginationMeta;
};

// Type alias untuk kemudahan import
export type FacultyListResponse = AcademicPaginationList<"faculty">;
// Hasil tipe: { faculties: Faculty[]; meta: PaginationMeta; }
export type StudyProgramListResponse = AcademicPaginationList<"study_program">;
// Hasil tipe: { study_programs: StudyProgram[]; meta: PaginationMeta; }
