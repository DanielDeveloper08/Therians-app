const API_BASE_URL = 'http://localhost:3000/api/users';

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
  isPublic?: boolean;
  role?: string;
  isSuspended?: boolean;
}

export const ProfileService = {
  async getProfile(userId: string): Promise<UserProfile> {
    const response = await fetch(`${API_BASE_URL}/profile/${userId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch profile');
    }

    return response.json();
  },

  async updateProfile(userId: string, data: {
    avatar?: string;
    theriotype?: string;
    bio?: string;
    location?: string;
    traits?: { name: string; color: string; icon: string }[];
    isPublic?: boolean;
    username?: string;
  }): Promise<UserProfile> {
    const response = await fetch(`${API_BASE_URL}/profile/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update profile');
    }

    return response.json();
  },
};
