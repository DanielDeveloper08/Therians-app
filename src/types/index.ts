export interface TherianUser {
  id: string;
  username: string;
  email?: string;
  theriotype: string;
  bio: string;
  avatar: string;
  location: string;
  profileComplete?: boolean;
  traits?: { name: string; color: string; icon: string }[];
  isPublic?: boolean;
  role?: string;
  isSuspended?: boolean;
}

export interface Pack {
  id: string;
  name: string;
  description: string;
  leader_id: string;
  leader_name: string;
  member_count: number;
}

export interface TherianEvent {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  creator_id: string;
  creator_name: string;
  pack_id?: string;
  pack_name?: string;
  attendee_count: number;
}

export interface PackMember {
  id: string;
  username: string;
  theriotype: string;
  bio: string;
  avatar: string;
  location: string;
  role: 'leader' | 'member';
}

export interface Message {
  id: string;
  packId: string;
  userId: string;
  username: string;
  text: string;
  timestamp: string;
}

export interface PostComment {
  id: string;
  userId: string;
  username?: string;
  userAvatar?: string;
  text: string;
  timestamp: string;
}

export interface PostReaction {
  id: string;
  userId: string;
  type: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl?: string;
  content: string;
  category: string;
  timestamp: string;
  likes?: number; // legacy
  comments: PostComment[];
  reactions: PostReaction[];
}

export interface DiaryEntry {
  id: string;
  userId: string;
  content: string;
  title: string;
  mood: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportItem {
  id: string;
  reporterUsername: string;
  postId: string;
  postContent: string;
  postUserId: string;
  postUsername: string;
  reason: string;
  status: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  username: string;
  email?: string;
  theriotype?: string;
  avatar?: string;
  role: string;
  isSuspended: boolean;
  profileComplete: boolean;
}

export type TabId = 'login' | 'home' | 'packs' | 'events' | 'profile' | 'chat' | 'pack-members' | 'member-profile' | 'create-post' | 'diary' | 'admin';
