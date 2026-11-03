import type { Post, PostPaginationList, PostQueryParams } from "@/types/post";
import { createApiClient } from "../api-client";
import { API_BASE_URL } from "../api-config";
import { secureTokenStore } from "../token-store";

const client = createApiClient({ baseUrl: API_BASE_URL, tokenStore: secureTokenStore });

export const postService = {
    async getPost(params: PostQueryParams = {}) {
        const query = new URLSearchParams({
            page: String(params.page ?? 1),
            per_page: String(params.per_page ?? 20),
            ...(params.search ? { search: params.search } : {}),
        });

        return client.request<PostPaginationList>(`/posts?${query.toString()}`, {
            method: "GET",
        });
    },

    async getPostById(id: string) {
        return client.request<Post>(`/posts/${encodeURIComponent(id)}`, {
            method: "GET",
        });
    },
};
