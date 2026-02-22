import { cn } from '@/lib/utils';
import type { EventsViewProps } from './types';
import { EventsHeader } from './components/EventsHeader';
import { EventListItem } from './components/EventListItem';

/**
 * EventsView — Vista de listado de eventos.
 *
 * Componentes extraídos:
 * - EventsHeader: Encabezado con filtros (Próximos/Pasados) y botón Crear
 * - EventListItem: Tarjeta de evento individual en el listado
 */
export function EventsView({ events, onJoinEvent, isDesktop }: EventsViewProps) {
    return (
        <div className="space-y-6">
            <EventsHeader isDesktop={isDesktop} />
            <div className={cn(isDesktop ? "grid grid-cols-2 xl:grid-cols-3 gap-5" : "space-y-4")}>
                {events.map((event, idx) => (
                    <EventListItem
                        key={event.id}
                        event={event}
                        index={idx}
                        isDesktop={isDesktop}
                        onJoinEvent={onJoinEvent}
                    />
                ))}
            </div>
        </div>
    );
}
