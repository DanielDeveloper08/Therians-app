import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Send, X, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TherianUser } from '@/types';

const CATEGORIES = [
    { value: 'general', label: 'General', emoji: '🌍' },
    { value: 'experiencias', label: 'Experiencias', emoji: '🐾' },
    { value: 'arte', label: 'Arte', emoji: '🎨' },
];

interface CreatePostWidgetProps {
    user: TherianUser | null;
    isDesktop: boolean;
    onPostCreated: (data: { content: string; imageUrl?: string; category?: string }) => void;
    activeCategory?: string;
}

export function CreatePostWidget({ user, isDesktop, onPostCreated, activeCategory }: CreatePostWidgetProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [content, setContent] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [category, setCategory] = useState(activeCategory || 'general');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setIsExpanded(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePost = () => {
        if (!content.trim() && !imagePreview) return;
        onPostCreated({
            content,
            imageUrl: imagePreview || undefined,
            category
        });
        setContent('');
        setImagePreview(null);
        setIsExpanded(false);
        setCategory(activeCategory || 'general');
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-nature-100 p-4 mb-6 transition-all duration-300">
            <div className="flex gap-3">
                <img
                    src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username || 'Guest'}`}
                    alt="Current user"
                    className="w-10 h-10 rounded-full bg-nature-100 object-cover"
                />
                <div className="flex-1 cursor-text" onClick={() => setIsExpanded(true)}>
                    <input
                        type="text"
                        placeholder="Comparte tu lado salvaje..."
                        className="w-full bg-nature-50 rounded-full px-4 py-2.5 text-sm md:text-base text-nature-900 placeholder:text-nature-500 focus:outline-none focus:ring-1 focus:ring-nature-200"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        {imagePreview && (
                            <div className="relative mt-4">
                                <img src={imagePreview} alt="Preview" className="w-full h-48 md:h-64 object-cover rounded-xl" />
                                <button
                                    onClick={() => setImagePreview(null)}
                                    className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-full hover:bg-black/70 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}
                        {/* Category Selector */}
                        <div className="flex gap-2 mt-3 pl-12">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat.value}
                                    onClick={() => setCategory(cat.value)}
                                    className={cn(
                                        "flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all border",
                                        category === cat.value
                                            ? "bg-nature-600 text-white border-nature-600"
                                            : "bg-nature-50 text-nature-500 border-nature-200 hover:bg-nature-100"
                                    )}
                                >
                                    <span>{cat.emoji}</span> {cat.label}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center justify-between mt-3 pl-12">
                            <div className="flex gap-2">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                />
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="p-2 text-nature-500 hover:text-nature-700 hover:bg-nature-50 rounded-full transition-colors flex items-center justify-center"
                                >
                                    <ImageIcon size={20} />
                                </button>
                                <button className="p-2 text-nature-500 hover:text-nature-700 hover:bg-nature-50 rounded-full transition-colors flex items-center justify-center">
                                    <Smile size={20} />
                                </button>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => {
                                        setIsExpanded(false);
                                        setContent('');
                                        setImagePreview(null);
                                    }}
                                    className="px-4 py-1.5 text-sm font-medium text-nature-600 hover:bg-nature-50 rounded-full transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    disabled={!content.trim() && !imagePreview}
                                    onClick={handlePost}
                                    className="flex items-center gap-1.5 px-5 py-1.5 bg-nature-900 text-white text-sm font-medium rounded-full hover:bg-nature-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send size={16} />
                                    Postear
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
