import { ChevronRight, Plus, LogOut } from 'lucide-react';
import type { ProfileContentProps } from '../types';
import { SETTINGS_ITEMS, STATS } from '../profileData';

export function MobileProfile({ user, onLogout }: ProfileContentProps) {
    return (
        <div className="space-y-8">
            <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-nature-200 p-1">
                        <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="avatar" />
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 bg-nature-600 text-white rounded-full border-4 border-white">
                        <Plus size={16} />
                    </button>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-nature-900">{user.username}</h2>
                    <p className="text-nature-600 font-serif italic">{user.theriotype}</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {STATS.map((stat) => (
                    <div key={stat.label} className="bg-nature-50 p-3 rounded-2xl text-center">
                        <p className="text-lg font-bold text-nature-900">{stat.value}</p>
                        <p className="text-[10px] text-nature-500 font-bold uppercase">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold text-nature-900">Sobre mí</h3>
                <p className="text-sm text-nature-600 leading-relaxed bg-nature-50 p-4 rounded-2xl">
                    {user.bio}
                </p>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold text-nature-900">Ajustes</h3>
                <div className="space-y-2">
                    {SETTINGS_ITEMS.map(item => (
                        <button key={item.label} className="w-full flex justify-between items-center p-4 bg-white border border-nature-100 rounded-2xl">
                            <span className="text-sm font-medium text-nature-700">{item.label}</span>
                            <ChevronRight size={18} className="text-nature-300" />
                        </button>
                    ))}
                    <button
                        onClick={onLogout}
                        className="w-full flex justify-between items-center p-4 bg-red-50 border border-red-100 rounded-2xl hover:bg-red-100 transition-all mt-2"
                    >
                        <span className="text-sm font-medium text-red-600 flex items-center gap-2">
                            <LogOut size={18} className="text-red-400" />
                            Cerrar Sesión
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
