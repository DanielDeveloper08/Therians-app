import type { Pack, Message } from '@/types';

export interface ChatViewProps {
    pack: Pack | null;
    messages: Message[];
    onSendMessage: (text: string) => void;
    onBack: () => void;
    isDesktop: boolean;
}
