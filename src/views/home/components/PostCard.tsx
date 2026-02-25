import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import type { Post } from '@/types';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface PostCardProps {
    post: Post;
    isDesktop: boolean;
}

export function PostCard({ post, isDesktop }: PostCardProps) {
    return (
      <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-nature-100 flex flex-col gap-3"
        >
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <img 
                        src={post.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.username}`} 
                        alt={post.username} 
                        className="w-10 h-10 rounded-full bg-nature-100 object-cover"
                    />
                    <div>
                        <h4 className="font-bold text-nature-900 text-sm">{post.username}</h4>
                        <p className="text-xs text-nature-500">
                            {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true, locale: es })}
                        </p>
                    </div>
                </div>
                <button className="text-nature-400 hover:text-nature-600 transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {post.comment && (
                <p className="text-sm text-nature-700">{post.comment}</p>
            )}

            {post.imageUrl && (
                <div className="rounded-xl overflow-hidden bg-nature-50 mt-1 max-h-96">
                    <img 
                        src={post.imageUrl} 
                        alt="Post image" 
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            <div className="flex gap-4 mt-2 pt-3 border-t border-nature-50">
                <button className="flex items-center gap-1.5 text-nature-500 hover:text-red-500 transition-colors">
                    <Heart size={18} />
                    <span className="text-xs font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-nature-500 hover:text-nature-700 transition-colors">
                    <MessageCircle size={18} />
                    <span className="text-xs font-medium">0</span>
                </button>
                <button className="flex items-center gap-1.5 text-nature-500 hover:text-nature-700 transition-colors ml-auto">
                    <Share2 size={18} />
                </button>
            </div>
        </motion.article>
    );
}
