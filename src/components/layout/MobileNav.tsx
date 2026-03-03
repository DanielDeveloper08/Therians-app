import React from 'react';
import { Users, Calendar, User, Plus, Compass, BookOpen } from 'lucide-react';
import { NavButton } from '@/components/ui/NavButton';
import type { TabId } from '@/types';

interface MobileNavProps {
    activeTab: TabId;
    onTabChange: (tab: TabId) => void;
}

export function MobileNav({ activeTab, onTabChange }: MobileNavProps) {
    return (
        <nav className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-nature-100 px-4 py-3 flex justify-between items-center z-20">
            <NavButton active={activeTab === 'home'} onClick={() => onTabChange('home')} icon={<Compass size={22} />} label="Explorar" />
            <NavButton active={activeTab === 'diary'} onClick={() => onTabChange('diary')} icon={<BookOpen size={22} />} label="Diario" />
            <div className="relative -top-6">
                <button
                    onClick={() => onTabChange('create-post')}
                    className="w-14 h-14 bg-nature-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-nature-600/40 active:scale-95 transition-transform"
                >
                    <Plus size={32} />
                </button>
            </div>
            <NavButton active={activeTab === 'events'} onClick={() => onTabChange('events')} icon={<Calendar size={22} />} label="Eventos" />
            <NavButton active={activeTab === 'profile'} onClick={() => onTabChange('profile')} icon={<User size={22} />} label="Perfil" />
        </nav>
    );
}
