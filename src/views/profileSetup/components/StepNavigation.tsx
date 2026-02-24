import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { SETUP_STEPS } from '../types';
import type { SetupStep } from '../types';

interface StepNavigationProps {
    currentStep: SetupStep;
    currentIndex: number;
    progress: number;
    canGoNext: boolean;
    onBack: () => void;
    onNext: () => void;
    onSkip: () => void;
}

const STEP_LABELS: Record<SetupStep, string> = {
    welcome: 'Bienvenida',
    avatar: 'Tu Avatar',
    theriotype: 'Tu Theriotype',
    traits: 'Tus Rasgos',
    bio: 'Sobre Ti',
    location: 'Ubicación',
    complete: '¡Listo!',
};

export function StepNavigation({
    currentStep,
    currentIndex,
    progress,
    canGoNext,
    onBack,
    onNext,
    onSkip,
}: StepNavigationProps) {
    const showNav = currentStep !== 'welcome' && currentStep !== 'complete';

    if (!showNav) return null;

    return (
        <div className="px-6 pt-4 pb-2">
            {/* Top bar: Back + Skip */}
            <div className="flex items-center justify-between mb-4">
                <motion.button
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onBack}
                    className="flex items-center gap-1 text-sm text-nature-500 hover:text-nature-700 transition-colors font-medium"
                >
                    <ChevronLeft size={18} />
                    Atrás
                </motion.button>

                <span className="text-xs font-bold text-nature-400 uppercase tracking-wider">
                    {STEP_LABELS[currentStep]}
                </span>

                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={onSkip}
                    className="text-sm text-nature-400 hover:text-nature-600 transition-colors font-medium"
                >
                    Saltar
                </motion.button>
            </div>

            {/* Progress bar */}
            <div className="relative h-1.5 bg-nature-100 rounded-full overflow-hidden">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-nature-500 to-nature-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
                {/* Shimmer effect */}
                <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    style={{ width: `${progress * 100}%` }}
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
            </div>

            {/* Step indicators */}
            <div className="flex justify-between mt-3 px-2">
                {SETUP_STEPS.filter((s) => s !== 'welcome' && s !== 'complete').map((step, i) => {
                    const stepIndex = SETUP_STEPS.indexOf(step);
                    const isActive = stepIndex === currentIndex;
                    const isDone = stepIndex < currentIndex;

                    return (
                        <div key={step} className="flex flex-col items-center gap-1">
                            <motion.div
                                className={`
                                    w-2.5 h-2.5 rounded-full transition-all duration-300
                                    ${isDone ? 'bg-nature-600' : isActive ? 'bg-nature-500 ring-4 ring-nature-200' : 'bg-nature-200'}
                                `}
                                animate={isActive ? { scale: [1, 1.3, 1] } : {}}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Continue button */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
            >
                <motion.button
                    whileHover={{ scale: canGoNext ? 1.02 : 1 }}
                    whileTap={{ scale: canGoNext ? 0.98 : 1 }}
                    onClick={onNext}
                    disabled={!canGoNext}
                    className={`
                        w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-300
                        ${canGoNext
                            ? 'bg-gradient-to-r from-nature-600 to-nature-700 text-white shadow-lg shadow-nature-600/25 hover:shadow-xl'
                            : 'bg-nature-100 text-nature-400 cursor-not-allowed'
                        }
                    `}
                >
                    Continuar
                </motion.button>
            </motion.div>
        </div>
    );
}
