import React from 'react';
import { MapPin, ChevronRight, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { CURRENT_USER } from '@/constants';
import type { TherianEvent, Pack } from '@/types';

interface HomeViewProps {
    events: TherianEvent[];
    packs: Pack[];
    onJoinEvent: (id: string) => void;
    isDesktop: boolean;
}

export function HomeView({ events, packs, onJoinEvent, isDesktop }: HomeViewProps) {
    return (
        <div className="space-y-8">
            {/* Welcome Banner - Desktop Only */}
            {isDesktop && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-nature-700 via-nature-600 to-nature-500 rounded-3xl p-8 text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
                    <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-2">¡Bienvenido, {CURRENT_USER.username}! 🐺</h2>
                        <p className="text-nature-200 text-sm max-w-lg">Descubre eventos cercanos, únete a manadas y conecta con otros therians en tu comunidad.</p>
                        <div className="flex gap-4 mt-6">
                            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl">
                                <p className="text-2xl font-bold">{events.length}</p>
                                <p className="text-[10px] uppercase tracking-wider text-white/70">Eventos</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl">
                                <p className="text-2xl font-bold">{packs.length}</p>
                                <p className="text-[10px] uppercase tracking-wider text-white/70">Manadas</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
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
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={cn("card-wild space-y-3", !isDesktop && "min-w-[260px]")}
                        >
                            <div className={cn("bg-nature-100 rounded-xl overflow-hidden relative", isDesktop ? "h-44" : "h-32")}>
                                <img src={`https://picsum.photos/seed/${event.id}/400/200`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-nature-700">
                                    {format(new Date(event.date), 'dd MMM', { locale: es })}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-nature-900">{event.title}</h3>
                                <p className="text-xs text-nature-500 flex items-center gap-1 mt-1">
                                    <MapPin size={12} /> {event.location}
                                </p>
                                {isDesktop && (
                                    <p className="text-xs text-nature-600 mt-2 line-clamp-2">{event.description}</p>
                                )}
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-nature-200 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?u=${event.id}${i}`} alt="avatar" />
                                        </div>
                                    ))}
                                    <div className="w-6 h-6 rounded-full border-2 border-white bg-nature-100 flex items-center justify-center text-[8px] font-bold text-nature-600">
                                        +{event.attendee_count}
                                    </div>
                                </div>
                                <button
                                    onClick={() => onJoinEvent(event.id)}
                                    className="bg-nature-600 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-nature-700 transition-colors"
                                >
                                    Unirse
                                </button>
                            </div>
                        </motion.div>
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
                        <motion.div
                            key={pack.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="card-wild flex items-center gap-4 cursor-pointer group"
                        >
                            <div className="w-12 h-12 bg-nature-100 rounded-full flex items-center justify-center text-nature-600 group-hover:bg-nature-600 group-hover:text-white transition-colors">
                                <PawPrint size={24} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-nature-900">{pack.name}</h3>
                                <p className="text-xs text-nature-500 truncate">{pack.member_count} miembros • Liderado por {pack.leader_name}</p>
                                {isDesktop && (
                                    <p className="text-xs text-nature-600 mt-1 line-clamp-1">{pack.description}</p>
                                )}
                            </div>
                            <ChevronRight className="text-nature-300 group-hover:text-nature-600 transition-colors" size={20} />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
