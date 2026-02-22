import React from 'react';
import { motion } from 'motion/react';
import { PawPrint } from 'lucide-react';
import { MorphingBlob } from './MorphingBlob';

interface AuthCardLayoutProps {
    children: React.ReactNode;
    footer?: React.ReactNode;
}

/**
 * Layout compartido para las pantallas de Login, Registro y Recuperación.
 * Incluye el fondo con blobs, partículas, logo y el footer legal.
 */
export function AuthCardLayout({ children, footer }: AuthCardLayoutProps) {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-nature-50 via-nature-100 to-nature-200">
            {/* Background decorations */}
            <MorphingBlob className="w-[500px] h-[500px] bg-nature-300/20 -top-40 -right-40" />
            <MorphingBlob className="w-[400px] h-[400px] bg-nature-400/15 -bottom-32 -left-40" />
            <MorphingBlob className="w-[300px] h-[300px] bg-nature-500/10 top-1/2 left-1/4" />

            {/* Subtle particle overlay */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-nature-400/10"
                        style={{
                            width: Math.random() * 6 + 3,
                            height: Math.random() * 6 + 3,
                            left: `${Math.random() * 100}% `,
                            top: `${Math.random() * 100}% `,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.3, 0.7, 0.3],
                        }}
                        transition={{
                            duration: Math.random() * 6 + 4,
                            delay: Math.random() * 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative z-10 w-full max-w-md mx-6"
            >
                {/* Logo header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-8"
                >
                    <motion.div
                        className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-nature-600 to-nature-800 rounded-3xl flex items-center justify-center shadow-xl shadow-nature-600/30"
                        animate={{
                            rotate: [0, 3, -3, 0],
                            boxShadow: [
                                '0 20px 40px rgba(104, 116, 72, 0.3)',
                                '0 25px 50px rgba(104, 116, 72, 0.5)',
                                '0 20px 40px rgba(104, 116, 72, 0.3)',
                            ],
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <PawPrint className="text-white" size={36} />
                    </motion.div>
                    <h1 className="text-3xl font-bold text-nature-900 font-serif">TherianWild</h1>
                    <p className="text-nature-500 text-sm mt-1 tracking-wide">Conecta con tu instinto</p>
                </motion.div>

                {/* Glass Card */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-nature-400/10 border border-white/50 overflow-hidden">
                    {children}
                </div>

                {/* Footer */}
                {footer ?? (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center text-xs text-nature-400 mt-6"
                    >
                        Al continuar, aceptas nuestros{' '}
                        <a href="#" className="text-nature-600 hover:underline">
                            Términos
                        </a>{' '}
                        y{' '}
                        <a href="#" className="text-nature-600 hover:underline">
                            Privacidad
                        </a>
                        .
                    </motion.p>
                )}
            </motion.div>
        </div>
    );
}
