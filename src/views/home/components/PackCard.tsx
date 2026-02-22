import { ChevronRight, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';
import type { Pack } from '@/types';

interface PackCardProps {
    pack: Pack;
    index: number;
    isDesktop: boolean;
}

export function PackCard({ pack, index, isDesktop }: PackCardProps) {
    return (
        <motion.div
            key={pack.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-wild flex items-center gap-4 cursor-pointer group"
        >
            <div className="w-12 h-12 bg-nature-100 rounded-full flex items-center justify-center text-nature-600 group-hover:bg-nature-600 group-hover:text-white transition-colors">
                <PawPrint size={24} />
            </div>
            <div className="flex-1 min-w-0">
                <h3 className="font-bold text-nature-900">{pack.name}</h3>
                <p className="text-xs text-nature-500 truncate">{pack.member_count} miembros • Liderado por {pack.leader_name}</p>
                {isDesktop && (
                    <p className="text-xs text-nature-600 mt-1 line-clamp-1">{pack.description}</p>
                )}
            </div>
            <ChevronRight className="text-nature-300 group-hover:text-nature-600 transition-colors" size={20} />
        </motion.div>
    );
}
