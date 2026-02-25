import React from 'react';
import { Bell, Search, Plus } from 'lucide-react';
import { CURRENT_USER } from '@/constants';
import type { TabId, Pack } from '@/types';

interface DesktopHeaderProps {
    activeTab: TabId;
    packsCount: number;
    eventsCount: number;
    selectedPack: Pack | null;
    onTabChange: (tab: TabId) => void;
}

const TAB_TITLES: Record<TabId, string> = {
    login: 'Login',
    home: 'Explorar',
    packs: 'Manadas',
    events: 'Eventos',
    profile: 'Mi Perfil',
    chat: 'Chat',
    'pack-members': 'Miembros',
    'member-profile': 'Perfil de Miembro',
    'create-post': 'Nuevo Post',
};

export function DesktopHeader({ activeTab, packsCount, eventsCount, selectedPack, onTabChange }: DesktopHeaderProps) {
    const title = activeTab === 'chat' ? (selectedPack?.name || 'Chat') : TAB_TITLES[activeTab];

    const getSubtitle = (): string => {
        switch (activeTab) {
            case 'home': return 'Descubre eventos y manadas cerca de ti';
            case 'packs': return `${packsCount} manadas disponibles`;
            case 'events': return `${eventsCount} eventos próximos`;
            case 'profile': return `@${CURRENT_USER.username}`;
            case 'chat': return 'Chat de manada en tiempo real';
            case 'create-post': return 'Comparte lo que piensas';
            default: return '';
        }
    };

    return (
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-nature-100 px-8 py-4 flex justify-between items-center">
            <div>
                <h2 className="text-xl font-bold text-nature-900">{title}</h2>
                <p className="text-xs text-nature-500">{getSubtitle()}</p>
            </div>
            <div className="flex gap-3">
                <button 
                  onClick={() => onTabChange('create-post')}
                  className="px-4 py-2 font-bold rounded-xl bg-nature-900 text-white hover:bg-nature-800 transition-colors flex items-center gap-2"
                >
                    <Plus size={20} />
                    <span>Crear Post</span>
                </button>
                <button className="p-2.5 rounded-xl bg-nature-50 text-nature-600 hover:bg-nature-100 transition-colors">
                    <Bell size={20} />
                </button>
                <button className="p-2.5 rounded-xl bg-nature-50 text-nature-600 hover:bg-nature-100 transition-colors">
                    <Search size={20} />
                </button>
            </div>
        </header>
    );
}
