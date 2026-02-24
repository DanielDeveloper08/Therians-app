import { motion } from 'motion/react';
import { Sparkles, PawPrint } from 'lucide-react';

interface WelcomeStepProps {
    username: string;
    onNext: () => void;
}

export function WelcomeStep({ username, onNext }: WelcomeStepProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center text-center px-6 py-12 min-h-[60vh]"
        >
            {/* Animated paw icon */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                className="w-28 h-28 bg-gradient-to-br from-nature-500 to-nature-700 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-nature-500/30"
            >
                <PawPrint size={52} className="text-white" />
            </motion.div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-nature-400/20 rounded-full"
                        style={{
                            left: `${10 + Math.random() * 80}%`,
                            top: `${10 + Math.random() * 80}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.6, 0.2],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: i * 0.3,
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h1 className="text-4xl md:text-5xl font-bold text-nature-900 mb-3 font-serif">
                    ¡Bienvenido, {username}!
                </h1>
                <div className="flex items-center justify-center gap-2 mb-6">
                    <Sparkles size={16} className="text-amber-500" />
                    <p className="text-nature-500 text-lg font-medium">Tu aventura therian comienza aquí</p>
                    <Sparkles size={16} className="text-amber-500" />
                </div>
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-nature-600 text-base max-w-sm mb-10 leading-relaxed"
            >
                Vamos a crear tu perfil therian en pocos pasos.
                Cuéntale al mundo quién eres y conecta con tu manada.
            </motion.p>

            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="px-10 py-4 bg-gradient-to-r from-nature-600 to-nature-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-nature-600/30 hover:shadow-2xl hover:shadow-nature-600/40 transition-shadow"
            >
                🐾 ¡Vamos allá!
            </motion.button>
        </motion.div>
    );
}
