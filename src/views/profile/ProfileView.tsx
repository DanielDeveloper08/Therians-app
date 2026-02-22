import type { ProfileViewProps } from './types';
import { DesktopProfile } from './DesktopProfile/DesktopProfile';
import { MobileProfile } from './MobileProfile/MobileProfile';

/**
 * ProfileView — Vista de perfil del usuario.
 *
 * Sub-vistas:
 * - DesktopProfile: Layout de perfil para desktop (3 columnas)
 * - MobileProfile: Layout de perfil para móvil (stack vertical)
 *
 * Datos compartidos:
 * - profileData: Constantes SETTINGS_ITEMS y STATS
 */
export function ProfileView({ user, isDesktop, onLogout }: ProfileViewProps) {
    if (isDesktop) {
        return <DesktopProfile user={user} onLogout={onLogout} />;
    }
    return <MobileProfile user={user} onLogout={onLogout} />;
}
