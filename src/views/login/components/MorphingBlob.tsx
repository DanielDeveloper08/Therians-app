import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function MorphingBlob({ className }: { className?: string }) {
    return (
        <motion.div
            className={cn('absolute rounded-full blur-3xl', className)}
            animate={{
                borderRadius: [
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                    '30% 60% 70% 40% / 50% 60% 30% 60%',
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                ],
                scale: [1, 1.1, 1],
            }}
            transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
}
