export interface PostComment {
    id: string;
    userId: string;
    username: string;
    userAvatar: string;
    text: string;
    timestamp: string;
}

export interface PostReaction {
    id: string;
    userId: string;
    type: string; // 'like', 'love', etc.
}

import { HttpService } from './http.service';
import { UrlService } from './url.service';

export const PostService = {
    async getPosts(category?: string) {
        const query = category && category !== 'all' ? `?category=${category}` : '';
        const response = await HttpService.get(`${UrlService.api}/posts${query}`);
        return response;
    },
    async createPost(data: { userId: string; content: string; imageUrl?: string; category?: string }) {
        const response = await HttpService.post(`${UrlService.api}/posts`, data);
        return response;
    },
    async deletePost(postId: string, userId: string) {
        const response = await HttpService.delete(`${UrlService.api}/posts/${postId}`, {
            method: 'DELETE',
            body: JSON.stringify({ userId }),
            headers: { 'Content-Type': 'application/json' }
        });
        return response;
    },
    async addComment(postId: string, data: { userId: string; text: string }) {
        const response = await HttpService.post(`${UrlService.api}/posts/${postId}/comments`, data);
        return response;
    },
    async toggleReaction(postId: string, data: { userId: string; type: string }) {
        const response = await HttpService.post(`${UrlService.api}/posts/${postId}/react`, data);
        return response;
    }
};
