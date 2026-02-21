import React, { useState, useEffect, useCallback } from 'react';
import {
    PawPrint,
    Eye,
    EyeOff,
    Mail,
    Lock,
    User,
    ArrowRight,
    ArrowLeft,
    Sparkles,
    TreePine,
    Mountain,
    Moon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

/* ─────────────────── TYPES ─────────────────── */
type AuthMode = 'onboarding' | 'login' | 'register' | 'recover';

interface LoginViewProps {
    onLogin: (user: { username: string; email: string }) => void;
}

/* ─────────────────── ONBOARDING DATA ─────────────────── */
const ONBOARDING_SLIDES = [
    {
        icon: <PawPrint size={56} />,
        title: 'Despierta tu instinto',
        subtitle: 'Conecta con tu verdadero ser interior y descubre tu theriotype.',
        color: 'from-nature-600 to-nature-800',
        accent: 'bg-nature-400/20',
        emoji: '🐺',
    },
    {
        icon: <TreePine size={56} />,
        title: 'Encuentra tu manada',
        subtitle: 'Únete a packs de therians que comparten tu espíritu animal.',
        color: 'from-nature-700 to-nature-900',
        accent: 'bg-nature-500/20',
        emoji: '🌲',
    },
    {
        icon: <Moon size={56} />,
        title: 'Eventos bajo la luna',
        subtitle: 'Participa en reuniones y eventos exclusivos para la comunidad.',
        color: 'from-nature-500 to-nature-700',
        accent: 'bg-nature-300/20',
        emoji: '🌙',
    },
    {
        icon: <Mountain size={56} />,
        title: 'Explora lo salvaje',
        subtitle: 'Comparte experiencias, aúlla junto a los tuyos y sé libre.',
        color: 'from-nature-600 to-nature-950',
        accent: 'bg-nature-400/20',
        emoji: '🏔️',
    },
];

/* ─────────────────── FLOATING PARTICLES ─────────────────── */
function FloatingParticles() {
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 10 + 8,
        delay: Math.random() * 5,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-white/10"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}% `,
                        top: `${p.y}% `,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, Math.random() * 20 - 10, 0],
                        opacity: [0.2, 0.6, 0.2],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
}

