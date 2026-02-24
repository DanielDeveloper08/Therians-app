import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface BioStepProps {
    bio: string;
    onBioChange: (value: string) => void;
}

const BIO_SUGGESTIONS = [
    'Espíritu libre del bosque 🌲',
    'Guardián nocturno de la manada 🌙',
    'Buscando mi camino entre las sombras 🐾',
    'Alma salvaje, corazón noble 💚',
    'Conectando con mi instinto animal 🔥',
];

export function BioStep({ bio, onBioChange }: BioStepProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center px-6 py-8"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring' }}
                className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/20"
            >
                <Sparkles size={28} className="text-white" />
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-nature-900 font-serif mb-2"
            >
                Cuéntanos sobre ti
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-nature-500 text-sm mb-6 text-center max-w-xs"
            >
                Escribe una bio que represente quién eres. ¡Sé creativo!
            </motion.p>

            {/* Textarea */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="w-full max-w-sm mb-5"
            >
                <div className="relative">
                    <textarea
                        value={bio}
                        onChange={(e) => onBioChange(e.target.value)}
                        maxLength={200}
                        rows={4}
                        placeholder="Cuéntales a los demás algo sobre ti..."
                        className="w-full px-4 py-3 border-2 border-nature-200 rounded-2xl text-sm text-nature-800 placeholder:text-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-400 focus:border-transparent bg-white transition-all resize-none"
                    />
                    <span className="absolute bottom-3 right-4 text-xs text-nature-400">
                        {bio.length}/200
                    </span>
                </div>
            </motion.div>

            {/* Suggestions */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full max-w-sm"
            >
                <p className="text-xs font-bold text-nature-400 uppercase tracking-wider mb-3">
                    💡 Ideas rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                    {BIO_SUGGESTIONS.map((suggestion, i) => (
                        <motion.button
                            key={suggestion}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 + i * 0.08 }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => onBioChange(suggestion)}
                            className={`
                                px-3 py-2 rounded-xl text-xs font-medium border transition-all duration-200
                                ${bio === suggestion
                                    ? 'bg-nature-100 border-nature-400 text-nature-700'
                                    : 'bg-white border-nature-200 text-nature-600 hover:bg-nature-50 hover:border-nature-300'
                                }
                            `}
                        >
                            {suggestion}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
