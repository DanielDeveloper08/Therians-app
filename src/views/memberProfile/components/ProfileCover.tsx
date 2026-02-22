import { Crown, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { PackMember } from '@/types';

interface ProfileCoverProps {
    member: PackMember;
    isDesktop: boolean;
}

export function ProfileCover({ member, isDesktop }: ProfileCoverProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-nature-200 rounded-3xl overflow-hidden shadow-sm"
        >
            {/* Cover gradient */}
            <div className="h-40 md:h-52 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-nature-700 via-nature-500 to-nature-300" />
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: `url(https://picsum.photos/seed/${member.id}-cover/800/300)` }}
                />
                {/* Animated particles */}
                <div className="absolute inset-0 overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1.5 h-1.5 bg-white/30 rounded-full"
                            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
                            animate={{
                                y: [0, -20, 0],
                                opacity: [0.3, 0.8, 0.3],
                            }}
                            transition={{
                                duration: 3 + i * 0.5,
                                repeat: Infinity,
                                delay: i * 0.3,
                            }}
                        />
                    ))}
                </div>
                {/* Role badge on cover */}
                {member.role === 'leader' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="absolute top-4 right-4 flex items-center gap-1.5 bg-amber-400/90 backdrop-blur-sm text-amber-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
                    >
                        <Crown size={14} /> Líder de Manada
                    </motion.div>
                )}
            </div>

            {/* Avatar + Name */}
            <div className="px-6 pb-6 -mt-14 relative z-10">
                <div className={cn("flex", isDesktop ? "items-end gap-6" : "flex-col items-center text-center gap-3")}>
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                        className="w-28 h-28 rounded-2xl border-4 border-white bg-white shadow-xl overflow-hidden shrink-0"
                    >
                        <img src={member.avatar} alt={member.username} className="w-full h-full object-cover" />
                    </motion.div>
                    <div className={cn("pt-3", isDesktop && "pb-1")}>
                        <h2 className="text-2xl md:text-3xl font-bold text-nature-900">{member.username}</h2>
                        <p className="text-nature-600 font-serif italic text-lg">{member.theriotype}</p>
                        {member.location && (
                            <p className="text-sm text-nature-400 flex items-center gap-1 mt-1 justify-center md:justify-start">
                                <MapPin size={14} /> {member.location}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
