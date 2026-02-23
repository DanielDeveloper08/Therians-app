import { motion, AnimatePresence } from 'motion/react';
import { useProfileSetupViewModel } from './useProfileSetupViewModel';
import type { ProfileSetupViewProps } from './types';

// Steps
import { WelcomeStep } from './components/WelcomeStep';
import { AvatarStep } from './components/AvatarStep';
import { TheriotypeStep } from './components/TheriotypeStep';
import { TraitsStep } from './components/TraitsStep';
import { BioStep } from './components/BioStep';
import { LocationStep } from './components/LocationStep';
import { CompleteStep } from './components/CompleteStep';
import { StepNavigation } from './components/StepNavigation';

/**
 * ProfileSetupView — Flujo paso a paso estilo Tinder para configurar perfil.
 *
 * Se muestra después del login si el perfil no está completo.
 * Pasos: Welcome → Avatar → Theriotype → Rasgos → Bio → Ubicación → ¡Listo!
 */
export function ProfileSetupView({ username, onComplete, onSkip }: ProfileSetupViewProps) {
    const vm = useProfileSetupViewModel();

    const handleComplete = () => {
        onComplete(vm.getProfileData());
    };

    const renderStep = () => {
        switch (vm.currentStep) {
            case 'welcome':
                return (
                    <motion.div key="welcome">
                        <WelcomeStep username={username} onNext={vm.goNext} />
                    </motion.div>
                );
            case 'avatar':
                return (
                    <motion.div key="avatar">
                        <AvatarStep
                            avatar={vm.avatar}
                            onAvatarChange={vm.setAvatar}
                        />
                    </motion.div>
                );
            case 'theriotype':
                return (
                    <motion.div key="theriotype">
                        <TheriotypeStep
                            theriotype={vm.theriotype}
                            customTheriotype={vm.customTheriotype}
                            onSelectTheriotype={vm.setTheriotype}
                            onCustomChange={vm.setCustomTheriotype}
                        />
                    </motion.div>
                );
            case 'traits':
                return (
                    <motion.div key="traits">
                        <TraitsStep
                            traits={vm.traits}
                            onChange={vm.setTraits}
                        />
                    </motion.div>
                );
            case 'bio':
                return (
                    <motion.div key="bio">
                        <BioStep
                            bio={vm.bio}
                            onBioChange={vm.setBio}
                        />
                    </motion.div>
                );
            case 'location':
                return (
                    <motion.div key="location">
                        <LocationStep
                            location={vm.location}
                            onLocationChange={vm.setLocation}
                            onRequestLocation={vm.requestLocation}
                        />
                    </motion.div>
                );
            case 'complete':
                return (
                    <motion.div key="complete">
                        <CompleteStep
                            profileData={vm.getProfileData()}
                            onComplete={handleComplete}
                        />
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-nature-50 via-white to-nature-50 flex flex-col">
            {/* Navigation */}
            <StepNavigation
                currentStep={vm.currentStep}
                currentIndex={vm.currentIndex}
                progress={vm.progress}
                canGoNext={vm.canGoNext()}
                onBack={vm.goBack}
                onNext={vm.goNext}
                onSkip={onSkip}
            />

            {/* Step content */}
            <div className="flex-1 flex items-center justify-center overflow-hidden">
                <div className="w-full max-w-lg">
                    <AnimatePresence mode="wait">
                        {renderStep()}
                    </AnimatePresence>
                </div>
            </div>

            {/* Decorative bottom gradient */}
            <div className="h-20 bg-gradient-to-t from-nature-100/50 to-transparent pointer-events-none" />
        </div>
    );
}
