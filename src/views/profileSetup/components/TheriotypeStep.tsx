import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Pencil } from 'lucide-react';
import { THERIOTYPE_OPTIONS } from '../types';

interface TheriotypeSteProps {
    theriotype: string;
    customTheriotype: string;
    onSelectTheriotype: (value: string) => void;
    onCustomChange: (value: string) => void;
}

export function TheriotypeStep({ theriotype, customTheriotype, onSelectTheriotype, onCustomChange }: TheriotypeSteProps) {
    const [showCustom, setShowCustom] = useState(false);
    const [search, setSearch] = useState('');

    const filteredOptions = THERIOTYPE_OPTIONS.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center px-6 py-8"
        >
            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-2xl font-bold text-nature-900 font-serif mb-2"
            >
                ¿Cuál es tu theriotype?
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-nature-500 text-sm mb-6 text-center max-w-xs"
            >
                El animal con el que te identificas profundamente. Elige uno o escribe el tuyo.
            </motion.p>

            {/* Search bar */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="w-full max-w-sm mb-5"
            >
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                    <input
                        type="text"
                        placeholder="Buscar animal..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-nature-200 rounded-2xl text-sm text-nature-800 placeholder:text-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-400 focus:border-transparent bg-white transition-all"
                    />
                </div>
            </motion.div>

            {/* Options grid */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-sm mb-5 max-h-[40vh] overflow-y-auto no-scrollbar pr-1">
                {filteredOptions.map((opt, i) => (
                    <motion.button
                        key={opt.value}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.04 }}
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            onSelectTheriotype(opt.value);
                            onCustomChange('');
                            setShowCustom(false);
                        }}
                        className={`
                            flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200
                            ${theriotype === opt.value
                                ? 'border-nature-600 bg-nature-50 shadow-lg shadow-nature-500/20'
                                : 'border-nature-200 bg-white hover:border-nature-400 hover:bg-nature-50/50'
                            }
                        `}
                    >
                        <span className="text-3xl">{opt.emoji}</span>
                        <span className={`text-xs font-bold ${theriotype === opt.value ? 'text-nature-700' : 'text-nature-600'}`}>
                            {opt.label}
                        </span>
                    </motion.button>
                ))}
            </div>

            {/* Custom theriotype */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full max-w-sm"
            >
                {!showCustom ? (
                    <button
                        onClick={() => {
                            setShowCustom(true);
                            onSelectTheriotype('');
                        }}
                        className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-nature-500 hover:text-nature-700 transition-colors"
                    >
                        <Pencil size={14} />
                        Mi theriotype no está en la lista
                    </button>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                    >
                        <input
                            type="text"
                            placeholder="Escribe tu theriotype personalizado..."
                            value={customTheriotype}
                            onChange={(e) => onCustomChange(e.target.value)}
                            autoFocus
                            className="w-full px-4 py-3 border-2 border-nature-400 rounded-2xl text-sm text-nature-800 placeholder:text-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-transparent bg-white transition-all"
                        />
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
}
