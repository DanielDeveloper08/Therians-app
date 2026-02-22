import type { Pack } from '@/types';

export interface PacksViewProps {
    packs: Pack[];
    onViewMembers: (pack: Pack) => void;
    onOpenChat: (pack: Pack) => void;
    isDesktop: boolean;
}
