import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

import { AuthInput } from '../components/AuthInput';
import { SubmitButton } from '../components/SubmitButton';

interface RecoverFormProps {
    recoverEmail: string;
    recoverSent: boolean;
    isSubmitting: boolean;
    onRecoverEmailChange: (value: string) => void;
    onSubmit: (e: React.FormEvent) => void;
    onBackToLogin: () => void;
}

export function RecoverForm({
    recoverEmail,
    recoverSent,
    isSubmitting,
    onRecoverEmailChange,
    onSubmit,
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
                    className="text-center py-4"
                >
                    <motion.div
                        className="w-20 h-20 mx-auto mb-6 bg-nature-100 rounded-full flex items-center justify-center"
                        animate={{
                            boxShadow: [
                                '0 0 0 0 rgba(134, 148, 95, 0.2)',
                                '0 0 0 15px rgba(134, 148, 95, 0)',
                                '0 0 0 0 rgba(134, 148, 95, 0.2)',
                            ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                        >
                            <Mail size={32} className="text-nature-600" />
                        </motion.div>
                    </motion.div>
                    <h3 className="text-xl font-bold text-nature-900 font-serif mb-2">
                        ¡Correo enviado! 📧
                    </h3>
                    <p className="text-sm text-nature-500 mb-6 leading-relaxed">
                        Hemos enviado las instrucciones de recuperación a{' '}
                        <span className="font-bold text-nature-700">{recoverEmail}</span>.
                        <br />
                        Revisa tu bandeja de entrada.
                    </p>
                    <button
                        onClick={onBackToLogin}
                        className="text-nature-600 font-bold text-sm hover:text-nature-700 transition-colors flex items-center gap-1 mx-auto"
                    >
                        <ArrowLeft size={16} />
                        Volver al inicio de sesión
                    </button>
                </motion.div>
            )}
        </motion.div>
    );
}
