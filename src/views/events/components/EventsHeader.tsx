import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EventsHeaderProps {
    isDesktop: boolean;
}

export function EventsHeader({ isDesktop }: EventsHeaderProps) {
    return (
        <div className="flex justify-between items-center">
            <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-2xl")}>Eventos</h2>
            <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-nature-600 text-white rounded-full text-xs font-bold">Próximos</button>
                <button className="px-4 py-1.5 bg-nature-100 text-nature-600 rounded-full text-xs font-bold hover:bg-nature-200 transition-colors">Pasados</button>
                {isDesktop && (
                    <button className="flex items-center gap-1 px-4 py-1.5 bg-nature-600 text-white rounded-full text-xs font-bold ml-2 hover:bg-nature-700 transition-colors">
                        <Plus size={14} /> Crear Evento
                    </button>
                )}
            </div>
        </div>
    );
}
