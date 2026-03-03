import type { ProfileViewProps } from './types';
import { DesktopProfile } from './DesktopProfile/DesktopProfile';
import { MobileProfile } from './MobileProfile/MobileProfile';

/**
 * ProfileView — Vista de perfil del usuario.
 */
export function ProfileView({ user, isDesktop, onLogout, onUpdateProfile }: ProfileViewProps) {
    if (isDesktop) {
        return <DesktopProfile user={user} onLogout={onLogout} onUpdateProfile={onUpdateProfile} />;
    }
    return <MobileProfile user={user} onLogout={onLogout} onUpdateProfile={onUpdateProfile} />;
}
