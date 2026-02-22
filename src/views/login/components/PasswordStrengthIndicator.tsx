import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface PasswordStrengthIndicatorProps {
    password: string;
}

function getStrengthLabel(length: number): string {
    if (length < 4) return 'Débil';
    if (length < 7) return 'Regular';
    if (length < 10) return 'Fuerte';
    return 'Muy fuerte';
}

export function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
    if (password.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2"
        >
            <div className="flex gap-1">
                {[1, 2, 3, 4].map((level) => (
                    <div
                        key={level}
                        className={cn(
                            'h-1 flex-1 rounded-full transition-colors duration-300',
                            password.length >= level * 3
                                ? level <= 1 ? 'bg-red-400'
                                    : level <= 2 ? 'bg-amber-400'
                                        : level <= 3 ? 'bg-nature-400'
                                            : 'bg-nature-600'
                                : 'bg-nature-200',
                        )}
                    />
                ))}
            </div>
            <p className="text-[10px] text-nature-500 mt-1">
                {getStrengthLabel(password.length)} 💪
            </p>
        </motion.div>
    );
}
