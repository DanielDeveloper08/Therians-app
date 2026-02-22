import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PacksViewProps } from './types';
import { usePacksViewModel } from './usePacksViewModel';
import { PackListItem } from './components/PackListItem';
import { InviteModal } from '@/components/ui/InviteModal';

/**
 * PacksView — Vista de listado de manadas.
 *
 * Componentes extraídos:
 * - PackListItem: Tarjeta de manada individual
 *
 * ViewModel:
 * - usePacksViewModel: Lógica del modal de invitación
 */
export function PacksView({ packs, onViewMembers, onOpenChat, isDesktop }: PacksViewProps) {
    const { invitePack, handleOpenInvite, handleCloseInvite } = usePacksViewModel();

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
                    <PackListItem
                        key={pack.id}
                        pack={pack}
                        index={idx}
                        onViewMembers={onViewMembers}
                        onOpenChat={onOpenChat}
                        onInvite={handleOpenInvite}
                    />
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
