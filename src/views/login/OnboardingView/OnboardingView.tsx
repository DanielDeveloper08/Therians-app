import { motion, AnimatePresence } from 'motion/react';
import { PawPrint, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

import { FloatingParticles } from '../components/FloatingParticles';
import { MorphingBlob } from '../components/MorphingBlob';
import { ONBOARDING_SLIDES } from './onboardingData';
import { useOnboardingViewModel } from './useOnboardingViewModel';

interface OnboardingViewProps {
    onComplete: () => void;
}

const slideVariants = {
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

export function OnboardingView({ onComplete }: OnboardingViewProps) {
    const vm = useOnboardingViewModel(onComplete);

    return (
        <div
            className={cn(
                'relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-br',
                vm.slide.color,
                'transition-all duration-700',
            )}
        >
            <FloatingParticles />

            {/* Blobs decorativos */}
            <MorphingBlob className="w-72 h-72 bg-white/5 -top-20 -right-20" />
            <MorphingBlob className="w-96 h-96 bg-white/5 -bottom-32 -left-32" />
            <MorphingBlob className="w-48 h-48 bg-white/8 top-1/3 right-10" />

            {/* Header */}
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
                    onClick={vm.skip}
                    className="text-white/60 text-sm font-medium hover:text-white transition-colors px-3 py-1 rounded-full hover:bg-white/10"
                >
                    Omitir
                </button>
            </div>

            {/* Slide content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8 relative z-10">
                <AnimatePresence custom={vm.direction} mode="wait">
                    <motion.div
                        key={vm.currentSlide}
                        custom={vm.direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="flex flex-col items-center"
                    >
                        {/* Icon circle */}
                        <motion.div
                            className={cn(
                                'w-32 h-32 rounded-full flex items-center justify-center mb-8',
                                vm.slide.accent,
                            )}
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
                                {vm.slide.icon}
                            </motion.div>
                        </motion.div>

                        {/* Emoji */}
                        <motion.span
                            className="text-5xl mb-6"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            {vm.slide.emoji}
                        </motion.span>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-white mb-3 font-serif">
                            {vm.slide.title}
                        </h2>

                        {/* Subtitle */}
                        <p className="text-white/70 text-base max-w-xs leading-relaxed">
                            {vm.slide.subtitle}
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
                                idx === vm.currentSlide ? 'bg-white' : 'bg-white/30',
                            )}
                            animate={{ width: idx === vm.currentSlide ? 28 : 8 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        />
                    ))}
                </div>

                {/* Navigation buttons */}
                <div className="flex gap-4 w-full max-w-xs">
                    {vm.currentSlide > 0 && (
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={vm.prevSlide}
                            className="flex-1 py-3.5 rounded-2xl bg-white/10 backdrop-blur text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                        >
                            <ArrowLeft size={18} />
                            Atrás
                        </motion.button>
                    )}
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={vm.nextSlide}
                        className={cn(
                            'flex-1 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all',
                            vm.isLast
                                ? 'bg-white text-nature-800 shadow-lg shadow-white/20'
                                : 'bg-white/20 backdrop-blur text-white hover:bg-white/30',
                        )}
                    >
                        {vm.isLast ? (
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
