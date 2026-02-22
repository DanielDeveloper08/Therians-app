import React from 'react';
import {
    Shield,
    BellRing,
    MapPinned,
    HelpCircle,
} from 'lucide-react';

export const SETTINGS_ITEMS = [
    { label: 'Privacidad', icon: <Shield size={18} /> },
    { label: 'Notificaciones', icon: <BellRing size={18} /> },
    { label: 'Ubicación', icon: <MapPinned size={18} /> },
    { label: 'Ayuda', icon: <HelpCircle size={18} /> },
];

export const STATS = [
    { value: '12', label: 'Manadas', color: 'from-nature-500 to-nature-600' },
    { value: '48', label: 'Eventos', color: 'from-nature-400 to-nature-500' },
    { value: '1.2k', label: 'Aullidos', color: 'from-nature-600 to-nature-700' },
];
