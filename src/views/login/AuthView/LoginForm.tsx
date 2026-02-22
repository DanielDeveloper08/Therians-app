import React from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, PawPrint } from 'lucide-react';

import { AuthInput } from '../components/AuthInput';
import { SubmitButton } from '../components/SubmitButton';
import { SocialButtons } from '../components/SocialButtons';

interface LoginFormProps {
    email: string;
    password: string;
    showPassword: boolean;
    isSubmitting: boolean;
    onEmailChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onTogglePassword: () => void;
    onSubmit: (e: React.FormEvent) => void;
    onForgotPassword: () => void;
    fieldError?: string | null;
}

export function LoginForm({
    email,
    password,
    showPassword,
    isSubmitting,
    onEmailChange,
    onPasswordChange,
    onTogglePassword,
    onSubmit,
    onForgotPassword,
    fieldError,
}: LoginFormProps) {
    return (
        <motion.form
            key="login"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25 }}
            onSubmit={onSubmit}
            className="space-y-5"
        >
            <AuthInput
                id="login-email"
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={onEmailChange}
                placeholder="tu@email.com"
                icon={<Mail size={18} />}
            />

            <AuthInput
                id="login-password"
                label="Contraseña"
                value={password}
                onChange={onPasswordChange}
                placeholder="••••••••"
                icon={<Lock size={18} />}
                isPassword
                showPassword={showPassword}
                onTogglePassword={onTogglePassword}
            />

            {/* Forgot password & Field Errors */}
            <div className="flex items-center justify-between mt-1">
                <div className="flex-1">
                    {fieldError && (
                        <motion.span
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-red-500 font-medium"
                        >
                            {fieldError}
                        </motion.span>
                    )}
                </div>
                <button
                    type="button"
                    onClick={onForgotPassword}
                    className="text-xs text-nature-500 hover:text-nature-700 font-medium transition-colors shrink-0"
                >
                    ¿Olvidaste tu contraseña?
                </button>
            </div>

            <SubmitButton
                isSubmitting={isSubmitting}
                icon={<PawPrint size={18} />}
                label="Entrar a la manada"
            />

            <SocialButtons />
        </motion.form>
    );
}
