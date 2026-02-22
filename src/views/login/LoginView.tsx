import { useState } from 'react';

import type { LoginViewProps, AuthMode } from './types';
import { OnboardingView } from './OnboardingView/OnboardingView';
import { AuthView } from './AuthView/AuthView';

/**
 * LoginView — Entry point for the login module.
 *
 * Orchestrates between OnboardingView and AuthView.
 * The original monolithic component has been split into:
 *
 * - OnboardingView: Animated onboarding carousel
 * - AuthView: Login, Register, and Recover forms
 * - Shared components: AuthInput, SubmitButton, SocialButtons, etc.
 * - ViewModels: useOnboardingViewModel, useAuthViewModel
 */
export function LoginView({ onLogin }: LoginViewProps) {
    const [showOnboarding, setShowOnboarding] = useState(true);

    if (showOnboarding) {
        return <OnboardingView onComplete={() => setShowOnboarding(false)} />;
    }

    return <AuthView onLogin={onLogin} />;
}
