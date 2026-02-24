import { motion } from 'motion/react';
import { MapPin, Navigation, Globe } from 'lucide-react';

interface LocationStepProps {
    location: string;
    onLocationChange: (value: string) => void;
    onRequestLocation: () => void;
}

const POPULAR_LOCATIONS = [
    '🇪🇸 España',
    '🇲🇽 México',
    '🇦🇷 Argentina',
    '🇨🇴 Colombia',
    '🇨🇱 Chile',
    '🇵🇪 Perú',
    '🇺🇸 USA',
    '🇧🇷 Brasil',
];

export function LocationStep({ location, onLocationChange, onRequestLocation }: LocationStepProps) {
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
                className="w-16 h-16 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20"
            >
                <Globe size={28} className="text-white" />
            </motion.div>

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-nature-900 font-serif mb-2"
            >
                ¿Dónde habitas?
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-nature-500 text-sm mb-6 text-center max-w-xs"
            >
                Encuentra manadas cercanas a tu territorio. Puedes usar tu ubicación o escribirla.
            </motion.p>

            {/* Auto-detect button */}
            <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onRequestLocation}
                className="w-full max-w-sm flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-sky-50 to-sky-100 border-2 border-sky-200 rounded-2xl mb-4 hover:border-sky-400 transition-all group"
            >
                <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                    <Navigation size={18} className="text-white" />
                </div>
                <div className="text-left flex-1">
                    <p className="text-sm font-bold text-sky-700">Detectar mi ubicación</p>
                    <p className="text-xs text-sky-500">Usa GPS para encontrarte</p>
                </div>
            </motion.button>

            {/* Divider */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 w-full max-w-sm mb-4"
            >
                <div className="flex-1 h-px bg-nature-200" />
                <span className="text-xs text-nature-400 font-medium">o escribe</span>
                <div className="flex-1 h-px bg-nature-200" />
            </motion.div>

            {/* Manual input */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="w-full max-w-sm mb-6"
            >
                <div className="relative">
                    <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                    <input
                        type="text"
                        placeholder="Ciudad, País"
                        value={location}
                        onChange={(e) => onLocationChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-3.5 border-2 border-nature-200 rounded-2xl text-sm text-nature-800 placeholder:text-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-400 focus:border-transparent bg-white transition-all"
                    />
                </div>
            </motion.div>

            {/* Popular locations */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="w-full max-w-sm"
            >
                <p className="text-xs font-bold text-nature-400 uppercase tracking-wider mb-3">
                    🌍 Ubicaciones populares
                </p>
                <div className="flex flex-wrap gap-2">
                    {POPULAR_LOCATIONS.map((loc, i) => (
                        <motion.button
                            key={loc}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + i * 0.06 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onLocationChange(loc)}
                            className={`
                                px-3.5 py-2 rounded-xl text-xs font-medium border transition-all duration-200
                                ${location === loc
                                    ? 'bg-sky-100 border-sky-400 text-sky-700'
                                    : 'bg-white border-nature-200 text-nature-600 hover:bg-nature-50 hover:border-nature-300'
                                }
                            `}
                        >
                            {loc}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
