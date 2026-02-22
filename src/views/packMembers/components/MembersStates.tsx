import { Users, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MembersLoadingProps {
    isLoading: boolean;
}

export function MembersLoading({ isLoading }: MembersLoadingProps) {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 gap-3"
                >
                    <Loader2 size={32} className="text-nature-400 animate-spin" />
                    <p className="text-sm text-nature-400 font-medium">Cargando miembros…</p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function MembersEmpty() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
        >
            <Users size={48} className="text-nature-200 mx-auto mb-3" />
            <p className="text-nature-400 font-medium">No hay miembros en esta manada todavía</p>
        </motion.div>
    );
}
