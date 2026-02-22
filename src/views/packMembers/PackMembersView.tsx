import { cn } from '@/lib/utils';
import type { PackMembersViewProps } from './types';
import { usePackMembersViewModel } from './usePackMembersViewModel';
import { MembersHeader } from './components/MembersHeader';
import { MemberCard } from './components/MemberCard';
import { MembersLoading, MembersEmpty } from './components/MembersStates';

/**
 * PackMembersView — Vista de lista de miembros de una manada.
 *
 * Componentes extraídos:
 * - MembersHeader: Cabecera con nombre de manada y botón volver
 * - MemberCard: Tarjeta de miembro individual
 * - MembersLoading: Estado de carga
 * - MembersEmpty: Estado vacío
 *
 * ViewModel:
 * - usePackMembersViewModel: Lógica de carga de miembros desde API
 */
export function PackMembersView({ pack, onBack, onSelectMember, isDesktop }: PackMembersViewProps) {
    const { members, isLoading } = usePackMembersViewModel(pack.id);

    return (
        <div className="space-y-6">
            <MembersHeader
                pack={pack}
                membersCount={members.length}
                onBack={onBack}
                isDesktop={isDesktop}
            />

            <MembersLoading isLoading={isLoading} />

            {!isLoading && members.length === 0 && <MembersEmpty />}

            {!isLoading && members.length > 0 && (
                <div className={cn(
                    isDesktop ? "grid grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-3"
                )}>
                    {members.map((member, idx) => (
                        <MemberCard
                            key={member.id}
                            member={member}
                            index={idx}
                            onSelect={onSelectMember}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
