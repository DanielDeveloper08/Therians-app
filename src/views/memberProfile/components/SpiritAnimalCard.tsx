import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SpiritAnimalCardProps {
    memberId: string;
    theriotype: string;
    isDesktop: boolean;
}

export function SpiritAnimalCard({ memberId, theriotype, isDesktop }: SpiritAnimalCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={cn(
                "relative overflow-hidden rounded-2xl p-6 text-white",
                isDesktop ? "col-span-2" : ""
            )}
        >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-nature-700 via-nature-600 to-nature-500" />
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{ backgroundImage: `url(https://picsum.photos/seed/${memberId}-spirit/800/300)` }}
            />
            <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Espíritu Animal</p>
                <h3 className="text-xl font-bold font-serif">{theriotype}</h3>
                <p className="text-sm text-white/75 mt-2 leading-relaxed max-w-md">
                    Cada therian lleva consigo la esencia de su espíritu animal,
                    una conexión profunda que define su perspectiva y su camino en este mundo.
                </p>
                {/* Decorative elements */}
                <div className="flex gap-1.5 mt-4">
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-2 bg-white/30 rounded-full"
                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
