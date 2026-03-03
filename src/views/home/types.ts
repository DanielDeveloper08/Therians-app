import type { TherianEvent, Pack, Post, TherianUser } from '@/types';

export interface HomeViewProps {
    user: TherianUser | null;
    events: TherianEvent[];
    packs: Pack[];
    posts: Post[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
    onPostCreated: (data: { content: string; imageUrl?: string; category?: string }) => void;
    onComment: (postId: string, text: string) => void;
    onReact: (postId: string, type: string) => void;
    onDeletePost: (postId: string) => void;
    onReportPost: (postId: string, reason: string) => void;
    activeCategory: string;
    onCategoryChange: (category: string) => void;
}
