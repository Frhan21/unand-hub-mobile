import type { PaginationMeta } from "@/services/api-client";

export type PostAuthor = {
    id: string;
    name: string;
};

export type Post = {
    id: string;
    author_id: string;
    title: string;
    cover_url: string;
    content: unknown;
    content_html: string;
    status: string;
    published_at?: string | null;
    created_at: string;
    updated_at: string;
    author?: PostAuthor;
};

export type PostQueryParams = {
    page?: number;
    per_page?: number;
    search?: string;
};

export type PostPaginationList = {
    posts: Post[];
    meta: PaginationMeta;
};
