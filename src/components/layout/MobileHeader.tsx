import React from 'react';
import { Bell, Search, PawPrint, Plus } from 'lucide-react';
import type { TabId } from '@/types';

interface MobileHeaderProps {
    onTabChange: (tab: TabId) => void;
}

export function MobileHeader({ onTabChange }: MobileHeaderProps) {
    return (
        <header className="px-6 pt-8 pb-4 bg-white/80 backdrop-blur-md sticky top-0 z-10 flex justify-between items-center border-b border-nature-100">
            <div>
                <h1 className="text-2xl font-bold text-nature-900 flex items-center gap-2">
                    <PawPrint className="text-nature-600" size={24} />
                    TherianWild
                </h1>
                <p className="text-xs text-nature-500 font-medium uppercase tracking-widest">Conecta con tu instinto</p>
            </div>
            <div className="flex gap-3">
                <button 
                  onClick={() => onTabChange('create-post')}
                  className="p-2 rounded-full bg-nature-900 text-white shadow-sm hover:bg-nature-800 transition-colors"
                >
                    <Plus size={20} />
                </button>
                <button className="p-2 rounded-full bg-nature-100 text-nature-700">
                    <Search size={20} />
                </button>
            </div>
        </header>
    );
}
