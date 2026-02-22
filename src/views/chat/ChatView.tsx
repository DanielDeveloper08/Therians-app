import { useEffect } from 'react';
import { cn } from '@/lib/utils';
import type { ChatViewProps } from './types';
import { useChatViewModel } from './useChatViewModel';
import { ChatHeader } from './components/ChatHeader';
import { MessageBubble } from './components/MessageBubble';
import { EmptyChat } from './components/EmptyChat';
import { ChatInput } from './components/ChatInput';

/**
 * ChatView — Vista de chat de manada.
 *
 * Componentes extraídos:
 * - ChatHeader: Cabecera del chat con info de la manada
 * - MessageBubble: Burbuja de mensaje individual
 * - EmptyChat: Estado vacío sin mensajes
 * - ChatInput: Input de envío de mensajes
 *
 * ViewModel:
 * - useChatViewModel: Lógica de estado del input, scroll y envío
 */
export function ChatView({ pack, messages, onSendMessage, onBack, isDesktop }: ChatViewProps) {
    const {
        input,
        setInput,
        scrollRef,
        scrollToBottom,
        handleSend,
        handleKeyPress,
    } = useChatViewModel({ onSendMessage });

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    if (!pack) return null;

    return (
        <div className={cn(
            "flex flex-col",
            isDesktop
                ? "chat-desktop-container"
                : "fixed inset-0 bg-white z-50 max-w-md mx-auto"
        )}>
            <ChatHeader pack={pack} onBack={onBack} isDesktop={isDesktop} />

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && <EmptyChat />}
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} isDesktop={isDesktop} />
                ))}
                <div ref={scrollRef} />
            </div>

            <ChatInput
                input={input}
                onInputChange={setInput}
                onSend={handleSend}
                onKeyPress={handleKeyPress}
                isDesktop={isDesktop}
            />
        </div>
    );
}
