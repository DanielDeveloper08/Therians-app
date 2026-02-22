import React from 'react';
import { Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { TRAIT_COLORS } from '../memberTraits';

interface TraitsCardProps {
    traits: { icon: React.ReactNode; label: string }[];
}

export function TraitsCard({ traits }: TraitsCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-wild"
        >
            <h3 className="text-lg font-bold text-nature-900 mb-3 flex items-center gap-2">
                <Flame size={18} className="text-nature-500" /> Rasgos Therian
            </h3>
            <div className="grid grid-cols-2 gap-2">
                {traits.map((trait, i) => (
                    <motion.div
                        key={trait.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35 + i * 0.08 }}
                        className={cn(
                            "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium",
                            TRAIT_COLORS[i % TRAIT_COLORS.length]
                        )}
                    >
                        {trait.icon}
                        {trait.label}
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
