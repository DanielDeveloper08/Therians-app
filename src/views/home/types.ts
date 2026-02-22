import type { TherianEvent, Pack } from '@/types';

export interface HomeViewProps {
    events: TherianEvent[];
    packs: Pack[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
}
