import { MessageSquare, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';
import type { Pack } from '@/types';

interface PackListItemProps {
    pack: Pack;
    index: number;
    onViewMembers: (pack: Pack) => void;
    onOpenChat: (pack: Pack) => void;
    onInvite: (pack: Pack) => void;
}

export function PackListItem({ pack, index, onViewMembers, onOpenChat, onInvite }: PackListItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-wild space-y-4"
        >
            <div className="flex justify-between items-start">
                <div className="flex gap-3">
                    <div className="w-12 h-12 bg-nature-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                        <PawPrint size={24} />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-lg font-bold text-nature-900">{pack.name}</h3>
                        <p className="text-xs text-nature-500">{pack.member_count} miembros activos</p>
                    </div>
                </div>
                <button
                    onClick={() => onOpenChat(pack)}
                    className="p-2 bg-nature-50 text-nature-600 rounded-xl hover:bg-nature-100 transition-colors"
                >
                    <MessageSquare size={20} />
                </button>
            </div>
            <p className="text-sm text-nature-600 leading-relaxed">{pack.description}</p>
            <div className="flex gap-2">
                <button
                    onClick={() => onViewMembers(pack)}
                    className="flex-1 bg-nature-100 text-nature-700 py-2 rounded-xl text-sm font-bold hover:bg-nature-200 transition-colors"
                >
                    Ver Miembros
                </button>
                <button
                    onClick={() => onInvite(pack)}
                    className="flex-1 bg-nature-600 text-white py-2 rounded-xl text-sm font-bold hover:bg-nature-700 transition-colors"
                >
                    Invitar
                </button>
            </div>
        </motion.div>
    );
}
