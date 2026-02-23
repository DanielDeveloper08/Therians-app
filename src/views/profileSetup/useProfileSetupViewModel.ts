import { useState, useCallback } from 'react';
import type { SetupStep, ProfileSetupData, TraitData } from './types';
import { SETUP_STEPS } from './types';

export function useProfileSetupViewModel() {
    const [currentStep, setCurrentStep] = useState<SetupStep>('welcome');
    const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

    // Profile data
    const [avatar, setAvatar] = useState('');
    const [theriotype, setTheriotype] = useState('');
    const [customTheriotype, setCustomTheriotype] = useState('');
    const [traits, setTraits] = useState<TraitData[]>([]);
    const [bio, setBio] = useState('');
    const [location, setLocation] = useState('');

    const currentIndex = SETUP_STEPS.indexOf(currentStep);
    const progress = currentIndex / (SETUP_STEPS.length - 1);

    const canGoNext = useCallback((): boolean => {
        switch (currentStep) {
            case 'welcome':
                return true;
            case 'avatar':
                return true; // Avatar is optional
            case 'theriotype':
                return theriotype !== '' || customTheriotype !== '';
            case 'traits':
                return true; // Traits is optional
            case 'bio':
                return true; // Bio is optional
            case 'location':
                return true; // Location is optional
            case 'complete':
                return true;
            default:
                return false;
        }
    }, [currentStep, theriotype, customTheriotype]);

    const goNext = useCallback(() => {
        const idx = SETUP_STEPS.indexOf(currentStep);
        if (idx < SETUP_STEPS.length - 1) {
            setDirection('forward');
            setCurrentStep(SETUP_STEPS[idx + 1]);
        }
    }, [currentStep]);

    const goBack = useCallback(() => {
        const idx = SETUP_STEPS.indexOf(currentStep);
        if (idx > 0) {
            setDirection('backward');
            setCurrentStep(SETUP_STEPS[idx - 1]);
        }
    }, [currentStep]);

    const getProfileData = useCallback((): ProfileSetupData => ({
        avatar: avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${Date.now()}`,
        theriotype: theriotype || customTheriotype || 'Espíritu Libre',
        bio,
        location,
        traits,
    }), [avatar, theriotype, customTheriotype, bio, location, traits]);

    const requestLocation = useCallback(async () => {
        if (!navigator.geolocation) return;
        try {
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    timeout: 10000,
                    enableHighAccuracy: false,
                });
            });
            // Use reverse geocoding placeholder
            const { latitude, longitude } = position.coords;
            setLocation(`${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`);
        } catch {
            // User denied or error
            console.log('Location access denied or unavailable');
        }
    }, []);

    return {
        // State
        currentStep,
        currentIndex,
        direction,
        progress,
        avatar,
        theriotype,
        customTheriotype,
        traits,
        bio,
        location,

        // Setters
        setAvatar,
        setTheriotype,
        setCustomTheriotype,
        setTraits,
        setBio,
        setLocation,

        // Actions
        canGoNext,
        goNext,
        goBack,
        getProfileData,
        requestLocation,
    };
}
