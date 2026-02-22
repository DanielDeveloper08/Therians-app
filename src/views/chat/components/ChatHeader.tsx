import { PawPrint, ChevronLeft, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Pack } from '@/types';

interface ChatHeaderProps {
    pack: Pack;
    onBack: () => void;
    isDesktop: boolean;
}

export function ChatHeader({ pack, onBack, isDesktop }: ChatHeaderProps) {
    return (
        <header className={cn(
            "border-b border-nature-100 flex items-center gap-4",
            isDesktop ? "px-8 py-4" : "px-6 py-4"
        )}>
            <button onClick={onBack} className="p-2 -ml-2 text-nature-600 hover:bg-nature-50 rounded-xl transition-colors">
                <ChevronLeft size={24} />
            </button>
            <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 bg-nature-600 text-white rounded-xl flex items-center justify-center">
                    <PawPrint size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-nature-900">{pack.name}</h3>
                    <p className="text-[10px] text-nature-500 font-bold uppercase tracking-wider">Chat de Manada • {pack.member_count} miembros</p>
                </div>
            </div>
            {isDesktop && (
                <button onClick={onBack} className="p-2 text-nature-400 hover:text-nature-600 hover:bg-nature-50 rounded-xl transition-colors">
                    <X size={20} />
                </button>
            )}
        </header>
    );
}
