import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send, Trash2, Flag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Post } from '@/types';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

const CATEGORY_LABELS: Record<string, { label: string; emoji: string; color: string }> = {
    general: { label: 'General', emoji: '🌍', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    experiencias: { label: 'Experiencias', emoji: '🐾', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    arte: { label: 'Arte', emoji: '🎨', color: 'bg-purple-50 text-purple-600 border-purple-200' },
};

interface PostCardProps {
    post: Post;
    isDesktop: boolean;
    currentUserId?: string;
    onReact?: (postId: string, type: string) => void;
    onComment?: (postId: string, text: string) => void;
    onDelete?: (postId: string) => void;
    onReport?: (postId: string, reason: string) => void;
}

const REPORT_REASONS = [
    'Contenido inapropiado',
    'Spam',
    'Acoso o bullying',
    'Información falsa',
    'Otro'
];

export function PostCard({ post, isDesktop, currentUserId, onReact, onComment, onDelete, onReport }: PostCardProps) {
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [showMenu, setShowMenu] = useState(false);
    const [showReportModal, setShowReportModal] = useState(false);
    const [selectedReason, setSelectedReason] = useState('');

    const hasLiked = currentUserId && post.reactions?.some(r => r.userId === currentUserId && r.type === 'like');
    const isOwner = currentUserId === post.userId;
    const catInfo = CATEGORY_LABELS[post.category] || CATEGORY_LABELS.general;

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (commentText.trim() && onComment) {
            onComment(post.id, commentText.trim());
            setCommentText('');
        }
    };

    const handleReport = () => {
        if (selectedReason && onReport) {
            onReport(post.id, selectedReason);
            setShowReportModal(false);
            setSelectedReason('');
            setShowMenu(false);
        }
    };

    return (
        <>
            <motion.article
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-nature-100 flex flex-col gap-3 transition-colors duration-200 hover:border-nature-200"
            >
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <img
                            src={post.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.username}`}
                            alt={post.username}
                            className="w-10 h-10 rounded-full bg-nature-100 object-cover"
                        />
                        <div>
                            <h4 className="font-bold text-nature-900 text-sm md:text-base">{post.username}</h4>
                            <div className="flex items-center gap-2">
                                <p className="text-xs text-nature-500">
                                    {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true, locale: es })}
                                </p>
                                <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full border", catInfo.color)}>
                                    {catInfo.emoji} {catInfo.label}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="text-nature-400 hover:text-nature-600 transition-colors p-1.5 rounded-full hover:bg-nature-50"
                        >
                            <MoreHorizontal size={20} />
                        </button>

                        <AnimatePresence>
                            {showMenu && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="absolute right-0 top-10 bg-white border border-nature-200 rounded-xl shadow-lg z-20 py-1 min-w-[160px]"
                                >
                                    {isOwner && onDelete && (
                                        <button
                                            onClick={() => { onDelete(post.id); setShowMenu(false); }}
                                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            <Trash2 size={16} /> Eliminar
                                        </button>
                                    )}
                                    {!isOwner && onReport && (
                                        <button
                                            onClick={() => { setShowReportModal(true); setShowMenu(false); }}
                                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-amber-600 hover:bg-amber-50 transition-colors"
                                        >
                                            <Flag size={16} /> Reportar
                                        </button>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {post.content && (
                    <p className="text-sm md:text-base text-nature-700 whitespace-pre-wrap">{post.content}</p>
                )}

                {post.imageUrl && (
                    <div className="rounded-xl overflow-hidden bg-nature-50 mt-2 max-h-[500px]">
                        <img
                            src={post.imageUrl}
                            alt="Post image"
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div className="flex gap-6 mt-3 pt-3 border-t border-nature-50">
                    <button
                        onClick={() => onReact?.(post.id, 'like')}
                        className={cn(
                            "flex items-center gap-1.5 transition-colors font-medium text-sm",
                            hasLiked ? "text-red-500 hover:text-red-600" : "text-nature-500 hover:text-red-500"
                        )}
                    >
                        <Heart size={20} className={cn(hasLiked && "fill-current")} />
                        <span>{post.reactions?.filter(r => r.type === 'like').length || 0}</span>
                    </button>
                    <button
                        onClick={() => setShowComments(!showComments)}
                        className="flex items-center gap-1.5 text-nature-500 hover:text-nature-700 transition-colors font-medium text-sm"
                    >
                        <MessageCircle size={20} className={showComments ? "fill-current text-nature-700" : ""} />
                        <span>{post.comments?.length || 0}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-nature-500 hover:text-nature-700 transition-colors ml-auto p-1 rounded-full hover:bg-nature-50">
                        <Share2 size={18} />
                    </button>
                </div>

                <AnimatePresence>
                    {showComments && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="pt-4 border-t border-nature-50 flex flex-col gap-3 mt-2">
                                {post.comments?.length > 0 ? (
                                    <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                        {post.comments.map(comment => (
                                            <div key={comment.id} className="flex gap-3 text-sm">
                                                <img
                                                    src={comment.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.username}`}
                                                    alt={comment.username}
                                                    className="w-8 h-8 rounded-full bg-nature-100 object-cover shrink-0"
                                                />
                                                <div className="bg-nature-50 rounded-2xl rounded-tl-none px-4 py-2 flex-1 relative group">
                                                    <h5 className="font-bold text-nature-900 mb-0.5">{comment.username}</h5>
                                                    <p className="text-nature-700">{comment.text}</p>
                                                    <span className="text-[10px] text-nature-400 absolute bottom-1 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true, locale: es })}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-nature-500 text-center py-2">No hay comentarios aún. Sé el primero.</p>
                                )}

                                <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-2 items-center">
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser`}
                                        alt="You"
                                        className="w-8 h-8 rounded-full bg-nature-100 object-cover shrink-0"
                                    />
                                    <div className="relative flex-1">
                                        <input
                                            type="text"
                                            placeholder="Escribe un comentario..."
                                            value={commentText}
                                            onChange={(e) => setCommentText(e.target.value)}
                                            className="w-full bg-nature-50 text-sm rounded-full px-4 py-2 pr-10 text-nature-900 placeholder:text-nature-400 focus:outline-none focus:ring-1 focus:ring-nature-200"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!commentText.trim()}
                                            className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-nature-500 hover:text-nature-800 disabled:opacity-50 transition-colors"
                                        >
                                            <Send size={16} />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.article>

            {/* Report Modal */}
            <AnimatePresence>
                {showReportModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                        onClick={(e) => e.target === e.currentTarget && setShowReportModal(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
                        >
                            <div className="p-5 border-b border-nature-100 flex justify-between items-center">
                                <h3 className="font-bold text-nature-900 flex items-center gap-2">
                                    <Flag size={18} className="text-amber-500" />
                                    Reportar publicación
                                </h3>
                                <button onClick={() => setShowReportModal(false)} className="text-nature-400 hover:text-nature-600">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-5 space-y-2">
                                <p className="text-sm text-nature-500 mb-3">¿Por qué reportas esta publicación?</p>
                                {REPORT_REASONS.map(reason => (
                                    <button
                                        key={reason}
                                        onClick={() => setSelectedReason(reason)}
                                        className={cn(
                                            "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all border",
                                            selectedReason === reason
                                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                                : "bg-nature-50 text-nature-600 border-nature-100 hover:bg-nature-100"
                                        )}
                                    >
                                        {reason}
                                    </button>
                                ))}
                            </div>
                            <div className="p-5 border-t border-nature-100 flex justify-end gap-2">
                                <button
                                    onClick={() => setShowReportModal(false)}
                                    className="px-4 py-2 text-sm font-medium text-nature-600 hover:bg-nature-50 rounded-xl"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleReport}
                                    disabled={!selectedReason}
                                    className="px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-bold hover:bg-amber-600 disabled:opacity-50 transition-colors"
                                >
                                    Enviar Reporte
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
