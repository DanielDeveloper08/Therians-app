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

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl: string;
  comment: string;
  timestamp: string;
  likes: number;
}

export type TabId = 'login' | 'home' | 'packs' | 'events' | 'profile' | 'chat' | 'pack-members' | 'member-profile' | 'create-post';
