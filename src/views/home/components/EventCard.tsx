import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { TherianEvent } from '@/types';

interface EventCardProps {
    event: TherianEvent;
    index: number;
    isDesktop: boolean;
    onJoinEvent: (id: string) => void;
}

export function EventCard({ event, index, isDesktop, onJoinEvent }: EventCardProps) {
    return (
        <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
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
    );
}