/* ─────────────────── MORPHING BLOB ─────────────────── */
function MorphingBlob({ className }: { className?: string }) {
    return (
        <motion.div
            className={cn('absolute rounded-full blur-3xl', className)}
            animate={{
                borderRadius: [
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                    '30% 60% 70% 40% / 50% 60% 30% 60%',
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                ],
                scale: [1, 1.1, 1],
            }}
            transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
}

/* ─────────────────── ONBOARDING SCREEN ─────────────────── */
function OnboardingScreen({
    onComplete,
}: {
    onComplete: () => void;
}) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1);

    const nextSlide = useCallback(() => {
        if (currentSlide < ONBOARDING_SLIDES.length - 1) {
            setDirection(1);
            setCurrentSlide((c) => c + 1);
        } else {
            onComplete();
        }
    }, [currentSlide, onComplete]);

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setDirection(-1);
            setCurrentSlide((c) => c - 1);
        }
    }, [currentSlide]);

    // Auto-advance timer
    useEffect(() => {
        if (currentSlide >= ONBOARDING_SLIDES.length - 1) return;
        const timer = setTimeout(() => {
            setDirection(1);
            setCurrentSlide((c) => c + 1);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentSlide]);

    const slide = ONBOARDING_SLIDES[currentSlide];
    const isLast = currentSlide === ONBOARDING_SLIDES.length - 1;

    const variants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 300 : -300,
            opacity: 0,
            scale: 0.8,
        }),
        center: { x: 0, opacity: 1, scale: 1 },
        exit: (dir: number) => ({
            x: dir < 0 ? 300 : -300,
            opacity: 0,
            scale: 0.8,
        }),
    };

    return (
        <div className={cn('relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-br', slide.color, 'transition-all duration-700')}>
            <FloatingParticles />

            {/* Blobs decorativos */}
            <MorphingBlob className="w-72 h-72 bg-white/5 -top-20 -right-20" />
            <MorphingBlob className="w-96 h-96 bg-white/5 -bottom-32 -left-32" />
            <MorphingBlob className="w-48 h-48 bg-white/8 top-1/3 right-10" />

            {/* Skip */}
            <div className="relative z-10 flex justify-between items-center p-6">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-white/80"
                >
                    <PawPrint size={20} />
                    <span className="text-sm font-bold tracking-wider">THERIANWILD</span>
                </motion.div>
                <button
                    onClick={onComplete}
                    className="text-white/60 text-sm font-medium hover:text-white transition-colors px-3 py-1 rounded-full hover:bg-white/10"
                >
                    Omitir
                </button>
            </div>

            {/* Slide content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8 relative z-10">
                <AnimatePresence custom={direction} mode="wait">
                    <motion.div
                        key={currentSlide}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="flex flex-col items-center"
                    >
                        {/* Icon circle */}
                        <motion.div
                            className={cn('w-32 h-32 rounded-full flex items-center justify-center mb-8', slide.accent)}
                            animate={{
                                boxShadow: [
                                    '0 0 0 0 rgba(255,255,255,0.1)',
                                    '0 0 0 20px rgba(255,255,255,0)',
                                    '0 0 0 0 rgba(255,255,255,0.1)',
                                ],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <motion.div
                                className="text-white"
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                {slide.icon}
                            </motion.div>
                        </motion.div>

                        {/* Emoji */}
                        <motion.span
                            className="text-5xl mb-6"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            {slide.emoji}
                        </motion.span>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-white mb-3 font-serif">
                            {slide.title}
                        </h2>

                        {/* Subtitle */}
                        <p className="text-white/70 text-base max-w-xs leading-relaxed">
                            {slide.subtitle}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom controls */}
            <div className="relative z-10 p-8 flex flex-col items-center gap-6">
                {/* Dots */}
                <div className="flex gap-2">
                    {ONBOARDING_SLIDES.map((_, idx) => (
                        <motion.div
                            key={idx}
                            className={cn(
                                'h-2 rounded-full transition-colors duration-300',
                                idx === currentSlide ? 'bg-white' : 'bg-white/30',
                            )}
                            animate={{ width: idx === currentSlide ? 28 : 8 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        />
                    ))}
                </div>

                {/* Navigation buttons */}
                <div className="flex gap-4 w-full max-w-xs">
                    {currentSlide > 0 && (
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={prevSlide}
                            className="flex-1 py-3.5 rounded-2xl bg-white/10 backdrop-blur text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                        >
                            <ArrowLeft size={18} />
                            Atrás
                        </motion.button>
                    )}
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={nextSlide}
                        className={cn(
                            'flex-1 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all',
                            isLast
                                ? 'bg-white text-nature-800 shadow-lg shadow-white/20'
                                : 'bg-white/20 backdrop-blur text-white hover:bg-white/30',
                        )}
                    >
                        {isLast ? (
                            <>
                                <Sparkles size={18} />
                                ¡Comenzar!
                            </>
                        ) : (
                            <>
                                Siguiente
                                <ArrowRight size={18} />
                            </>
                        )}
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────── AUTH FORMS ─────────────────── */
export function LoginView({ onLogin }: LoginViewProps) {
    const [mode, setMode] = useState<AuthMode>('onboarding');
    const [showPassword, setShowPassword] = useState(false);

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [recoverEmail, setRecoverEmail] = useState('');
    const [recoverSent, setRecoverSent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1200));
        setIsSubmitting(false);
        onLogin({ username: email.split('@')[0], email });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password || !username) return;
        setIsSubmitting(true);
        await new Promise((r) => setTimeout(r, 1200));
        setIsSubmitting(false);
        onLogin({ username, email });
    };

    const handleRecover = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!recoverEmail) return;
        setIsSubmitting(true);
        await new Promise((r) => setTimeout(r, 1200));
        setIsSubmitting(false);
        setRecoverSent(true);
    };

    if (mode === 'onboarding') {
        return <OnboardingScreen onComplete={() => setMode('login')} />;
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-nature-50 via-nature-100 to-nature-200 py-4">
            {/* Background decorations */}
            <MorphingBlob className="w-[500px] h-[500px] bg-nature-300/20 -top-40 -right-40" />
            <MorphingBlob className="w-[400px] h-[400px] bg-nature-400/15 -bottom-32 -left-40" />
            <MorphingBlob className="w-[300px] h-[300px] bg-nature-500/10 top-1/2 left-1/4" />

            {/* Subtle particle overlay */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-nature-400/10"
                        style={{
                            width: Math.random() * 6 + 3,
                            height: Math.random() * 6 + 3,
                            left: `${Math.random() * 100}% `,
                            top: `${Math.random() * 100}% `,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.3, 0.7, 0.3],
                        }}
                        transition={{
                            duration: Math.random() * 6 + 4,
                            delay: Math.random() * 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative z-10 w-full max-w-md mx-6"
            >
                {/* Logo header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-8"
                >
                    <motion.div
                        className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-nature-600 to-nature-800 rounded-3xl flex items-center justify-center shadow-xl shadow-nature-600/30"
                        animate={{
                            rotate: [0, 3, -3, 0],
                            boxShadow: [
                                '0 20px 40px rgba(104, 116, 72, 0.3)',
                                '0 25px 50px rgba(104, 116, 72, 0.5)',
                                '0 20px 40px rgba(104, 116, 72, 0.3)',
                            ],
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <PawPrint className="text-white" size={36} />
                    </motion.div>
                    <h1 className="text-3xl font-bold text-nature-900 font-serif">TherianWild</h1>
                    <p className="text-nature-500 text-sm mt-1 tracking-wide">Conecta con tu instinto</p>
                </motion.div>

                {/* Glass Card */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-nature-400/10 border border-white/50 overflow-hidden">
                    {/* Tab switch (Login / Register) */}
                    {(mode === 'login' || mode === 'register') && (
                        <div className="flex border-b border-nature-100">
                            <button
                                onClick={() => setMode('login')}
                                className={cn(
                                    'flex-1 py-4 text-sm font-bold transition-all relative',
                                    mode === 'login' ? 'text-nature-800' : 'text-nature-400 hover:text-nature-600',
                                )}
                            >
                                Iniciar Sesión
                                {mode === 'login' && (
                                    <motion.div
                                        layoutId="auth-tab"
                                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-nature-500 to-nature-700 rounded-full"
                                    />
                                )}
                            </button>
                            <button
                                onClick={() => setMode('register')}
                                className={cn(
                                    'flex-1 py-4 text-sm font-bold transition-all relative',
                                    mode === 'register' ? 'text-nature-800' : 'text-nature-400 hover:text-nature-600',
                                )}
                            >
                                Registrarse
                                {mode === 'register' && (
                                    <motion.div
                                        layoutId="auth-tab"
                                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-nature-500 to-nature-700 rounded-full"
                                    />
                                )}
                            </button>
                        </div>
                    )}

                    <div className="p-8">
                        <AnimatePresence mode="wait">
                            {/* ── LOGIN FORM ── */}
                            {mode === 'login' && (
                                <motion.form
                                    key="login"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.25 }}
                                    onSubmit={handleLogin}
                                    className="space-y-5"
                                >
                                    <div>
                                        <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                            Correo electrónico
                                        </label>
                                        <div className="relative">
                                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                            <input
                                                id="login-email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="tu@email.com"
                                                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                            Contraseña
                                        </label>
                                        <div className="relative">
                                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                            <input
                                                id="login-password"
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-nature-400 hover:text-nature-600 transition-colors"
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Forgot password */}
                                    <div className="text-right">
                                        <button
                                            type="button"
                                            onClick={() => setMode('recover')}
                                            className="text-xs text-nature-500 hover:text-nature-700 font-medium transition-colors"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </button>
                                    </div>

                                    {/* Submit */}
                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={cn(
                                            'w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all shadow-lg',
                                            isSubmitting
                                                ? 'bg-nature-400 cursor-not-allowed shadow-nature-400/20'
                                                : 'bg-gradient-to-r from-nature-600 to-nature-700 hover:from-nature-700 hover:to-nature-800 shadow-nature-600/30',
                                        )}
                                    >
                                        {isSubmitting ? (
                                            <motion.div
                                                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            />
                                        ) : (
                                            <>
                                                <PawPrint size={18} />
                                                Entrar a la manada
                                            </>
                                        )}
                                    </motion.button>

                                    {/* Divider */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 h-px bg-nature-200" />
                                        <span className="text-xs text-nature-400 font-medium">o continúa con</span>
                                        <div className="flex-1 h-px bg-nature-200" />
                                    </div>

                                    {/* Social buttons */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <motion.button
                                            type="button"
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="py-3 rounded-2xl bg-nature-50 border border-nature-200 text-nature-700 text-sm font-bold flex items-center justify-center gap-2 hover:bg-nature-100 transition-colors"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                                            Google
                                        </motion.button>
                                        <motion.button
                                            type="button"
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="py-3 rounded-2xl bg-nature-50 border border-nature-200 text-nature-700 text-sm font-bold flex items-center justify-center gap-2 hover:bg-nature-100 transition-colors"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                                            GitHub
                                        </motion.button>
                                    </div>
                                </motion.form>
                            )}

                            {/* ── REGISTER FORM ── */}
                            {mode === 'register' && (
                                <motion.form
                                    key="register"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.25 }}
                                    onSubmit={handleRegister}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                            Nombre de usuario
                                        </label>
                                        <div className="relative">
                                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                            <input
                                                id="register-username"
                                                type="text"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                                placeholder="LoboAlpha"
                                                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                            Correo electrónico
                                        </label>
                                        <div className="relative">
                                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                            <input
                                                id="register-email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="tu@email.com"
                                                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                            Contraseña
                                        </label>
                                        <div className="relative">
                                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                            <input
                                                id="register-password"
                                                type={showPassword ? 'text' : 'password'}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Mín. 8 caracteres"
                                                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-nature-400 hover:text-nature-600 transition-colors"
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                        {/* Password strength indicator */}
                                        {password.length > 0 && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="mt-2"
                                            >
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4].map((level) => (
                                                        <div
                                                            key={level}
                                                            className={cn(
                                                                'h-1 flex-1 rounded-full transition-colors duration-300',
                                                                password.length >= level * 3
                                                                    ? level <= 1 ? 'bg-red-400'
                                                                        : level <= 2 ? 'bg-amber-400'
                                                                            : level <= 3 ? 'bg-nature-400'
                                                                                : 'bg-nature-600'
                                                                    : 'bg-nature-200',
                                                            )}
                                                        />
                                                    ))}
                                                </div>
                                                <p className="text-[10px] text-nature-500 mt-1">
                                                    {password.length < 4 ? 'Débil' : password.length < 7 ? 'Regular' : password.length < 10 ? 'Fuerte' : 'Muy fuerte'} 💪
                                                </p>
                                            </motion.div>
                                        )}
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={cn(
                                            'w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all shadow-lg mt-2',
                                            isSubmitting
                                                ? 'bg-nature-400 cursor-not-allowed shadow-nature-400/20'
                                                : 'bg-gradient-to-r from-nature-600 to-nature-700 hover:from-nature-700 hover:to-nature-800 shadow-nature-600/30',
                                        )}
                                    >
                                        {isSubmitting ? (
                                            <motion.div
                                                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            />
                                        ) : (
                                            <>
                                                <Sparkles size={18} />
                                                Crear cuenta
                                            </>
                                        )}
                                    </motion.button>
                                </motion.form>
                            )}

                            {/* ── RECOVER FORM ── */}
                            {mode === 'recover' && (
                                <motion.div
                                    key="recover"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {/* Back button */}
                                    <button
                                        onClick={() => { setMode('login'); setRecoverSent(false); }}
                                        className="flex items-center gap-1 text-nature-500 hover:text-nature-700 font-medium text-sm mb-6 transition-colors"
                                    >
                                        <ArrowLeft size={16} />
                                        Volver al inicio de sesión
                                    </button>

                                    {!recoverSent ? (
                                        <form onSubmit={handleRecover} className="space-y-5">
                                            <div className="text-center mb-6">
                                                <motion.div
                                                    className="w-16 h-16 mx-auto mb-4 bg-nature-100 rounded-full flex items-center justify-center"
                                                    animate={{ rotate: [0, 10, -10, 0] }}
                                                    transition={{ duration: 3, repeat: Infinity }}
                                                >
                                                    <Lock size={28} className="text-nature-600" />
                                                </motion.div>
                                                <h3 className="text-xl font-bold text-nature-900 font-serif">
                                                    Recupera tu acceso
                                                </h3>
                                                <p className="text-sm text-nature-500 mt-1">
                                                    Ingresa tu correo y te enviaremos las instrucciones para restablecer tu contraseña.
                                                </p>
                                            </div>

                                            <div>
                                                <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                                                    Correo electrónico
                                                </label>
                                                <div className="relative">
                                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400" />
                                                    <input
                                                        id="recover-email"
                                                        type="email"
                                                        value={recoverEmail}
                                                        onChange={(e) => setRecoverEmail(e.target.value)}
                                                        placeholder="tu@email.com"
                                                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all"
                                                    />
                                                </div>
                                            </div>

                                            <motion.button
                                                type="submit"
                                                disabled={isSubmitting}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className={cn(
                                                    'w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all shadow-lg',
                                                    isSubmitting
                                                        ? 'bg-nature-400 cursor-not-allowed shadow-nature-400/20'
                                                        : 'bg-gradient-to-r from-nature-600 to-nature-700 hover:from-nature-700 hover:to-nature-800 shadow-nature-600/30',
                                                )}
                                            >
                                                {isSubmitting ? (
                                                    <motion.div
                                                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                                        animate={{ rotate: 360 }}
                                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                                    />
                                                ) : (
                                                    <>
                                                        <Mail size={18} />
                                                        Enviar instrucciones
                                                    </>
                                                )}
                                            </motion.button>
                                        </form>
                                    ) : (
                                        /* ── RECOVER SUCCESS ── */
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-4"
                                        >
                                            <motion.div
                                                className="w-20 h-20 mx-auto mb-6 bg-nature-100 rounded-full flex items-center justify-center"
                                                animate={{
                                                    boxShadow: [
                                                        '0 0 0 0 rgba(134, 148, 95, 0.2)',
                                                        '0 0 0 15px rgba(134, 148, 95, 0)',
                                                        '0 0 0 0 rgba(134, 148, 95, 0.2)',
                                                    ],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            >
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                                                >
                                                    <Mail size={32} className="text-nature-600" />
                                                </motion.div>
                                            </motion.div>
                                            <h3 className="text-xl font-bold text-nature-900 font-serif mb-2">
                                                ¡Correo enviado! 📧
                                            </h3>
                                            <p className="text-sm text-nature-500 mb-6 leading-relaxed">
                                                Hemos enviado las instrucciones de recuperación a{' '}
                                                <span className="font-bold text-nature-700">{recoverEmail}</span>.
                                                <br />
                                                Revisa tu bandeja de entrada.
                                            </p>
                                            <button
                                                onClick={() => { setMode('login'); setRecoverSent(false); }}
                                                className="text-nature-600 font-bold text-sm hover:text-nature-700 transition-colors flex items-center gap-1 mx-auto"
                                            >
                                                <ArrowLeft size={16} />
                                                Volver al inicio de sesión
                                            </button>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Footer */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-xs text-nature-400 mt-6"
                >
                    Al continuar, aceptas nuestros{' '}
                    <a href="#" className="text-nature-600 hover:underline">
                        Términos
                    </a>{' '}
                    y{' '}
                    <a href="#" className="text-nature-600 hover:underline">
                        Privacidad
                    </a>
                    .
                </motion.p>
            </motion.div>
        </div>
    );
}
