import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { HomeViewProps } from './types';
import { WelcomeBanner } from './components/WelcomeBanner';
import { EventCard } from './components/EventCard';
import { PackCard } from './components/PackCard';

/**
 * HomeView — Vista principal de la aplicación.
 *
 * Componentes extraídos:
 * - WelcomeBanner: Banner de bienvenida (solo desktop)
 * - EventCard: Tarjeta de evento individual
 * - PackCard: Tarjeta de manada sugerida
 */
export function HomeView({ events, packs, onJoinEvent, isDesktop }: HomeViewProps) {
    return (
        <div className="space-y-8">
            {/* Welcome Banner - Desktop Only */}
            {isDesktop && (
                <WelcomeBanner eventsCount={events.length} packsCount={packs.length} />
            )}

            {/* Events Section */}
            <section>
                <div className="flex justify-between items-end mb-4">
                    <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-xl")}>Eventos Cercanos</h2>
                    <button className="text-nature-600 text-sm font-bold flex items-center gap-1 hover:text-nature-700 transition-colors">Ver todos <ChevronRight size={16} /></button>
                </div>
                <div className={cn(
                    isDesktop
                        ? "desktop-events-grid"
                        : "flex gap-4 overflow-x-auto pb-4 no-scrollbar"
                )}>
                    {events.map((event, idx) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            index={idx}
                            isDesktop={isDesktop}
                            onJoinEvent={onJoinEvent}
                        />
                    ))}
                </div>
            </section>

            {/* Packs Section */}
            <section>
                <div className="flex justify-between items-end mb-4">
                    <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-xl")}>Manadas Sugeridas</h2>
                    <button className="text-nature-600 text-sm font-bold flex items-center gap-1 hover:text-nature-700 transition-colors">Ver todas <ChevronRight size={16} /></button>
                </div>
                <div className={cn(isDesktop ? "desktop-packs-grid" : "space-y-4")}>
                    {packs.slice(0, isDesktop ? 4 : 3).map((pack, idx) => (
                        <PackCard
                            key={pack.id}
                            pack={pack}
                            index={idx}
                            isDesktop={isDesktop}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
