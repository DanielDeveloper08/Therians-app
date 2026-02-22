export type AuthMode = 'onboarding' | 'login' | 'register' | 'recover';

export interface LoginViewProps {
    onLogin: (user: { username: string; email: string }) => void;
}
