import { motion } from 'motion/react';
import { Check, PawPrint, Sparkles } from 'lucide-react';
import type { ProfileSetupData } from '../types';

interface CompleteStepProps {
    profileData: ProfileSetupData;
    onComplete: () => void;
}

export function CompleteStep({ profileData, onComplete }: CompleteStepProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center text-center px-6 py-12 min-h-[60vh] relative"
        >
            {/* Celebration particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0],
                            y: [0, -60],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                        }}
                    >
                        {i % 3 === 0 ? '🐾' : i % 3 === 1 ? '✨' : '🌿'}
                    </motion.div>
                ))}
            </div>

            {/* Success icon */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 12 }}
                className="relative mb-8"
            >
                <div className="w-28 h-28 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                    <Check size={52} className="text-white" strokeWidth={3} />
                </div>
                {/* Pulse ring */}
                <motion.div
                    className="absolute -inset-4 rounded-full border-2 border-emerald-400/30"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                    className="absolute -inset-8 rounded-full border border-emerald-400/15"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl md:text-4xl font-bold text-nature-900 font-serif mb-2"
            >
                ¡Perfil completo! 🎉
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-nature-500 text-base mb-8 max-w-sm"
            >
                Tu identidad therian está lista. Es hora de explorar, conectar y encontrar tu manada.
            </motion.p>

            {/* Profile preview card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="w-full max-w-xs bg-white border border-nature-200 rounded-2xl p-5 shadow-lg mb-8"
            >
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-nature-200 shrink-0">
                        <img src={profileData.avatar} alt="avatar" className="w-full h-full object-cover bg-nature-50" />
                    </div>
                    <div className="text-left min-w-0">
                        <p className="text-sm font-bold text-nature-800 flex items-center gap-1.5">
                            <PawPrint size={12} className="text-nature-500" />
                            {profileData.theriotype}
                        </p>
                        {profileData.bio && (
                            <p className="text-xs text-nature-500 truncate">{profileData.bio}</p>
                        )}
                        {profileData.location && (
                            <p className="text-xs text-nature-400 mt-0.5 flex items-center gap-1">
                                <Sparkles size={10} /> {profileData.location}
                            </p>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* CTA */}
            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                className="px-10 py-4 bg-gradient-to-r from-nature-600 to-nature-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-nature-600/30 hover:shadow-2xl hover:shadow-nature-600/40 transition-shadow"
            >
                🐺 Explorar TherianWild
            </motion.button>
        </motion.div>
    );
}
