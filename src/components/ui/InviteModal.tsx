import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Share2, Link2, QrCode, PawPrint } from 'lucide-react';
import type { Pack } from '@/types';

interface InviteModalProps {
    pack: Pack;
    isOpen: boolean;
    onClose: () => void;
}

export function InviteModal({ pack, isOpen, onClose }: InviteModalProps) {
    const [copied, setCopied] = useState(false);
    const [shareSupported] = useState(() => typeof navigator.share === 'function');

    const inviteLink = `${window.location.origin}/packs/${pack.id}/join`;
    const shareText = `¡Únete a mi manada "${pack.name}" en TherianWild! 🐾`;

    // Reset copied state when modal opens
    useEffect(() => {
        if (isOpen) setCopied(false);
    }, [isOpen]);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            return () => document.removeEventListener('keydown', handleEsc);
        }
    }, [isOpen, onClose]);

    const handleCopyLink = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(inviteLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = inviteLink;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    }, [inviteLink]);

    const handleNativeShare = useCallback(async () => {
        try {
            await navigator.share({
                title: `Manada: ${pack.name}`,
                text: shareText,
                url: inviteLink,
            });
        } catch (err) {
            // User cancelled or share failed — silently ignore
        }
    }, [pack.name, shareText, inviteLink]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden pointer-events-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="relative bg-gradient-to-br from-nature-600 to-nature-800 p-6 pb-8 text-white">
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/15 hover:bg-white/25 transition-colors"
                                >
                                    <X size={18} />
                                </button>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-11 h-11 bg-white/20 rounded-2xl flex items-center justify-center">
                                        <PawPrint size={22} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold font-serif">Invitar a la Manada</h3>
                                        <p className="text-sm text-white/70">{pack.name}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-white/80 leading-relaxed">
                                    Comparte este enlace con otros therians para que se unan a tu manada.
                                </p>
                            </div>

                            {/* Body */}
                            <div className="p-6 space-y-4">
                                {/* Invite link display */}
                                <div>
                                    <label className="text-xs font-bold text-nature-500 uppercase tracking-wider mb-2 block">
                                        Enlace de invitación
                                    </label>
                                    <div className="flex items-center gap-2 bg-nature-50 border border-nature-200 rounded-2xl p-3 group">
                                        <Link2 size={16} className="text-nature-400 shrink-0" />
                                        <span className="text-sm text-nature-700 truncate flex-1 font-mono select-all">
                                            {inviteLink}
                                        </span>
                                    </div>
                                </div>

                                {/* Copy button */}
                                <motion.button
                                    onClick={handleCopyLink}
                                    whileTap={{ scale: 0.95 }}
                                    animate={copied
                                        ? {
                                            scale: [1, 1.06, 1],
                                            backgroundColor: '#b8912e',
                                            color: '#ffffff',
                                            boxShadow: '0 4px 20px rgba(184,145,46,0.4)',
                                        }
                                        : {
                                            scale: 1,
                                            backgroundColor: '#edf0e6',
                                            color: '#505939',
                                            boxShadow: '0 0 0 0 rgba(0,0,0,0)',
                                        }
                                    }
                                    transition={{ duration: 0.4, ease: 'easeOut' }}
                                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold"
                                >
                                    <AnimatePresence mode="wait">
                                        {copied ? (
                                            <motion.span
                                                key="copied"
                                                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                                exit={{ opacity: 0, scale: 0.8, y: -8 }}
                                                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                                                className="flex items-center gap-2"
                                            >
                                                <motion.span
                                                    animate={{ rotate: [0, 15, -10, 0] }}
                                                    transition={{ duration: 0.5, delay: 0.15 }}
                                                >
                                                    <Check size={18} strokeWidth={3} />
                                                </motion.span>
                                                ¡Enlace copiado! 🐾
                                            </motion.span>
                                        ) : (
                                            <motion.span
                                                key="copy"
                                                initial={{ opacity: 0, y: 5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -5 }}
                                                className="flex items-center gap-2"
                                            >
                                                <Copy size={16} /> Copiar enlace
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.button>

                                {/* Native share button (mobile) */}
                                {shareSupported && (
                                    <motion.button
                                        onClick={handleNativeShare}
                                        whileTap={{ scale: 0.97 }}
                                        className="w-full flex items-center justify-center gap-2 bg-nature-600 text-white py-3 rounded-2xl text-sm font-bold hover:bg-nature-700 transition-colors shadow-lg shadow-nature-600/20"
                                    >
                                        <Share2 size={16} /> Compartir vía...
                                    </motion.button>
                                )}

                                {/* Divider with "or" */}
                                <div className="flex items-center gap-3 py-1">
                                    <div className="h-px bg-nature-200 flex-1" />
                                    <span className="text-xs text-nature-400 font-medium">Consejo</span>
                                    <div className="h-px bg-nature-200 flex-1" />
                                </div>

                                {/* Tip */}
                                <div className="flex items-start gap-3 bg-nature-50 rounded-2xl p-4">
                                    <div className="w-8 h-8 bg-nature-200 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                                        <QrCode size={16} className="text-nature-600" />
                                    </div>
                                    <p className="text-xs text-nature-600 leading-relaxed">
                                        Comparte el enlace en tus redes sociales o envíalo directamente a otros
                                        therians para que se unan a <strong>{pack.name}</strong>.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
