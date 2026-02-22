import React, { useState, useRef, useEffect, useCallback } from 'react';

interface UseChatViewModelProps {
    onSendMessage: (text: string) => void;
}

export function useChatViewModel({ onSendMessage }: UseChatViewModelProps) {
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = useCallback(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const handleSend = useCallback(() => {
        if (!input.trim()) return;
        onSendMessage(input);
        setInput('');
    }, [input, onSendMessage]);

    const handleKeyPress = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter') handleSend();
        },
        [handleSend],
    );

    return {
        input,
        setInput,
        scrollRef,
        scrollToBottom,
        handleSend,
        handleKeyPress,
    };
}
