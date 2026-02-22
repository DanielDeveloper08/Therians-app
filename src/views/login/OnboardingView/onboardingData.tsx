import React from 'react';
import { PawPrint, TreePine, Moon, Mountain } from 'lucide-react';

export interface OnboardingSlide {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    color: string;
    accent: string;
    emoji: string;
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
    {
        icon: <PawPrint size={56} />,
        title: 'Despierta tu instinto',
        subtitle: 'Conecta con tu verdadero ser interior y descubre tu theriotype.',
        color: 'from-nature-600 to-nature-800',
        accent: 'bg-nature-400/20',
        emoji: '🐺',
    },
    {
        icon: <TreePine size={56} />,
        title: 'Encuentra tu manada',
        subtitle: 'Únete a packs de therians que comparten tu espíritu animal.',
        color: 'from-nature-700 to-nature-900',
        accent: 'bg-nature-500/20',
        emoji: '🌲',
    },
    {
        icon: <Moon size={56} />,
        title: 'Eventos bajo la luna',
        subtitle: 'Participa en reuniones y eventos exclusivos para la comunidad.',
        color: 'from-nature-500 to-nature-700',
        accent: 'bg-nature-300/20',
        emoji: '🌙',
    },
    {
        icon: <Mountain size={56} />,
        title: 'Explora lo salvaje',
        subtitle: 'Comparte experiencias, aúlla junto a los tuyos y sé libre.',
        color: 'from-nature-600 to-nature-950',
        accent: 'bg-nature-400/20',
        emoji: '🏔️',
    },
];
