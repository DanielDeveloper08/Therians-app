import React from 'react';
import {
    MapPin,
    ChevronRight,
    Plus,
    Settings,
    Shield,
    BellRing,
    MapPinned,
    HelpCircle,
    LogOut,
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { TherianUser } from '@/types';

interface ProfileViewProps {
    user: TherianUser;
    isDesktop: boolean;
    onLogout: () => void;
}

const SETTINGS_ITEMS = [
    { label: 'Privacidad', icon: <Shield size={18} /> },
    { label: 'Notificaciones', icon: <BellRing size={18} /> },
    { label: 'Ubicación', icon: <MapPinned size={18} /> },
    { label: 'Ayuda', icon: <HelpCircle size={18} /> },
];

const STATS = [
    { value: '12', label: 'Manadas', color: 'from-nature-500 to-nature-600' },
    { value: '48', label: 'Eventos', color: 'from-nature-400 to-nature-500' },
    { value: '1.2k', label: 'Aullidos', color: 'from-nature-600 to-nature-700' },
];

function DesktopProfile({ user, onLogout }: { user: TherianUser; onLogout: () => void }) {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-nature-200 rounded-3xl overflow-hidden"
            >
                {/* Cover */}
                <div className="h-48 bg-gradient-to-br from-nature-600 via-nature-500 to-nature-400 relative">
                    <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/forest-cover/1200/300')] bg-cover bg-center opacity-30" />
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                {/* Info */}
                <div className="px-8 pb-8 -mt-16 relative z-10">
                    <div className="flex items-end gap-6">
                        <div className="w-32 h-32 rounded-2xl border-4 border-white bg-white shadow-lg overflow-hidden shrink-0">
                            <img src={user.avatar} className="w-full h-full object-cover" alt="avatar" />
                        </div>
                        <div className="flex-1 pt-20">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-bold text-nature-900">{user.username}</h2>
                                    <p className="text-nature-600 font-serif italic text-lg">{user.theriotype}</p>
                                    <p className="text-sm text-nature-500 flex items-center gap-1 mt-1">
                                        <MapPin size={14} /> {user.location}
                                    </p>
                                </div>
                                <button className="flex items-center gap-2 bg-nature-100 text-nature-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-nature-200 transition-colors">
                                    <Settings size={16} /> Editar Perfil
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Stats & Bio Grid */}
            <div className="grid grid-cols-3 gap-6">
                {/* Stats */}
                <div className="col-span-1 space-y-4">
                    <h3 className="text-lg font-bold text-nature-900 px-1">Estadísticas</h3>
                    {STATS.map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={cn("bg-gradient-to-r text-white p-5 rounded-2xl", stat.color)}
                        >
                            <p className="text-3xl font-bold">{stat.value}</p>
                            <p className="text-xs font-bold uppercase tracking-wider text-white/70">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Bio */}
                <div className="col-span-1 space-y-4">
                    <h3 className="text-lg font-bold text-nature-900 px-1">Sobre mí</h3>
                    <div className="bg-white border border-nature-200 p-6 rounded-2xl h-fit">
                        <p className="text-sm text-nature-600 leading-relaxed">{user.bio}</p>
                    </div>
                </div>

                {/* Settings */}
                <div className="col-span-1 space-y-4">
                    <h3 className="text-lg font-bold text-nature-900 px-1">Ajustes</h3>
                    <div className="space-y-2">
                        {SETTINGS_ITEMS.map((item, idx) => (
                            <motion.button
                                key={item.label}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                className="w-full flex items-center gap-3 p-4 bg-white border border-nature-100 rounded-2xl hover:bg-nature-50 hover:border-nature-200 transition-all group"
                            >
                                <div className="text-nature-500 group-hover:text-nature-600 transition-colors">{item.icon}</div>
                                <span className="text-sm font-medium text-nature-700 flex-1 text-left">{item.label}</span>
                                <ChevronRight size={18} className="text-nature-300 group-hover:text-nature-500 transition-colors" />
                            </motion.button>
                        ))}
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            onClick={onLogout}
                            className="w-full flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl hover:bg-red-100 transition-all group mt-4"
                        >
                            <LogOut size={18} className="text-red-400" />
                            <span className="text-sm font-medium text-red-600 flex-1 text-left">Cerrar Sesión</span>
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function MobileProfile({ user, onLogout }: { user: TherianUser; onLogout: () => void }) {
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

export function ProfileView({ user, isDesktop, onLogout }: ProfileViewProps) {
    if (isDesktop) {
        return <DesktopProfile user={user} onLogout={onLogout} />;
    }
    return <MobileProfile user={user} onLogout={onLogout} />;
}
