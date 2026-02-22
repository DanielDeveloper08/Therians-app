import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SubmitButtonProps {
    isSubmitting: boolean;
    icon: React.ReactNode;
    label: string;
    className?: string;
}

export function SubmitButton({ isSubmitting, icon, label, className }: SubmitButtonProps) {
    return (
        <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                'w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all shadow-lg',
                isSubmitting
                    ? 'bg-nature-400 cursor-not-allowed shadow-nature-400/20'
                    : 'bg-gradient-to-r from-nature-600 to-nature-700 hover:from-nature-700 hover:to-nature-800 shadow-nature-600/30',
                className,
            )}
        >
            {isSubmitting ? (
                <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
            ) : (
                <>
                    {icon}
                    {label}
                </>
            )}
        </motion.button>
    );
}
