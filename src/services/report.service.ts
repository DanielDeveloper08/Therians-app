import { HttpService } from './http.service';
import { UrlService } from './url.service';
import type { ReportItem, AdminUser } from '@/types';

export const ReportService = {
  async createReport(data: { reporterUserId: string; postId: string; reason: string }) {
    return HttpService.post(`${UrlService.api}/reports`, data);
  },

  async getReports(): Promise<ReportItem[]> {
    return HttpService.get(`${UrlService.api}/reports/admin/reports`);
  },

  async getUsers(): Promise<AdminUser[]> {
    return HttpService.get(`${UrlService.api}/reports/admin/users`);
  },

  async adminDeletePost(postId: string) {
    return HttpService.delete(`${UrlService.api}/reports/admin/posts/${postId}`);
  },

  async suspendUser(userId: string, suspend: boolean) {
    return HttpService.put(`${UrlService.api}/reports/admin/users/${userId}/suspend`, { suspend });
  },

  async dismissReport(reportId: string) {
    return HttpService.put(`${UrlService.api}/reports/admin/reports/${reportId}/dismiss`, {});
  }
};
