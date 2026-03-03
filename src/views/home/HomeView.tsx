import { ChevronRight, Sparkles, CalendarDays, Users, MessageSquare, Hash } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { HomeViewProps } from './types';
import { WelcomeBanner } from './components/WelcomeBanner';
import { EventCard } from './components/EventCard';
import { PackCard } from './components/PackCard';
import { PostCard } from './components/PostCard';
import { CreatePostWidget } from './components/CreatePostWidget';

const CATEGORIES = [
    { value: 'all', label: 'Todos', emoji: '✨' },
    { value: 'general', label: 'General', emoji: '🌍' },
    { value: 'experiencias', label: 'Experiencias', emoji: '🐾' },
    { value: 'arte', label: 'Arte', emoji: '🎨' },
];

/**
 * HomeView — Vista principal de la aplicación.
 */
export function HomeView({
    user, events, packs, posts, onJoinEvent, isDesktop, onPostCreated,
    onComment, onReact, onDeletePost, onReportPost, activeCategory, onCategoryChange
}: HomeViewProps) {
    return (
        <div className="space-y-8">
            {/* Welcome Banner - Desktop Only */}
            {isDesktop && (
                <WelcomeBanner eventsCount={events.length} packsCount={packs.length} />
            )}

            {/* Posts Feed Section */}
            <section>
                <div className="flex justify-between items-end mb-4">
                    <h2 className={cn("font-bold text-nature-900 flex items-center gap-2", isDesktop ? "text-2xl" : "text-xl")}>
                        <Sparkles className="text-nature-600" />
                        Comunidad
                    </h2>
                </div>

                {/* Category Filters */}
                <div className="flex gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.value}
                            onClick={() => onCategoryChange(cat.value)}
                            className={cn(
                                "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
                                activeCategory === cat.value
                                    ? "bg-nature-600 text-white border-nature-600 shadow-sm"
                                    : "bg-white text-nature-600 border-nature-200 hover:bg-nature-50 hover:border-nature-300"
                            )}
                        >
                            <span>{cat.emoji}</span>
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="max-w-2xl mx-auto md:mx-0">
                    <CreatePostWidget
                        user={user}
                        isDesktop={isDesktop}
                        onPostCreated={onPostCreated}
                        activeCategory={activeCategory === 'all' ? 'general' : activeCategory}
                    />

                    {posts && posts.length > 0 ? (
                        <div className="flex flex-col gap-4">
                            {posts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    isDesktop={isDesktop}
                                    currentUserId={user?.id}
                                    onComment={onComment}
                                    onReact={onReact}
                                    onDelete={onDeletePost}
                                    onReport={onReportPost}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-nature-50/50 border border-nature-200 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center max-w-2xl">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-nature-100">
                                <MessageSquare className="text-nature-400" size={24} />
                            </div>
                            <h3 className="text-nature-900 font-bold mb-1">El silencio reina aquí</h3>
                            <p className="text-nature-500 text-sm">No hay posts todavía. ¡Anímate y comparte algo salvaje con la manada!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Events Section */}
            <section>
                <div className="flex justify-between items-end mb-4">
                    <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-xl")}>Eventos Cercanos</h2>
                    <button className="text-nature-600 text-sm font-bold flex items-center gap-1 hover:text-nature-700 transition-colors">Ver todos <ChevronRight size={16} /></button>
                </div>
                {events && events.length > 0 ? (
                    <div className={cn(
                        isDesktop
                            ? "desktop-events-grid"
                            : "flex gap-4 overflow-x-auto pb-4 no-scrollbar"
                    )}>
                        {events.map((event, idx) => (
                            <EventCard
                                event={event}
                                index={idx}
                                isDesktop={isDesktop}
                                onJoinEvent={onJoinEvent}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-nature-50/50 border border-nature-200 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-nature-100">
                            <CalendarDays className="text-nature-400" size={24} />
                        </div>
                        <h3 className="text-nature-900 font-bold mb-1">Sin eventos a la vista</h3>
                        <p className="text-nature-500 text-sm">Pronto aparecerán nuevas aventuras en tu zona.</p>
                    </div>
                )}
            </section>

            {/* Packs Section */}
            <section>
                <div className="flex justify-between items-end mb-4">
                    <h2 className={cn("font-bold text-nature-900", isDesktop ? "text-2xl" : "text-xl")}>Manadas Sugeridas</h2>
                    <button className="text-nature-600 text-sm font-bold flex items-center gap-1 hover:text-nature-700 transition-colors">Ver todas <ChevronRight size={16} /></button>
                </div>
                {packs && packs.length > 0 ? (
                    <div className={cn(isDesktop ? "desktop-packs-grid" : "space-y-4")}>
                        {packs.slice(0, isDesktop ? 4 : 3).map((pack, idx) => (
                            <PackCard
                                pack={pack}
                                index={idx}
                                isDesktop={isDesktop}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-nature-50/50 border border-nature-200 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-nature-100">
                            <Users className="text-nature-400" size={24} />
                        </div>
                        <h3 className="text-nature-900 font-bold mb-1">Explora en solitario por ahora</h3>
                        <p className="text-nature-500 text-sm">Aún no hay manadas sugeridas para ti en este momento.</p>
                    </div>
                )}
            </section>
        </div>
    );
}
