import { motion } from 'motion/react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { CURRENT_USER } from '@/constants';
import type { Message } from '@/types';

interface MessageBubbleProps {
    message: Message;
    isDesktop: boolean;
}

export function MessageBubble({ message, isDesktop }: MessageBubbleProps) {
    const isMe = message.userId === CURRENT_USER.id;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex flex-col", isMe ? "items-end" : "items-start")}
        >
            {!isMe && <span className="text-[10px] font-bold text-nature-400 mb-1 ml-2">{message.username}</span>}
            <div className={cn(
                "p-3 rounded-2xl text-sm",
                isDesktop ? "max-w-[60%]" : "max-w-[80%]",
                isMe ? "bg-nature-600 text-white rounded-tr-none" : "bg-nature-100 text-nature-900 rounded-tl-none"
            )}>
                {message.text}
            </div>
            <span className="text-[8px] text-nature-400 mt-1 px-2">
                {format(new Date(message.timestamp), 'HH:mm')}
            </span>
        </motion.div>
    );
}
