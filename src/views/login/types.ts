export type AuthMode = 'onboarding' | 'login' | 'register' | 'recover';

export interface LoginViewProps {
    onLogin: (user: { id?: string; username: string; email: string; profileComplete?: boolean; theriotype?: string; bio?: string; avatar?: string; location?: string; traits?: { name: string; color: string; icon: string }[] }) => void;
}
