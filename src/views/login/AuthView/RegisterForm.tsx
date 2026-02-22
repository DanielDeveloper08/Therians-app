import React from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Sparkles } from 'lucide-react';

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

            <SubmitButton
                isSubmitting={isSubmitting}
                icon={<Sparkles size={18} />}
                label="Crear cuenta"
                className="mt-2"
            />
        </motion.form>
    );
}
