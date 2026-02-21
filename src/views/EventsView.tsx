import React from 'react';
import { MapPin, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TherianEvent } from '@/types';

interface EventsViewProps {
    events: TherianEvent[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
}

export function EventsView({ events, onJoinEvent, isDesktop }: EventsViewProps) {
    return (
        <div className="space-y-6">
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
            <div className={cn(isDesktop ? "grid grid-cols-2 xl:grid-cols-3 gap-5" : "space-y-4")}>
                {events.map((event, idx) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className={cn(
                            "card-wild",
                            isDesktop ? "space-y-4" : "flex gap-4"
                        )}
                    >
                        <div className={cn(
                            "bg-nature-100 rounded-xl overflow-hidden shrink-0",
                            isDesktop ? "w-full h-44" : "w-20 h-20"
                        )}>
                            <img src={`https://picsum.photos/seed/${event.id}/200/200`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className={cn("space-y-1", isDesktop ? "" : "flex-1")}>
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-nature-900 leading-tight">{event.title}</h3>
                                <span className="text-[10px] font-bold text-nature-500 uppercase shrink-0 ml-2">{format(new Date(event.date), 'MMM d')}</span>
                            </div>
                            <p className="text-xs text-nature-500 flex items-center gap-1">
                                <MapPin size={10} /> {event.location}
                            </p>
                            <p className={cn("text-xs text-nature-600", isDesktop ? "line-clamp-3" : "line-clamp-2")}>{event.description}</p>
                            <div className="pt-2 flex justify-between items-center">
                                <span className="text-[10px] font-bold text-nature-400">{event.attendee_count} asistirán</span>
                                <button
                                    onClick={() => onJoinEvent(event.id)}
                                    className={cn(
                                        "text-xs font-bold",
                                        isDesktop
                                            ? "bg-nature-600 text-white px-4 py-1.5 rounded-full hover:bg-nature-700 transition-colors"
                                            : "text-nature-600"
                                    )}
                                >
                                    Unirse
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
