import React, { useState, useCallback } from 'react';
import { MessageSquare, Plus, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { Pack } from '@/types';
import { InviteModal } from '@/components/ui/InviteModal';

interface PacksViewProps {
    packs: Pack[];
    onViewMembers: (pack: Pack) => void;
    onOpenChat: (pack: Pack) => void;
    isDesktop: boolean;
}

export function PacksView({ packs, onViewMembers, onOpenChat, isDesktop }: PacksViewProps) {
    const [invitePack, setInvitePack] = useState<Pack | null>(null);

    const handleOpenInvite = useCallback((pack: Pack) => {
        setInvitePack(pack);
    }, []);

    const handleCloseInvite = useCallback(() => {
        setInvitePack(null);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-2xl")}>Tus Manadas</h2>
                {isDesktop && (
                    <button className="flex items-center gap-2 bg-nature-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-nature-700 transition-colors">
                        <Plus size={16} /> Crear Manada
                    </button>
                )}
            </div>
            <div className={cn(isDesktop ? "grid grid-cols-2 xl:grid-cols-3 gap-5" : "space-y-4")}>
                {packs.map((pack, idx) => (
                    <motion.div
                        key={pack.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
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
                                onClick={() => handleOpenInvite(pack)}
                                className="flex-1 bg-nature-600 text-white py-2 rounded-xl text-sm font-bold hover:bg-nature-700 transition-colors"
                            >
                                Invitar
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Invite Modal */}
            {invitePack && (
                <InviteModal
                    pack={invitePack}
                    isOpen={!!invitePack}
                    onClose={handleCloseInvite}
                />
            )}
        </div>
    );
}
