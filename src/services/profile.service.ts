import { UrlService } from ".";

export interface UserProfile {
  id: string;
  username: string;
  email?: string;
  theriotype: string;
  bio: string;
  avatar: string;
  location: string;
  profileComplete: boolean;
  traits?: { name: string; color: string; icon: string }[];
}

export const ProfileService = {
  async getProfile(userId: string): Promise<UserProfile> {
    const response = await fetch(`${UrlService.api}/profile/${userId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch profile");
    }

    return response.json();
  },

  async updateProfile(
    userId: string,
    data: {
      avatar?: string;
      theriotype?: string;
      bio?: string;
      location?: string;
      traits?: { name: string; color: string; icon: string }[];
    },
  ): Promise<UserProfile> {
    const response = await fetch(`${UrlService.api}/profile/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to update profile");
    }

    return response.json();
  },
};
