import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TherianEvent } from '@/types';

interface EventListItemProps {
    event: TherianEvent;
    index: number;
    isDesktop: boolean;
    onJoinEvent: (id: string) => void;
}

export function EventListItem({ event, index, isDesktop, onJoinEvent }: EventListItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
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
    );
}
