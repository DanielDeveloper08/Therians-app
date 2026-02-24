import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Flame, Sparkles, Moon, TreePine, Heart, Wind, Footprints, Droplets } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TraitData } from '../types';

interface TraitsStepProps {
    traits: TraitData[];
    onChange: (traits: TraitData[]) => void;
}

const PREDEFINED_TRAITS = [
    { name: 'Nocturno', icon: '🌙', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { name: 'Aullador', icon: '🗣️', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { name: 'Sigiloso', icon: '🐾', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Ágil', icon: '⚡', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Vuelo Libre', icon: '🦅', color: 'bg-sky-50 text-sky-700 border-sky-200' },
    { name: 'Vista Aguda', icon: '👁️', color: 'bg-sky-50 text-sky-700 border-sky-200' },
    { name: 'Espíritu Libre', icon: '✨', color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { name: 'Naturaleza', icon: '🌲', color: 'bg-rose-50 text-rose-700 border-rose-200' },
];

const COLORS = [
    { label: 'Esmeralda', value: 'bg-emerald-50 text-emerald-700 border-emerald-200', raw: 'bg-emerald-500' },
    { label: 'Ámbar', value: 'bg-amber-50 text-amber-700 border-amber-200', raw: 'bg-amber-500' },
    { label: 'Cielo', value: 'bg-sky-50 text-sky-700 border-sky-200', raw: 'bg-sky-500' },
    { label: 'Rosa', value: 'bg-rose-50 text-rose-700 border-rose-200', raw: 'bg-rose-500' },
    { label: 'Violeta', value: 'bg-violet-50 text-violet-700 border-violet-200', raw: 'bg-violet-500' },
    { label: 'Gris', value: 'bg-slate-50 text-slate-700 border-slate-200', raw: 'bg-slate-500' },
];

const EMOJIS = ['✨', '🔥', '🐾', '🍃', '💧', '🌙', '🦴', '🌸', '⚡', '👁️'];

export function TraitsStep({ traits, onChange }: TraitsStepProps) {
    const [isAddingCustom, setIsAddingCustom] = useState(false);
    const [customName, setCustomName] = useState('');
    const [customIcon, setCustomIcon] = useState('✨');
    const [customColor, setCustomColor] = useState(COLORS[0].value);

    const togglePredefined = (trait: { name: string; icon: string; color: string }) => {
        const exists = traits.find(t => t.name === trait.name);
        if (exists) {
            onChange(traits.filter(t => t.name !== trait.name));
        } else {
            if (traits.length >= 6) return; // limit to 6 traits
            onChange([...traits, trait]);
        }
    };

    const handleAddCustom = () => {
        if (!customName.trim() || traits.length >= 6) return;

        onChange([...traits, {
            name: customName.trim(),
            icon: customIcon,
            color: customColor
        }]);

        setCustomName('');
        setIsAddingCustom(false);
    };

    const handleRemoveTrait = (nameToRemove: string) => {
        onChange(traits.filter(t => t.name !== nameToRemove));
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="card-wild space-y-6"
        >
            <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-nature-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="text-nature-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-nature-900">Tus Rasgos</h2>
                <p className="text-nature-600 text-sm">
                    ¿Qué características te definen mejor? (Máximo 6)
                </p>
            </div>

            {/* Selected Traits */}
            <div className="min-h-[100px] border-2 border-dashed border-nature-200 rounded-2xl p-4 transition-colors flex flex-wrap gap-2 items-start content-start">
                <AnimatePresence>
                    {traits.map(trait => (
                        <motion.div
                            key={trait.name}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className={cn(
                                "flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium",
                                trait.color
                            )}
                        >
                            <span>{trait.icon}</span>
                            <span>{trait.name}</span>
                            <button
                                onClick={() => handleRemoveTrait(trait.name)}
                                className="ml-1 opacity-60 hover:opacity-100 transition-opacity"
                            >
                                <X size={14} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {traits.length === 0 && (
                    <p className="text-nature-400 text-sm w-full text-center mt-6">
                        Aún no has seleccionado ningún rasgo
                    </p>
                )}
            </div>

            {/* Controls */}
            {!isAddingCustom ? (
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-sm font-bold text-nature-800">Sugerencias</h3>
                        <button
                            onClick={() => setIsAddingCustom(true)}
                            disabled={traits.length >= 6}
                            className="text-xs flex items-center gap-1 text-nature-600 hover:text-nature-800 transition-colors disabled:opacity-50"
                        >
                            <Plus size={14} />
                            Crear propio
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {PREDEFINED_TRAITS.map(trait => {
                            const isSelected = traits.some(t => t.name === trait.name);
                            return (
                                <button
                                    key={trait.name}
                                    onClick={() => togglePredefined(trait)}
                                    disabled={!isSelected && traits.length >= 6}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all text-left",
                                        isSelected ? trait.color : "bg-white text-nature-600 border-nature-200 hover:border-nature-300",
                                        (!isSelected && traits.length >= 6) && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    <span>{trait.icon}</span>
                                    <span>{trait.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-4 bg-nature-50 rounded-2xl border border-nature-100 space-y-4"
                >
                    <div className="flex justify-between items-center">
                        <h3 className="text-sm font-bold text-nature-800">Nuevo Rasgo</h3>
                        <button
                            onClick={() => setIsAddingCustom(false)}
                            className="text-nature-400 hover:text-nature-600"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {/* Name Input */}
                        <div>
                            <label className="text-xs font-bold text-nature-600 mb-1 block">Nombre</label>
                            <input
                                type="text"
                                value={customName}
                                onChange={(e) => setCustomName(e.target.value)}
                                placeholder="Ej: Espíritu Viajero"
                                maxLength={20}
                                className="w-full px-4 py-2 bg-white border border-nature-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 text-sm"
                            />
                        </div>

                        {/* Icon Selection */}
                        <div>
                            <label className="text-xs font-bold text-nature-600 mb-1 block">Icono</label>
                            <div className="flex flex-wrap gap-2">
                                {EMOJIS.map(emoji => (
                                    <button
                                        key={emoji}
                                        onClick={() => setCustomIcon(emoji)}
                                        className={cn(
                                            "w-10 h-10 rounded-xl bg-white border text-lg transition-all",
                                            customIcon === emoji
                                                ? "border-nature-500 shadow-sm"
                                                : "border-nature-200 hover:border-nature-300"
                                        )}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color Selection */}
                        <div>
                            <label className="text-xs font-bold text-nature-600 mb-1 block">Color</label>
                            <div className="flex flex-wrap gap-2">
                                {COLORS.map(color => (
                                    <button
                                        key={color.label}
                                        onClick={() => setCustomColor(color.value)}
                                        className={cn(
                                            "w-8 h-8 rounded-full transition-all border-2",
                                            color.raw,
                                            customColor === color.value
                                                ? "border-white ring-2 ring-nature-400 shadow-md"
                                                : "border-transparent opacity-80 hover:opacity-100"
                                        )}
                                        title={color.label}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Add Button */}
                        <div className="pt-2">
                            <button
                                onClick={handleAddCustom}
                                disabled={!customName.trim()}
                                className="w-full py-2 bg-nature-800 text-white rounded-xl text-sm font-bold hover:bg-nature-900 transition-colors disabled:opacity-50"
                            >
                                Añadir Rasgo
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

        </motion.div>
    );
}
