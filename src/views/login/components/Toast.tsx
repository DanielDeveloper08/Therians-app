import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import React, { useEffect } from 'react';

export type ToastType = 'error' | 'success' | 'info';

export interface ToastProps {
    key?: React.Key;
    message: string;
    type?: ToastType;
    onClose: () => void;
    duration?: number;
}

export function Toast({ message, type = 'error', onClose, duration = 4000 }: ToastProps) {
    useEffect(() => {
        if (!duration) return;
        const timer = setTimeout(() => {
            onClose();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const icons = {
        error: <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />,
        success: <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />,
        info: <AlertCircle className="w-5 h-5 text-blue-400 shrink-0" />,
    };

    const backgrounds = {
        error: 'bg-red-950/95 border-red-500/50 text-red-100 backdrop-blur-xl shadow-[0_8px_30px_rgb(220,38,38,0.2)]',
        success: 'bg-nature-900/95 border-nature-500/50 text-nature-100 backdrop-blur-xl shadow-[0_8px_30px_rgb(134,148,95,0.2)]',
        info: 'bg-blue-950/95 border-blue-500/50 text-blue-100 backdrop-blur-xl shadow-[0_8px_30px_rgb(37,99,235,0.2)]',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, type: 'spring', bounce: 0.4 }}
            className={cn(
                'fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3',
                'px-4 py-3 rounded-xl border shadow-2xl',
                'min-w-[300px] max-w-sm w-full',
                backgrounds[type]
            )}
        >
            {icons[type]}
            <p className="text-sm font-medium flex-1 mr-4">{message}</p>
            <button
                onClick={onClose}
                className="opacity-70 hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded-lg shrink-0"
            >
                <X className="w-4 h-4" />
            </button>
        </motion.div>
    );
}

// Wrapper para manejar los toasts de forma sencilla en una vista
export function ToastContainer({ toast, onClose }: { toast: { message: string; type: ToastType } | null; onClose: () => void }) {
    return (
        <AnimatePresence>
            {toast && (
                <Toast
                    key={toast.message}
                    message={toast.message}
                    type={toast.type}
                    onClose={onClose}
                />
            )}
        </AnimatePresence>
    );
}
