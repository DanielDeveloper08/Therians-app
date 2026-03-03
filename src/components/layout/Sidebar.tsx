import React from 'react';
import { Users, Calendar, User, Plus, Compass, PawPrint, BookOpen, Shield } from 'lucide-react';
import { SidebarNavItem } from '@/components/ui/SidebarNavItem';
import { CURRENT_USER } from '@/constants';
import type { TabId } from '@/types';

interface SidebarProps {
    activeTab: TabId;
    onTabChange: (tab: TabId) => void;
    isAdmin?: boolean;
}

export function Sidebar({ activeTab, onTabChange, isAdmin }: SidebarProps) {
    return (
        <aside className="desktop-sidebar">
            {/* Logo */}
            <div className="px-6 pt-8 pb-6 border-b border-nature-100">
                <h1 className="text-2xl font-bold text-nature-900 flex items-center gap-2">
                    <PawPrint className="text-nature-600" size={24} />
                    TherianWild
                </h1>
                <p className="text-[10px] text-nature-500 font-medium uppercase tracking-widest mt-1">Conecta con tu instinto</p>
            </div>

            {/* User Mini-Profile */}
            <div className="px-5 py-5 border-b border-nature-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-nature-200 overflow-hidden shrink-0">
                        <img src={CURRENT_USER.avatar} className="w-full h-full object-cover" alt="avatar" />
                    </div>
                    <div className="min-w-0">
                        <p className="font-bold text-sm text-nature-900 truncate">{CURRENT_USER.username}</p>
                        <p className="text-[11px] text-nature-500 truncate">{CURRENT_USER.theriotype}</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 space-y-1">
                <SidebarNavItem active={activeTab === 'home'} onClick={() => onTabChange('home')} icon={<Compass size={20} />} label="Explorar" />
                <SidebarNavItem active={activeTab === 'diary'} onClick={() => onTabChange('diary')} icon={<BookOpen size={20} />} label="Diario" />
                <SidebarNavItem active={activeTab === 'packs'} onClick={() => onTabChange('packs')} icon={<Users size={20} />} label="Manadas" />
                <SidebarNavItem active={activeTab === 'events'} onClick={() => onTabChange('events')} icon={<Calendar size={20} />} label="Eventos" />
                <SidebarNavItem active={activeTab === 'profile'} onClick={() => onTabChange('profile')} icon={<User size={20} />} label="Mi Perfil" />
                {isAdmin && (
                    <SidebarNavItem active={activeTab === 'admin'} onClick={() => onTabChange('admin')} icon={<Shield size={20} />} label="Admin" />
                )}
            </nav>

            {/* Create Button */}
            <div className="px-5 pb-6">
                <button
                    onClick={() => onTabChange('create-post')}
                    className="w-full flex items-center justify-center gap-2 bg-nature-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-nature-700 transition-colors shadow-lg shadow-nature-600/20"
                >
                    <Plus size={18} />
                    Crear nuevo
                </button>
            </div>
        </aside>
    );
}
