import { useState, useEffect, useCallback } from 'react';
import { ONBOARDING_SLIDES } from './onboardingData';

export function useOnboardingViewModel(onComplete: () => void) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1);

    const totalSlides = ONBOARDING_SLIDES.length;
    const isLast = currentSlide === totalSlides - 1;
    const slide = ONBOARDING_SLIDES[currentSlide];

    const nextSlide = useCallback(() => {
        if (currentSlide < totalSlides - 1) {
            setDirection(1);
            setCurrentSlide((c) => c + 1);
        } else {
            onComplete();
        }
    }, [currentSlide, totalSlides, onComplete]);

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setDirection(-1);
            setCurrentSlide((c) => c - 1);
        }
    }, [currentSlide]);

    // Auto-advance timer
    useEffect(() => {
        if (currentSlide >= totalSlides - 1) return;
        const timer = setTimeout(() => {
            setDirection(1);
            setCurrentSlide((c) => c + 1);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentSlide, totalSlides]);

    return {
        currentSlide,
        direction,
        slide,
        isLast,
        totalSlides,
        nextSlide,
        prevSlide,
        skip: onComplete,
    };
}
