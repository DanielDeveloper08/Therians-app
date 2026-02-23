import React, { useState, useCallback } from 'react';
import type { AuthMode } from '../types';
import { AuthService, ApiError } from '../../../services/auth.service';

interface UseAuthViewModelProps {
    onLoginSuccess: (user: { id?: string; username: string; email: string; profileComplete?: boolean; theriotype?: string; bio?: string; avatar?: string; location?: string; traits?: { name: string; color: string; icon: string }[] }) => void;
}

export function useAuthViewModel({ onLoginSuccess }: UseAuthViewModelProps) {
    const [mode, setMode] = useState<AuthMode>('login');
    const [showPassword, setShowPassword] = useState(false);

    // Form fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [recoverEmail, setRecoverEmail] = useState('');
    const [recoveryCode, setRecoveryCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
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
                onLoginSuccess({
                    id: data.user.id,
                    username: data.user.username,
                    email: data.user.email,
                    profileComplete: data.user.profileComplete,
                    theriotype: data.user.theriotype,
                    bio: data.user.bio,
                    avatar: data.user.avatar,
                    location: data.user.location,
                    traits: data.user.traits,
                });
            } catch (error: any) {
                if (error instanceof ApiError && (error.status === 401 || error.status === 404 || error.status === 400)) {
                    setFieldError('Correo o contraseña incorrectos');
                } else {
                    setGlobalError({ message: 'Error al iniciar sesión', type: 'error' });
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

                onLoginSuccess({
                    id: data.id,
                    username: data.username,
                    email: data.email,
                    profileComplete: false,
                });
            } catch (error: any) {
                // Mensajes de error por defecto (fallback)
                let translatedError = 'Error al crear la cuenta';

                // Si viene del backend en inglés, lo transformamos con lenguaje directo
                const msgLower = error.message ? error.message.toLowerCase() : '';
                if (msgLower.includes('email') && msgLower.includes('exist')) {
                    translatedError = 'Este correo ya está registrado';
                } else if (msgLower.includes('username') || msgLower.includes('user')) {
                    translatedError = 'El nombre de usuario no está disponible';
                } else if (msgLower.includes('password') && msgLower.includes('short')) {
                    translatedError = 'Contraseña muy corta (mín. 8 caracteres)';
                }

                if (error instanceof ApiError && (error.status === 400 || error.status === 409)) {
                    setFieldError(translatedError);
                } else {
                    setFieldError(translatedError);
                }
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
                setGlobalError({ message: 'Enlace de recuperación enviado', type: 'success' });
            } catch (error: any) {
                setGlobalError({ message: 'Error al enviar de correo de recuperación', type: 'error' });
            } finally {
                setIsSubmitting(false);
            }
        },
        [recoverEmail],
    );

    const handleResetPassword = useCallback(
        async (e: React.FormEvent) => {
            e.preventDefault();
            if (!recoverEmail || !recoveryCode || !newPassword) return;
            setIsSubmitting(true);
            clearErrors();
            try {
                await AuthService.resetPassword(recoverEmail, recoveryCode, newPassword);
                
                // Reseteo exitoso
                setRecoverSent(false);
                setMode('login');
                setGlobalError({ message: 'Contraseña actualizada. Ahora puedes iniciar sesión.', type: 'success' });
            } catch (error: any) {
                 if (error instanceof ApiError && error.status === 400) {
                     setGlobalError({ message: 'Código incorrecto o inválido', type: 'error' });
                 } else {
                     setGlobalError({ message: 'Error al restablecer la contraseña', type: 'error' });
                 }
            } finally {
                setIsSubmitting(false);
            }
        },
        [recoverEmail, recoveryCode, newPassword],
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
        recoveryCode,
        newPassword,
        recoverSent,
        isSubmitting,
        fieldError,
        globalError,

        // Setters
        setEmail,
        setPassword,
        setUsername,
        setRecoverEmail,
        setRecoveryCode,
        setNewPassword,
        setGlobalError,
        setFieldError,

        // Actions
        togglePassword,
        handleLogin,
        handleRegister,
        handleRecover,
        handleResetPassword,
        goToLogin,
        goToRegister,
        goToRecover,
    };
}
