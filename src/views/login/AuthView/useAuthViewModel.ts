import React, { useState, useCallback } from 'react';
import type { AuthMode } from '../types';
import { AuthService, ApiError } from '../../../services/auth.service';

interface UseAuthViewModelProps {
    onLoginSuccess: (user: { username: string; email: string }) => void;
}

export function useAuthViewModel({ onLoginSuccess }: UseAuthViewModelProps) {
    const [mode, setMode] = useState<AuthMode>('login');
    const [showPassword, setShowPassword] = useState(false);

    // Form fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [recoverEmail, setRecoverEmail] = useState('');
    const [recoverSent, setRecoverSent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [fieldError, setFieldError] = useState<string | null>(null);
    const [globalError, setGlobalError] = useState<{ message: string; type: 'error' | 'success' | 'info' } | null>(null);

    const clearErrors = () => {
        setFieldError(null);
        setGlobalError(null);
    };

    const togglePassword = useCallback(() => {
        setShowPassword((prev) => !prev);
    }, []);

    const handleLogin = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            if (!email || !password) return;
            setIsSubmitting(true);
            clearErrors();
            try {
                const data = await AuthService.login(email, password);

                // Guardar token y continuar
                localStorage.setItem('token', data.token);
                onLoginSuccess({ username: data.user.username, email: data.user.email });
            } catch (error: any) {
                if (error instanceof ApiError && (error.status === 401 || error.status === 404 || error.status === 400)) {
                    setFieldError('Credenciales incorrectas. Por favor, revisa tus datos.');
                } else {
                    setGlobalError({ message: error.message || 'Ocurrió un error inesperado al iniciar sesión', type: 'error' });
                }
            } finally {
                setIsSubmitting(false);
            }
        },
        [email, password, onLoginSuccess],
    );

    const handleRegister = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            if (!email || !password || !username) return;
            setIsSubmitting(true);
            clearErrors();
            try {
                const data = await AuthService.register(username, email, password);

                onLoginSuccess({ username: data.username, email: data.email });
            } catch (error: any) {
                setGlobalError({ message: error.message || 'Error al registrarte', type: 'error' });
            } finally {
                setIsSubmitting(false);
            }
        },
        [email, password, username, onLoginSuccess],
    );

    const handleRecover = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            if (!recoverEmail) return;
            setIsSubmitting(true);
            clearErrors();
            try {
                const data = await AuthService.recoverPassword(recoverEmail);

                setRecoverSent(true);
                // Opcional: mostrar un mensaje con el código si estamos en desarrollo
                console.log('Recovery response:', data);
                setGlobalError({ message: 'Correo de recuperación enviado con éxito', type: 'success' });
            } catch (error: any) {
                setGlobalError({ message: error.message || 'Error al recuperar la contraseña', type: 'error' });
            } finally {
                setIsSubmitting(false);
            }
        },
        [recoverEmail],
    );

    const goToLogin = useCallback(() => {
        setMode('login');
        setRecoverSent(false);
        clearErrors();
    }, []);

    const goToRegister = useCallback(() => {
        setMode('register');
        clearErrors();
    }, []);

    const goToRecover = useCallback(() => {
        setMode('recover');
        clearErrors();
    }, []);

    return {
        // State
        mode,
        showPassword,
        email,
        password,
        username,
        recoverEmail,
        recoverSent,
        isSubmitting,
        fieldError,
        globalError,

        // Setters
        setEmail,
        setPassword,
        setUsername,
        setRecoverEmail,
        setGlobalError,
        setFieldError,

        // Actions
        togglePassword,
        handleLogin,
        handleRegister,
        handleRecover,
        goToLogin,
        goToRegister,
        goToRecover,
    };
}
