import type { TherianEvent, Pack, Post } from '@/types';

export interface HomeViewProps {
    events: TherianEvent[];
    packs: Pack[];
    posts: Post[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
}
