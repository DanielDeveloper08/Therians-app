import React from 'react';
import { ArrowLeft, MapPin, Crown, Sparkles, Heart, Moon, TreePine, Wind, Flame, Footprints } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { PackMember } from '@/types';

interface MemberProfileViewProps {
    member: PackMember;
    onBack: () => void;
    isDesktop: boolean;
}

/* Therian "traits" – generated from the theriotype for visual appeal */
function getTraitsForTheriotype(theriotype: string): { icon: React.ReactNode; label: string }[] {
    const lower = theriotype.toLowerCase();
    const traits: { icon: React.ReactNode; label: string }[] = [];

    if (lower.includes('lobo') || lower.includes('wolf')) {
        traits.push({ icon: <Moon size={14} />, label: 'Nocturno' });
        traits.push({ icon: <Footprints size={14} />, label: 'Rastreador' });
        traits.push({ icon: <Heart size={14} />, label: 'Manada leal' });
        traits.push({ icon: <Wind size={14} />, label: 'Aullador' });
    } else if (lower.includes('pantera') || lower.includes('felino') || lower.includes('gato') || lower.includes('jaguar')) {
        traits.push({ icon: <Moon size={14} />, label: 'Sigiloso' });
        traits.push({ icon: <Sparkles size={14} />, label: 'Ágil' });
        traits.push({ icon: <Flame size={14} />, label: 'Independiente' });
        traits.push({ icon: <TreePine size={14} />, label: 'Territorial' });
    } else if (lower.includes('águila') || lower.includes('eagle') || lower.includes('halcón') || lower.includes('ave')) {
        traits.push({ icon: <Wind size={14} />, label: 'Vuelo libre' });
        traits.push({ icon: <Sparkles size={14} />, label: 'Vista aguda' });
        traits.push({ icon: <TreePine size={14} />, label: 'Alturas' });
        traits.push({ icon: <Flame size={14} />, label: 'Velocidad' });
    } else {
        traits.push({ icon: <Sparkles size={14} />, label: 'Espíritu libre' });
        traits.push({ icon: <Heart size={14} />, label: 'Conexión' });
        traits.push({ icon: <TreePine size={14} />, label: 'Naturaleza' });
        traits.push({ icon: <Moon size={14} />, label: 'Instinto' });
    }

    return traits;
}

const TRAIT_COLORS = [
    'bg-emerald-50 text-emerald-700 border-emerald-200',
    'bg-amber-50 text-amber-700 border-amber-200',
    'bg-sky-50 text-sky-700 border-sky-200',
    'bg-rose-50 text-rose-700 border-rose-200',
];

export function MemberProfileView({ member, onBack, isDesktop }: MemberProfileViewProps) {
    const traits = getTraitsForTheriotype(member.theriotype);

    return (
        <div className={cn("space-y-6", isDesktop && "max-w-3xl mx-auto")}>
            {/* Back button */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-nature-500 hover:text-nature-700 transition-colors text-sm font-medium"
            >
                <ArrowLeft size={18} /> Volver a miembros
            </button>

            {/* Cover + Avatar */}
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

            {/* Content Grid */}
            <div className={cn(isDesktop ? "grid grid-cols-2 gap-6" : "space-y-5")}>
                {/* Bio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card-wild"
                >
                    <h3 className="text-lg font-bold text-nature-900 mb-3 flex items-center gap-2">
                        <Sparkles size={18} className="text-nature-500" /> Sobre mí
                    </h3>
                    <p className="text-sm text-nature-600 leading-relaxed">
                        {member.bio || 'Este miembro aún no ha escrito su bio. ¡El misterio lo rodea!'}
                    </p>
                </motion.div>

                {/* Traits */}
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

                {/* Spirit Animal Card */}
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
                        style={{ backgroundImage: `url(https://picsum.photos/seed/${member.id}-spirit/800/300)` }}
                    />
                    <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Espíritu Animal</p>
                        <h3 className="text-xl font-bold font-serif">{member.theriotype}</h3>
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
            </div>
        </div>
    );
}
