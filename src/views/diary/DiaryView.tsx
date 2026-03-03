import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Plus, Edit3, Trash2, X, Save, Sparkles, Moon, Sun, Cloud, Heart, Flame, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DiaryService } from '@/services/diary.service';
import type { DiaryEntry, TherianUser } from '@/types';
import { formatDistanceToNow, format } from 'date-fns';
import { es } from 'date-fns/locale';

interface DiaryViewProps {
    user: TherianUser;
    isDesktop: boolean;
}

const MOOD_OPTIONS = [
    { value: 'peaceful', label: 'En paz', icon: <Moon size={16} />, color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { value: 'energetic', label: 'Energético', icon: <Flame size={16} />, color: 'bg-orange-50 text-orange-600 border-orange-200' },
    { value: 'happy', label: 'Feliz', icon: <Sun size={16} />, color: 'bg-yellow-50 text-yellow-600 border-yellow-200' },
    { value: 'contemplative', label: 'Pensativo', icon: <Cloud size={16} />, color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { value: 'connected', label: 'Conectado', icon: <Heart size={16} />, color: 'bg-pink-50 text-pink-600 border-pink-200' },
    { value: 'wild', label: 'Salvaje', icon: <Sparkles size={16} />, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
];

export function DiaryView({ user, isDesktop }: DiaryViewProps) {
    const [entries, setEntries] = useState<DiaryEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showEditor, setShowEditor] = useState(false);
    const [editingEntry, setEditingEntry] = useState<DiaryEntry | null>(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [mood, setMood] = useState('');
    const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

    const loadEntries = useCallback(async () => {
        try {
            const data = await DiaryService.getEntries(user.id);
            setEntries(data);
        } catch (e) {
            console.error('Error loading diary entries:', e);
        } finally {
            setIsLoading(false);
        }
    }, [user.id]);

    useEffect(() => {
        loadEntries();
    }, [loadEntries]);

    const handleSave = async () => {
        if (!content.trim()) return;

        try {
            if (editingEntry) {
                const updated = await DiaryService.updateEntry(editingEntry.id, {
                    userId: user.id,
                    content,
                    title,
                    mood
                });
                setEntries(prev => prev.map(e => e.id === updated.id ? updated : e));
            } else {
                const created = await DiaryService.createEntry({
                    userId: user.id,
                    content,
                    title,
                    mood
                });
                setEntries(prev => [created, ...prev]);
            }
            resetEditor();
        } catch (e) {
            console.error('Error saving diary entry:', e);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await DiaryService.deleteEntry(id, user.id);
            setEntries(prev => prev.filter(e => e.id !== id));
        } catch (e) {
            console.error('Error deleting diary entry:', e);
        }
    };

    const handleEdit = (entry: DiaryEntry) => {
        setEditingEntry(entry);
        setTitle(entry.title || '');
        setContent(entry.content);
        setMood(entry.mood || '');
        setShowEditor(true);
    };

    const resetEditor = () => {
        setShowEditor(false);
        setEditingEntry(null);
        setTitle('');
        setContent('');
        setMood('');
    };

    const getMoodInfo = (moodValue: string) => MOOD_OPTIONS.find(m => m.value === moodValue);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-3 border-nature-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className={cn("space-y-6", isDesktop ? "max-w-3xl mx-auto" : "")}>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center"
            >
                <div>
                    <h1 className={cn("font-bold text-nature-900 flex items-center gap-2", isDesktop ? "text-3xl" : "text-2xl")}>
                        <BookOpen className="text-nature-600" size={isDesktop ? 28 : 24} />
                        Mi Diario
                    </h1>
                    <p className="text-nature-500 text-sm mt-1">Tu espacio privado para reflexionar</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { resetEditor(); setShowEditor(true); }}
                    className="flex items-center gap-2 bg-nature-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-nature-700 transition-colors shadow-sm"
                >
                    <Plus size={18} />
                    Nueva Entrada
                </motion.button>
            </motion.div>

            {/* Editor Modal */}
            <AnimatePresence>
                {showEditor && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                        onClick={(e) => e.target === e.currentTarget && resetEditor()}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className={cn("bg-white rounded-3xl shadow-2xl w-full overflow-hidden", isDesktop ? "max-w-2xl" : "max-w-lg")}
                        >
                            <div className="p-6 border-b border-nature-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-nature-900">
                                    {editingEntry ? 'Editar Entrada' : 'Nueva Entrada'}
                                </h2>
                                <button onClick={resetEditor} className="text-nature-400 hover:text-nature-600 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <input
                                    type="text"
                                    placeholder="Título (opcional)"
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    className="w-full text-lg font-bold text-nature-900 bg-transparent border-none outline-none placeholder:text-nature-300"
                                />

                                <textarea
                                    placeholder="¿Qué sientes hoy? Escribe libremente..."
                                    value={content}
                                    onChange={e => setContent(e.target.value)}
                                    rows={8}
                                    className="w-full text-nature-700 bg-nature-50/50 rounded-2xl p-4 border border-nature-100 outline-none focus:border-nature-300 resize-none text-sm leading-relaxed placeholder:text-nature-400"
                                />

                                {/* Mood Selector */}
                                <div>
                                    <p className="text-sm font-medium text-nature-600 mb-2">¿Cómo te sientes?</p>
                                    <div className="flex flex-wrap gap-2">
                                        {MOOD_OPTIONS.map(m => (
                                            <button
                                                key={m.value}
                                                onClick={() => setMood(mood === m.value ? '' : m.value)}
                                                className={cn(
                                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                                                    mood === m.value ? m.color : "bg-nature-50 text-nature-500 border-nature-200 hover:bg-nature-100"
                                                )}
                                            >
                                                {m.icon}
                                                {m.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t border-nature-100 flex justify-end gap-3">
                                <button
                                    onClick={resetEditor}
                                    className="px-5 py-2.5 text-sm font-medium text-nature-600 hover:bg-nature-50 rounded-xl transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSave}
                                    disabled={!content.trim()}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-nature-600 text-white rounded-xl text-sm font-bold hover:bg-nature-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Save size={16} />
                                    Guardar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Entries List */}
            {entries.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-nature-50/50 border border-nature-200 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center"
                >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-nature-100">
                        <BookOpen className="text-nature-400" size={28} />
                    </div>
                    <h3 className="text-nature-900 font-bold text-lg mb-2">Tu diario está vacío</h3>
                    <p className="text-nature-500 text-sm max-w-sm">
                        Comienza a escribir tus pensamientos, experiencias y reflexiones. Solo tú puedes verlos.
                    </p>
                </motion.div>
            ) : (
                <div className="space-y-4">
                    {entries.map((entry, idx) => {
                        const moodInfo = getMoodInfo(entry.mood);
                        const isExpanded = expandedEntry === entry.id;
                        return (
                            <motion.div
                                key={entry.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-white rounded-2xl border border-nature-100 overflow-hidden shadow-sm hover:shadow-md transition-all"
                            >
                                <div
                                    className="p-5 cursor-pointer"
                                    onClick={() => setExpandedEntry(isExpanded ? null : entry.id)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                {moodInfo && (
                                                    <span className={cn("flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border", moodInfo.color)}>
                                                        {moodInfo.icon}
                                                        {moodInfo.label}
                                                    </span>
                                                )}
                                                <span className="text-xs text-nature-400">
                                                    {format(new Date(entry.createdAt), "d 'de' MMMM, yyyy", { locale: es })}
                                                </span>
                                            </div>
                                            {entry.title && (
                                                <h3 className="text-lg font-bold text-nature-900 mt-2">{entry.title}</h3>
                                            )}
                                            <p className={cn(
                                                "text-sm text-nature-600 mt-1 leading-relaxed",
                                                !isExpanded && "line-clamp-2"
                                            )}>
                                                {entry.content}
                                            </p>
                                        </div>
                                        <ChevronDown
                                            size={20}
                                            className={cn(
                                                "text-nature-400 transition-transform shrink-0 ml-3",
                                                isExpanded && "rotate-180"
                                            )}
                                        />
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="border-t border-nature-50 px-5 py-3 flex justify-between items-center bg-nature-50/30"
                                        >
                                            <span className="text-xs text-nature-400">
                                                Editado {formatDistanceToNow(new Date(entry.updatedAt), { addSuffix: true, locale: es })}
                                            </span>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleEdit(entry); }}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-nature-600 hover:bg-nature-100 rounded-lg transition-colors"
                                                >
                                                    <Edit3 size={14} /> Editar
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleDelete(entry.id); }}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={14} /> Eliminar
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
