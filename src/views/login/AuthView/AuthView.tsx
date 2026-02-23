import { AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

import { AuthCardLayout } from '../components/AuthCardLayout';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { RecoverForm } from './RecoverForm';
import { useAuthViewModel } from './useAuthViewModel';
import type { AuthMode } from '../types';
import { ToastContainer } from '../components/Toast';

interface AuthViewProps {
    onLogin: (user: { id?: string; username: string; email: string; profileComplete?: boolean; theriotype?: string; bio?: string; avatar?: string; location?: string; traits?: { name: string; color: string; icon: string }[] }) => void;
}

function AuthTabSwitch({
    mode,
    onLoginTab,
    onRegisterTab,
}: {
    mode: AuthMode;
    onLoginTab: () => void;
    onRegisterTab: () => void;
}) {
    return (
        <div className="flex border-b border-nature-100">
            <button
                onClick={onLoginTab}
                className={cn(
                    'flex-1 py-4 text-sm font-bold transition-all relative',
                    mode === 'login' ? 'text-nature-800' : 'text-nature-400 hover:text-nature-600',
                )}
            >
                Iniciar Sesión
                {mode === 'login' && (
                    <motion.div
                        layoutId="auth-tab"
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-nature-500 to-nature-700 rounded-full"
                    />
                )}
            </button>
            <button
                onClick={onRegisterTab}
                className={cn(
                    'flex-1 py-4 text-sm font-bold transition-all relative',
                    mode === 'register' ? 'text-nature-800' : 'text-nature-400 hover:text-nature-600',
                )}
            >
                Registrarse
                {mode === 'register' && (
                    <motion.div
                        layoutId="auth-tab"
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-nature-500 to-nature-700 rounded-full"
                    />
                )}
            </button>
        </div>
    );
}

export function AuthView({ onLogin }: AuthViewProps) {
    const vm = useAuthViewModel({ onLoginSuccess: onLogin });

    return (
        <AuthCardLayout>
            <ToastContainer toast={vm.globalError} onClose={() => vm.setGlobalError(null)} />

            {/* Tab switch (Login / Register) — only shown when NOT in recover mode */}
            {(vm.mode === 'login' || vm.mode === 'register') && (
                <AuthTabSwitch
                    mode={vm.mode}
                    onLoginTab={vm.goToLogin}
                    onRegisterTab={vm.goToRegister}
                />
            )}

            <div className="p-8">
                <AnimatePresence mode="wait">
                    {vm.mode === 'login' && (
                        <LoginForm
                            email={vm.email}
                            password={vm.password}
                            showPassword={vm.showPassword}
                            isSubmitting={vm.isSubmitting}
                            onEmailChange={(val) => {
                                vm.setEmail(val);
                                vm.setFieldError(null);
                            }}
                            onPasswordChange={(val) => {
                                vm.setPassword(val);
                                vm.setFieldError(null);
                            }}
                            onTogglePassword={vm.togglePassword}
                            onSubmit={vm.handleLogin}
                            onForgotPassword={vm.goToRecover}
                            fieldError={vm.fieldError}
                        />
                    )}

                    {vm.mode === 'register' && (
                        <RegisterForm
                            email={vm.email}
                            password={vm.password}
                            username={vm.username}
                            showPassword={vm.showPassword}
                            isSubmitting={vm.isSubmitting}
                            onEmailChange={(val) => {
                                vm.setEmail(val);
                                vm.setFieldError(null);
                            }}
                            onPasswordChange={(val) => {
                                vm.setPassword(val);
                                vm.setFieldError(null);
                            }}
                            onUsernameChange={(val) => {
                                vm.setUsername(val);
                                vm.setFieldError(null);
                            }}
                            onTogglePassword={vm.togglePassword}
                            onSubmit={vm.handleRegister}
                            fieldError={vm.fieldError}
                        />
                    )}

                    {vm.mode === 'recover' && (
                        <RecoverForm
                            recoverEmail={vm.recoverEmail}
                            recoveryCode={vm.recoveryCode}
                            newPassword={vm.newPassword}
                            recoverSent={vm.recoverSent}
                            isSubmitting={vm.isSubmitting}
                            onRecoverEmailChange={vm.setRecoverEmail}
                            onRecoveryCodeChange={vm.setRecoveryCode}
                            onNewPasswordChange={vm.setNewPassword}
                            onSubmit={vm.handleRecover}
                            onResetPassword={vm.handleResetPassword}
                            onBackToLogin={vm.goToLogin}
                        />
                    )}
                </AnimatePresence>
            </div>
        </AuthCardLayout>
    );
}
