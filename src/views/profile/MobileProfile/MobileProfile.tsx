import { motion } from 'motion/react';
import { MapPin, Sparkles, Flame, Settings, LogOut, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProfileContentProps } from '../types';
import { SETTINGS_ITEMS, STATS } from '../profileData';
import { getTraitsForTheriotype, TRAIT_COLORS } from '@/views/memberProfile/memberTraits';

export function MobileProfile({ user, onLogout }: ProfileContentProps) {
    const traits = getTraitsForTheriotype(user.theriotype || '');

    return (
        <div className="space-y-6">
            {/* Profile Cover */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-nature-200 rounded-3xl overflow-hidden shadow-sm"
            >
                {/* Cover gradient */}
                <div className="h-36 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-nature-700 via-nature-500 to-nature-300" />
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-20"
                        style={{ backgroundImage: `url(https://picsum.photos/seed/${user.id}-cover/800/300)` }}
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
                </div>

                {/* Avatar + Name */}
                <div className="px-5 pb-5 -mt-12 relative z-10">
                    <div className="flex flex-col items-center text-center gap-3">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                            className="w-24 h-24 rounded-2xl border-4 border-white bg-white shadow-xl overflow-hidden shrink-0"
                        >
                            <img
                                src={user.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.username}`}
                                alt={user.username}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                        <div>
                            <h2 className="text-2xl font-bold text-nature-900">{user.username}</h2>
                            {user.theriotype && (
                                <p className="text-nature-600 font-serif italic text-lg">{user.theriotype}</p>
                            )}
                            {user.location && (
                                <p className="text-sm text-nature-400 flex items-center gap-1 mt-1 justify-center">
                                    <MapPin size={14} /> {user.location}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                {STATS.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + idx * 0.08 }}
                        className={cn("bg-gradient-to-r text-white p-3 rounded-2xl text-center", stat.color)}
                    >
                        <p className="text-lg font-bold">{stat.value}</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Bio Card */}
            {user.bio && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card-wild"
                >
                    <h3 className="text-lg font-bold text-nature-900 mb-3 flex items-center gap-2">
                        <Sparkles size={18} className="text-nature-500" /> Sobre mí
                    </h3>
                    <p className="text-sm text-nature-600 leading-relaxed">{user.bio}</p>
                </motion.div>
            )}

            {/* Traits Card */}
            {((user.traits && user.traits.length > 0) || (user.theriotype && traits.length > 0)) && (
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
                        {user.traits && user.traits.length > 0 ? (
                            user.traits.map((trait, i) => (
                                <motion.div
                                    key={trait.name}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.35 + i * 0.08 }}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium",
                                        trait.color
                                    )}
                                >
                                    <span>{trait.icon}</span>
                                    <span>{trait.name}</span>
                                </motion.div>
                            ))
                        ) : (
                            traits.map((trait, i) => (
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
                            ))
                        )}
                    </div>
                </motion.div>
            )}

            {/* Spirit Animal */}
            {user.theriotype && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="relative overflow-hidden rounded-2xl p-6 text-white"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-nature-700 via-nature-600 to-nature-500" />
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-10"
                        style={{ backgroundImage: `url(https://picsum.photos/seed/${user.id}-spirit/800/300)` }}
                    />
                    <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Espíritu Animal</p>
                        <h3 className="text-xl font-bold font-serif">{user.theriotype}</h3>
                        <p className="text-sm text-white/75 mt-2 leading-relaxed max-w-md">
                            Cada therian lleva consigo la esencia de su espíritu animal,
                            una conexión profunda que define su perspectiva y su camino en este mundo.
                        </p>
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
            )}

            {/* Settings */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-nature-900">Ajustes</h3>
                <div className="space-y-2">
                    {SETTINGS_ITEMS.map(item => (
                        <button key={item.label} className="w-full flex justify-between items-center p-4 bg-white border border-nature-100 rounded-2xl hover:bg-nature-50 transition-all">
                            <span className="text-sm font-medium text-nature-700 flex items-center gap-3">
                                <span className="text-nature-500">{item.icon}</span>
                                {item.label}
                            </span>
                            <ChevronRight size={18} className="text-nature-300" />
                        </button>
                    ))}
                    <button
                        onClick={onLogout}
                        className="w-full flex justify-between items-center p-4 bg-red-50 border border-red-100 rounded-2xl hover:bg-red-100 transition-all mt-2"
                    >
                        <span className="text-sm font-medium text-red-600 flex items-center gap-2">
                            <LogOut size={18} className="text-red-400" />
                            Cerrar Sesión
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
