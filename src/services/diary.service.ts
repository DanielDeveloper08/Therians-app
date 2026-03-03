import { HttpService } from './http.service';
import { UrlService } from './url.service';
import type { DiaryEntry } from '@/types';

export const DiaryService = {
  async getEntries(userId: string): Promise<DiaryEntry[]> {
    return HttpService.get(`${UrlService.api}/diary/${userId}`);
  },

  async createEntry(data: { userId: string; content: string; title?: string; mood?: string }): Promise<DiaryEntry> {
    return HttpService.post(`${UrlService.api}/diary`, data);
  },

  async updateEntry(id: string, data: { userId: string; content?: string; title?: string; mood?: string }): Promise<DiaryEntry> {
    return HttpService.put(`${UrlService.api}/diary/${id}`, data);
  },

  async deleteEntry(id: string, userId: string): Promise<void> {
    return HttpService.delete(`${UrlService.api}/diary/${id}`, {
      method: 'DELETE',
      body: JSON.stringify({ userId }),
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
