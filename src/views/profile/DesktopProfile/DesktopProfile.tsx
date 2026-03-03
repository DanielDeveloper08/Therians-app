import { useState } from 'react';
import { MapPin, ChevronRight, Settings, LogOut, Sparkles, Flame, Edit3, X, Save, Eye, EyeOff, Globe, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import type { ProfileContentProps } from '../types';
import { SETTINGS_ITEMS, STATS } from '../profileData';
import { getTraitsForTheriotype, TRAIT_COLORS } from '@/views/memberProfile/memberTraits';

export function DesktopProfile({ user, onLogout, onUpdateProfile }: ProfileContentProps) {
    const traits = getTraitsForTheriotype(user.theriotype || '');
    const [showEditModal, setShowEditModal] = useState(false);
    const [editData, setEditData] = useState({
        username: user.username || '',
        theriotype: user.theriotype || '',
        bio: user.bio || '',
        location: user.location || '',
        isPublic: user.isPublic !== false,
    });

    const handleSaveProfile = () => {
        onUpdateProfile(editData);
        setShowEditModal(false);
    };

    const handleTogglePrivacy = () => {
        const newIsPublic = !editData.isPublic;
        setEditData({ ...editData, isPublic: newIsPublic });
        onUpdateProfile({ isPublic: newIsPublic });
    };

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-nature-200 rounded-3xl overflow-hidden"
            >
                {/* Cover */}
                <div className="h-48 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-nature-600 via-nature-500 to-nature-400" />
                    <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/forest-cover/1200/300')] bg-cover bg-center opacity-30" />
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent" />
                    {/* Animated particles */}
                    <div className="absolute inset-0 overflow-hidden">
                        {[...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1.5 h-1.5 bg-white/30 rounded-full"
                                style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
                                animate={{
                                    y: [0, -20, 0],
                                    opacity: [0.3, 0.8, 0.3],
                                }}
                                transition={{
                                    duration: 3 + i * 0.5,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="px-8 pb-8 -mt-16 relative z-10">
                    <div className="flex items-end gap-6">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                            className="w-32 h-32 rounded-2xl border-4 border-white bg-white shadow-lg overflow-hidden shrink-0"
                        >
                            <img
                                src={user.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user.username}`}
                                alt={user.username}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                        <div className="flex-1 pt-20">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-bold text-nature-900">{user.username}</h2>
                                    {user.theriotype && (
                                        <p className="text-nature-600 font-serif italic text-lg">{user.theriotype}</p>
                                    )}
                                    <div className="flex items-center gap-3 mt-1">
                                        {user.location && (
                                            <p className="text-sm text-nature-500 flex items-center gap-1">
                                                <MapPin size={14} /> {user.location}
                                            </p>
                                        )}
                                        <span className={cn(
                                            "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
                                            editData.isPublic
                                                ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                                                : "bg-amber-50 text-amber-600 border-amber-200"
                                        )}>
                                            {editData.isPublic ? <Globe size={12} /> : <Lock size={12} />}
                                            {editData.isPublic ? 'Público' : 'Privado'}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowEditModal(true)}
                                    className="flex items-center gap-2 bg-nature-100 text-nature-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-nature-200 transition-colors"
                                >
                                    <Edit3 size={16} /> Editar Perfil
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Content Grid */}
            <div className="grid grid-cols-3 gap-6">
                {/* Left Column: Stats + Traits */}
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

                    {/* Traits */}
                    {((user.traits && user.traits.length > 0) || (user.theriotype && traits.length > 0)) && (
                        <>
                            <h3 className="text-lg font-bold text-nature-900 px-1 pt-2 flex items-center gap-2">
                                <Flame size={18} className="text-nature-500" /> Rasgos Therian
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {user.traits && user.traits.length > 0 ? (
                                    user.traits.map((trait, i) => (
                                        <motion.div
                                            key={trait.name}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + i * 0.08 }}
                                            className={cn(
                                                "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium",
                                                trait.color
                                            )}
                                        >
                                            <span>{trait.icon}</span>
                                            <span>{trait.name}</span>
                                        </motion.div>
                                    ))
                                ) : (
                                    traits.map((trait, i) => (
                                        <motion.div
                                            key={trait.label}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + i * 0.08 }}
                                            className={cn(
                                                "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium",
                                                TRAIT_COLORS[i % TRAIT_COLORS.length]
                                            )}
                                        >
                                            {trait.icon}
                                            {trait.label}
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* Center Column: Bio + Spirit Animal */}
                <div className="col-span-1 space-y-4">
                    {/* Bio */}
                    <h3 className="text-lg font-bold text-nature-900 px-1 flex items-center gap-2">
                        <Sparkles size={18} className="text-nature-500" /> Sobre mí
                    </h3>
                    <div className="bg-white border border-nature-200 p-6 rounded-2xl h-fit">
                        <p className="text-sm text-nature-600 leading-relaxed">
                            {user.bio || 'Aún no has escrito tu bio. ¡Cuéntale al mundo quién eres!'}
                        </p>
                    </div>

                    {/* Spirit Animal */}
                    {user.theriotype && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="relative overflow-hidden rounded-2xl p-6 text-white"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-nature-700 via-nature-600 to-nature-500" />
                            <div
                                className="absolute inset-0 bg-cover bg-center opacity-10"
                                style={{ backgroundImage: `url(https://picsum.photos/seed/${user.id}-spirit/800/300)` }}
                            />
                            <div className="relative z-10">
                                <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Espíritu Animal</p>
                                <h3 className="text-xl font-bold font-serif">{user.theriotype}</h3>
                                <p className="text-sm text-white/75 mt-2 leading-relaxed">
                                    Cada therian lleva consigo la esencia de su espíritu animal,
                                    una conexión profunda que define su perspectiva y su camino en este mundo.
                                </p>
                                <div className="flex gap-1.5 mt-4">
                                    {[...Array(5)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="w-2 h-2 bg-white/30 rounded-full"
                                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Right Column: Settings */}
                <div className="col-span-1 space-y-4">
                    <h3 className="text-lg font-bold text-nature-900 px-1">Ajustes</h3>
                    <div className="space-y-2">
                        {/* Privacy Toggle */}
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={handleTogglePrivacy}
                            className="w-full flex items-center gap-3 p-4 bg-white border border-nature-100 rounded-2xl hover:bg-nature-50 hover:border-nature-200 transition-all group"
                        >
                            <div className="text-nature-500 group-hover:text-nature-600 transition-colors">
                                {editData.isPublic ? <Eye size={18} /> : <EyeOff size={18} />}
                            </div>
                            <span className="text-sm font-medium text-nature-700 flex-1 text-left">
                                Perfil {editData.isPublic ? 'Público' : 'Privado'}
                            </span>
                            <div className={cn(
                                "w-11 h-6 rounded-full relative transition-colors",
                                editData.isPublic ? "bg-nature-500" : "bg-nature-300"
                            )}>
                                <div className={cn(
                                    "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all",
                                    editData.isPublic ? "left-[22px]" : "left-0.5"
                                )} />
                            </div>
                        </motion.button>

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

            {/* Edit Profile Modal */}
            <AnimatePresence>
                {showEditModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                        onClick={(e) => e.target === e.currentTarget && setShowEditModal(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="p-6 border-b border-nature-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-nature-900">Editar Perfil</h2>
                                <button onClick={() => setShowEditModal(false)} className="text-nature-400 hover:text-nature-600 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6 space-y-5">
                                <div>
                                    <label className="text-sm font-bold text-nature-700 mb-1.5 block">Nombre de usuario</label>
                                    <input
                                        type="text"
                                        value={editData.username}
                                        onChange={e => setEditData({ ...editData, username: e.target.value })}
                                        className="w-full bg-nature-50 border border-nature-200 rounded-xl px-4 py-3 text-sm text-nature-900 focus:outline-none focus:ring-2 focus:ring-nature-300"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-nature-700 mb-1.5 block">Theriotipo</label>
                                    <input
                                        type="text"
                                        value={editData.theriotype}
                                        onChange={e => setEditData({ ...editData, theriotype: e.target.value })}
                                        placeholder="Ej: Lobo, Zorro, Águila..."
                                        className="w-full bg-nature-50 border border-nature-200 rounded-xl px-4 py-3 text-sm text-nature-900 focus:outline-none focus:ring-2 focus:ring-nature-300 placeholder:text-nature-400"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-nature-700 mb-1.5 block">Biografía</label>
                                    <textarea
                                        value={editData.bio}
                                        onChange={e => setEditData({ ...editData, bio: e.target.value.slice(0, 300) })}
                                        rows={3}
                                        placeholder="Cuéntale al mundo quién eres..."
                                        className="w-full bg-nature-50 border border-nature-200 rounded-xl px-4 py-3 text-sm text-nature-900 focus:outline-none focus:ring-2 focus:ring-nature-300 resize-none placeholder:text-nature-400"
                                    />
                                    <p className="text-xs text-nature-400 text-right mt-1">{editData.bio.length}/300</p>
                                </div>

                                <div>
                                    <label className="text-sm font-bold text-nature-700 mb-1.5 block">Ubicación</label>
                                    <input
                                        type="text"
                                        value={editData.location}
                                        onChange={e => setEditData({ ...editData, location: e.target.value })}
                                        placeholder="Ej: Ciudad de México"
                                        className="w-full bg-nature-50 border border-nature-200 rounded-xl px-4 py-3 text-sm text-nature-900 focus:outline-none focus:ring-2 focus:ring-nature-300 placeholder:text-nature-400"
                                    />
                                </div>

                                {/* Privacy Toggle */}
                                <div className="flex items-center justify-between bg-nature-50 border border-nature-200 rounded-xl px-4 py-3">
                                    <div>
                                        <p className="text-sm font-bold text-nature-700">Perfil {editData.isPublic ? 'Público' : 'Privado'}</p>
                                        <p className="text-xs text-nature-500">
                                            {editData.isPublic ? 'Todos pueden ver tu perfil' : 'Solo tú puedes ver tu perfil'}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setEditData({ ...editData, isPublic: !editData.isPublic })}
                                        className={cn(
                                            "w-11 h-6 rounded-full relative transition-colors",
                                            editData.isPublic ? "bg-nature-500" : "bg-nature-300"
                                        )}
                                    >
                                        <div className={cn(
                                            "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all",
                                            editData.isPublic ? "left-[22px]" : "left-0.5"
                                        )} />
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 border-t border-nature-100 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="px-5 py-2.5 text-sm font-medium text-nature-600 hover:bg-nature-50 rounded-xl transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSaveProfile}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-nature-600 text-white rounded-xl text-sm font-bold hover:bg-nature-700 transition-colors"
                                >
                                    <Save size={16} />
                                    Guardar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
