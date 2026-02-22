import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, PawPrint, AlertCircle } from 'lucide-react';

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

            {/* Forgot password */}
            <div className="flex justify-end mt-1">
                <button
                    type="button"
                    onClick={onForgotPassword}
                    className="text-xs text-nature-500 hover:text-nature-700 font-medium transition-colors"
                >
                    ¿Olvidaste tu contraseña?
                </button>
            </div>

            {/* Field Error Box */}
            <AnimatePresence>
                {fieldError && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-start md:items-center gap-3 p-3 bg-red-50/80 border border-red-200 text-red-700 rounded-xl mt-2 mb-2">
                            <AlertCircle size={18} className="shrink-0 text-red-500 mt-0.5 md:mt-0" />
                            <span className="text-sm font-medium leading-tight">{fieldError}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <SubmitButton
                isSubmitting={isSubmitting}
                icon={<PawPrint size={18} />}
                label="Entrar a la manada"
            />

            <SocialButtons />
        </motion.form>
    );
}
