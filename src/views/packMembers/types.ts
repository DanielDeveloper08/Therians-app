import type { Pack, PackMember } from '@/types';

export interface PackMembersViewProps {
    pack: Pack;
    onBack: () => void;
    onSelectMember: (member: PackMember) => void;
    isDesktop: boolean;
}
