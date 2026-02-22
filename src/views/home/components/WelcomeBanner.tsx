import { motion } from 'motion/react';
import { CURRENT_USER } from '@/constants';

interface WelcomeBannerProps {
    eventsCount: number;
    packsCount: number;
}

export function WelcomeBanner({ eventsCount, packsCount }: WelcomeBannerProps) {
    return (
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
                        <p className="text-2xl font-bold">{eventsCount}</p>
                        <p className="text-[10px] uppercase tracking-wider text-white/70">Eventos</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl">
                        <p className="text-2xl font-bold">{packsCount}</p>
                        <p className="text-[10px] uppercase tracking-wider text-white/70">Manadas</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
