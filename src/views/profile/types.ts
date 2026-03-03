import type { TherianUser } from '@/types';

export interface ProfileViewProps {
    user: TherianUser;
    isDesktop: boolean;
    onLogout: () => void;
    onUpdateProfile: (data: Partial<TherianUser>) => void;
}

export interface ProfileContentProps {
    user: TherianUser;
    onLogout: () => void;
    onUpdateProfile: (data: Partial<TherianUser>) => void;
}
