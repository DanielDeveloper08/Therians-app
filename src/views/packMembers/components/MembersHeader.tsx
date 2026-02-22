import { ArrowLeft, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Pack } from '@/types';

interface MembersHeaderProps {
    pack: Pack;
    membersCount: number;
    onBack: () => void;
    isDesktop: boolean;
}

export function MembersHeader({ pack, membersCount, onBack, isDesktop }: MembersHeaderProps) {
    return (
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
                    <Users size={12} /> {membersCount} miembros
                </p>
            </div>
        </div>
    );
}
