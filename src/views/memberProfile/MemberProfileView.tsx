import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MemberProfileViewProps } from './types';
import { getTraitsForTheriotype } from './memberTraits';
import { ProfileCover } from './components/ProfileCover';
import { BioCard } from './components/BioCard';
import { TraitsCard } from './components/TraitsCard';
import { SpiritAnimalCard } from './components/SpiritAnimalCard';

/**
 * MemberProfileView — Vista de perfil de un miembro de manada.
 *
 * Componentes extraídos:
 * - ProfileCover: Cover con avatar, partículas y badge de rol
 * - BioCard: Tarjeta de biografía
 * - TraitsCard: Tarjeta de rasgos therian
 * - SpiritAnimalCard: Tarjeta decorativa de espíritu animal
 *
 * Datos:
 * - memberTraits: Lógica de generación de traits y colores
 */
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

            <ProfileCover member={member} isDesktop={isDesktop} />

            {/* Content Grid */}
            <div className={cn(isDesktop ? "grid grid-cols-2 gap-6" : "space-y-5")}>
                <BioCard bio={member.bio} />
                <TraitsCard traits={traits} />
                <SpiritAnimalCard
                    memberId={member.id}
                    theriotype={member.theriotype}
                    isDesktop={isDesktop}
                />
            </div>
        </div>
    );
}
