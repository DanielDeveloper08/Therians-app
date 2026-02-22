import type { PackMember } from '@/types';

export interface MemberProfileViewProps {
    member: PackMember;
    onBack: () => void;
    isDesktop: boolean;
}
