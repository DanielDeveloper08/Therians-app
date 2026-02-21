import React, { useEffect, useState } from 'react';
import { ArrowLeft, Crown, MapPin, Users, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import type { Pack, PackMember } from '@/types';
import * as api from '@/services/api';

interface PackMembersViewProps {
    pack: Pack;
    onBack: () => void;
    onSelectMember: (member: PackMember) => void;
    isDesktop: boolean;
}

export function PackMembersView({ pack, onBack, onSelectMember, isDesktop }: PackMembersViewProps) {
    const [members, setMembers] = useState<PackMember[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const data = await api.fetchPackMembers(pack.id);
                setMembers(data);
            } catch (err) {
                console.error('Error fetching members:', err);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, [pack.id]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onBack}
                    className="p-2 bg-nature-100 text-nature-600 rounded-xl hover:bg-nature-200 transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex-1 min-w-0">
                    <h2 className={cn("font-bold text-nature-900 truncate", isDesktop ? "text-2xl" : "text-xl")}>
                        {pack.name}
                    </h2>
                    <p className="text-xs text-nature-500 flex items-center gap-1">
                        <Users size={12} /> {members.length} miembros
                    </p>
                </div>
            </div>

            {/* Loading */}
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

            {/* Empty State */}
            {!isLoading && members.length === 0 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                >
                    <Users size={48} className="text-nature-200 mx-auto mb-3" />
                    <p className="text-nature-400 font-medium">No hay miembros en esta manada todavía</p>
                </motion.div>
            )}

            {/* Members Grid */}
            {!isLoading && members.length > 0 && (
                <div className={cn(
                    isDesktop ? "grid grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-3"
                )}>
                    {members.map((member, idx) => (
                        <motion.button
                            key={member.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.07 }}
                            onClick={() => onSelectMember(member)}
                            className="w-full text-left group"
                        >
                            <div className="card-wild flex items-center gap-4 group-hover:border-nature-300 group-hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                                {/* Decorative gradient on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-nature-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-nature-100 group-hover:border-nature-300 transition-colors">
                                        <img
                                            src={member.avatar}
                                            alt={member.username}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {member.role === 'leader' && (
                                        <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                                            <Crown size={12} className="text-amber-800" />
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0 relative z-10">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-nature-900 truncate text-sm">{member.username}</h3>
                                        {member.role === 'leader' && (
                                            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                                                Líder
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-nature-500 font-serif italic truncate">{member.theriotype}</p>
                                    {member.location && (
                                        <p className="text-[11px] text-nature-400 flex items-center gap-1 mt-0.5">
                                            <MapPin size={10} /> {member.location}
                                        </p>
                                    )}
                                </div>

                                {/* Arrow indicator */}
                                <div className="text-nature-300 group-hover:text-nature-500 transition-colors group-hover:translate-x-0.5 transform duration-200 relative z-10">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m9 18 6-6-6-6" />
                                    </svg>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
            )}
        </div>
    );
}
