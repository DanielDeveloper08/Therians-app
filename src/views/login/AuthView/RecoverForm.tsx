import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

import { AuthInput } from '../components/AuthInput';
import { SubmitButton } from '../components/SubmitButton';

interface RecoverFormProps {
    recoverEmail: string;
    recoveryCode: string;
    newPassword: string;
    recoverSent: boolean;
    isSubmitting: boolean;
    onRecoverEmailChange: (value: string) => void;
    onRecoveryCodeChange: (value: string) => void;
    onNewPasswordChange: (value: string) => void;
    onSubmit: (e: React.FormEvent) => void;
    onResetPassword: (e: React.FormEvent) => void;
    onBackToLogin: () => void;
}

export function RecoverForm({
    recoverEmail,
    recoveryCode,
    newPassword,
    recoverSent,
    isSubmitting,
    onRecoverEmailChange,
    onRecoveryCodeChange,
    onNewPasswordChange,
    onSubmit,
    onResetPassword,
    onBackToLogin,
}: RecoverFormProps) {
    return (
        <motion.div
            key="recover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
        >
            {/* Back button */}
            <button
                onClick={onBackToLogin}
                className="flex items-center gap-1 text-nature-500 hover:text-nature-700 font-medium text-sm mb-6 transition-colors"
            >
                <ArrowLeft size={16} />
                Volver al inicio de sesión
            </button>

            {!recoverSent ? (
                <form onSubmit={onSubmit} className="space-y-5">
                    <div className="text-center mb-6">
                        <motion.div
                            className="w-16 h-16 mx-auto mb-4 bg-nature-100 rounded-full flex items-center justify-center"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <Lock size={28} className="text-nature-600" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-nature-900 font-serif">
                            Recupera tu acceso
                        </h3>
                        <p className="text-sm text-nature-500 mt-1">
                            Ingresa tu correo y te enviaremos las instrucciones para restablecer tu contraseña.
                        </p>
                    </div>

                    <AuthInput
                        id="recover-email"
                        label="Correo electrónico"
                        type="email"
                        value={recoverEmail}
                        onChange={onRecoverEmailChange}
                        placeholder="tu@email.com"
                        icon={<Mail size={18} />}
                    />

                    <SubmitButton
                        isSubmitting={isSubmitting}
                        icon={<Mail size={18} />}
                        label="Enviar instrucciones"
                    />
                </form>
            ) : (
                /* ── RECOVER SUCCESS ── */
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-2"
                >
                    <div className="mb-6">
                        <div className="inline-flex w-16 h-16 bg-nature-100 rounded-full items-center justify-center mb-4">
                            <Mail size={28} className="text-nature-600" />
                        </div>
                        <h3 className="text-xl font-bold text-nature-900 font-serif mb-2">
                            ¡Revisa tu correo! 🐺
                        </h3>
                        <p className="text-sm text-nature-500 mb-6 leading-relaxed">
                            Hemos enviado un código a{' '}
                            <span className="font-bold text-nature-700">{recoverEmail}</span>.
                            <br />
                            Ingrésalo abajo junto con tu nueva contraseña.
                        </p>
                    </div>

                    <form onSubmit={onResetPassword} className="space-y-4 text-left">
                        <AuthInput
                            id="recovery-code"
                            label="Código de recuperación"
                            type="text"
                            value={recoveryCode}
                            onChange={onRecoveryCodeChange}
                            placeholder="Ej. 123456"
                            icon={<Lock size={18} />}
                        />

                        <AuthInput
                            id="new-password"
                            label="Nueva contraseña"
                            type="password"
                            value={newPassword}
                            onChange={onNewPasswordChange}
                            placeholder="Mínimo 8 caracteres"
                            icon={<Lock size={18} />}
                        />

                        <div className="pt-2">
                            <SubmitButton
                                isSubmitting={isSubmitting}
                                icon={<Lock size={18} />}
                                label="Restablecer contraseña"
                            />
                        </div>
                    </form>
                </motion.div>
            )}
        </motion.div>
    );
}
