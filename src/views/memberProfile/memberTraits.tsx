import React from 'react';
import { Moon, Footprints, Heart, Wind, Sparkles, Flame, TreePine } from 'lucide-react';

/**
 * Genera traits visuales según el theriotype del miembro.
 */
export function getTraitsForTheriotype(theriotype: string): { icon: React.ReactNode; label: string }[] {
    const lower = theriotype.toLowerCase();
    const traits: { icon: React.ReactNode; label: string }[] = [];

    if (lower.includes('lobo') || lower.includes('wolf')) {
        traits.push({ icon: <Moon size={14} />, label: 'Nocturno' });
        traits.push({ icon: <Footprints size={14} />, label: 'Rastreador' });
        traits.push({ icon: <Heart size={14} />, label: 'Manada leal' });
        traits.push({ icon: <Wind size={14} />, label: 'Aullador' });
    } else if (lower.includes('pantera') || lower.includes('felino') || lower.includes('gato') || lower.includes('jaguar')) {
        traits.push({ icon: <Moon size={14} />, label: 'Sigiloso' });
        traits.push({ icon: <Sparkles size={14} />, label: 'Ágil' });
        traits.push({ icon: <Flame size={14} />, label: 'Independiente' });
        traits.push({ icon: <TreePine size={14} />, label: 'Territorial' });
    } else if (lower.includes('águila') || lower.includes('eagle') || lower.includes('halcón') || lower.includes('ave')) {
        traits.push({ icon: <Wind size={14} />, label: 'Vuelo libre' });
        traits.push({ icon: <Sparkles size={14} />, label: 'Vista aguda' });
        traits.push({ icon: <TreePine size={14} />, label: 'Alturas' });
        traits.push({ icon: <Flame size={14} />, label: 'Velocidad' });
    } else {
        traits.push({ icon: <Sparkles size={14} />, label: 'Espíritu libre' });
        traits.push({ icon: <Heart size={14} />, label: 'Conexión' });
        traits.push({ icon: <TreePine size={14} />, label: 'Naturaleza' });
        traits.push({ icon: <Moon size={14} />, label: 'Instinto' });
    }

    return traits;
}

export const TRAIT_COLORS = [
    'bg-emerald-50 text-emerald-700 border-emerald-200',
    'bg-amber-50 text-amber-700 border-amber-200',
    'bg-sky-50 text-sky-700 border-sky-200',
    'bg-rose-50 text-rose-700 border-rose-200',
];
