import React from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
    input: string;
    onInputChange: (value: string) => void;
    onSend: () => void;
    onKeyPress: (e: React.KeyboardEvent) => void;
    isDesktop: boolean;
}

export function ChatInput({ input, onInputChange, onSend, onKeyPress, isDesktop }: ChatInputProps) {
    return (
        <div className={cn(
            "border-t border-nature-100",
            isDesktop ? "p-6" : "p-6"
        )}>
            <div className="flex gap-2">
                <input
                    value={input}
                    onChange={(e) => onInputChange(e.target.value)}
                    onKeyPress={onKeyPress}
                    placeholder="Escribe un mensaje..."
                    className={cn(
                        "flex-1 bg-nature-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-nature-600 outline-none",
                        isDesktop && "py-3.5"
                    )}
                />
                <button
                    onClick={onSend}
                    className="w-12 h-12 bg-nature-600 text-white rounded-2xl flex items-center justify-center active:scale-95 transition-transform hover:bg-nature-700"
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
