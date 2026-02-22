import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Sparkles, AlertCircle } from 'lucide-react';

import { AuthInput } from '../components/AuthInput';
import { SubmitButton } from '../components/SubmitButton';
import { PasswordStrengthIndicator } from '../components/PasswordStrengthIndicator';

interface RegisterFormProps {
    email: string;
    password: string;
    username: string;
    showPassword: boolean;
    isSubmitting: boolean;
    onEmailChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onUsernameChange: (value: string) => void;
    onTogglePassword: () => void;
    onSubmit: (e: React.FormEvent) => void;
    fieldError?: string | null;
}

export function RegisterForm({
    email,
    password,
    username,
    showPassword,
    isSubmitting,
    onEmailChange,
    onPasswordChange,
    onUsernameChange,
    onTogglePassword,
    onSubmit,
    fieldError,
}: RegisterFormProps) {
    return (
        <motion.form
            key="register"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            onSubmit={onSubmit}
            className="space-y-4"
        >
            <AuthInput
                id="register-username"
                label="Nombre de usuario"
                type="text"
                value={username}
                onChange={onUsernameChange}
                placeholder="LoboAlpha"
                icon={<User size={18} />}
            />

            <AuthInput
                id="register-email"
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={onEmailChange}
                placeholder="tu@email.com"
                icon={<Mail size={18} />}
            />

            <div>
                <AuthInput
                    id="register-password"
                    label="Contraseña"
                    value={password}
                    onChange={onPasswordChange}
                    placeholder="Mín. 8 caracteres"
                    icon={<Lock size={18} />}
                    isPassword
                    showPassword={showPassword}
                    onTogglePassword={onTogglePassword}
                />
                <PasswordStrengthIndicator password={password} />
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
                icon={<Sparkles size={18} />}
                label="Crear cuenta"
                className="mt-2"
            />
        </motion.form>
    );
}
