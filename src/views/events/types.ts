import type { TherianEvent } from '@/types';

export interface EventsViewProps {
    events: TherianEvent[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
}
