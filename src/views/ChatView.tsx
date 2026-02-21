import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, PawPrint, Send, ChevronLeft, X } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { CURRENT_USER } from '@/constants';
import type { Pack, Message } from '@/types';

interface ChatViewProps {
    pack: Pack | null;
    messages: Message[];
    onSendMessage: (text: string) => void;
    onBack: () => void;
    isDesktop: boolean;
}

export function ChatView({ pack, messages, onSendMessage, onBack, isDesktop }: ChatViewProps) {
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!pack) return null;

    const handleSend = () => {
        if (!input.trim()) return;
        onSendMessage(input);
        setInput('');
    };

    return (
        <div className={cn(
            "flex flex-col",
            isDesktop
                ? "chat-desktop-container"
                : "fixed inset-0 bg-white z-50 max-w-md mx-auto"
        )}>
            <header className={cn(
                "border-b border-nature-100 flex items-center gap-4",
                isDesktop ? "px-8 py-4" : "px-6 py-4"
            )}>
                <button onClick={onBack} className="p-2 -ml-2 text-nature-600 hover:bg-nature-50 rounded-xl transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-nature-600 text-white rounded-xl flex items-center justify-center">
                        <PawPrint size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-nature-900">{pack.name}</h3>
                        <p className="text-[10px] text-nature-500 font-bold uppercase tracking-wider">Chat de Manada • {pack.member_count} miembros</p>
                    </div>
                </div>
                {isDesktop && (
                    <button onClick={onBack} className="p-2 text-nature-400 hover:text-nature-600 hover:bg-nature-50 rounded-xl transition-colors">
                        <X size={20} />
                    </button>
                )}
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center py-20">
                        <div className="w-20 h-20 bg-nature-100 rounded-full flex items-center justify-center mb-4">
                            <MessageSquare size={32} className="text-nature-400" />
                        </div>
                        <h3 className="font-bold text-nature-900 text-lg">Sin mensajes aún</h3>
                        <p className="text-sm text-nature-500 mt-1">Sé el primero en enviar un mensaje a la manada</p>
                    </div>
                )}
                {messages.map((msg) => {
                    const isMe = msg.userId === CURRENT_USER.id;
                    return (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn("flex flex-col", isMe ? "items-end" : "items-start")}
                        >
                            {!isMe && <span className="text-[10px] font-bold text-nature-400 mb-1 ml-2">{msg.username}</span>}
                            <div className={cn(
                                "p-3 rounded-2xl text-sm",
                                isDesktop ? "max-w-[60%]" : "max-w-[80%]",
                                isMe ? "bg-nature-600 text-white rounded-tr-none" : "bg-nature-100 text-nature-900 rounded-tl-none"
                            )}>
                                {msg.text}
                            </div>
                            <span className="text-[8px] text-nature-400 mt-1 px-2">
                                {format(new Date(msg.timestamp), 'HH:mm')}
                            </span>
                        </motion.div>
                    );
                })}
                <div ref={scrollRef} />
            </div>

            <div className={cn(
                "border-t border-nature-100",
                isDesktop ? "p-6" : "p-6"
            )}>
                <div className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Escribe un mensaje..."
                        className={cn(
                            "flex-1 bg-nature-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-nature-600 outline-none",
                            isDesktop && "py-3.5"
                        )}
                    />
                    <button
                        onClick={handleSend}
                        className="w-12 h-12 bg-nature-600 text-white rounded-2xl flex items-center justify-center active:scale-95 transition-transform hover:bg-nature-700"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
