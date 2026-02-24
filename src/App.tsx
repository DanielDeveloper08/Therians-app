import { useState, useCallback, useEffect } from 'react';

// Services
import { AuthService, TokenService } from '@/services';

// Hooks
import { useIsDesktop } from '@/hooks/useIsDesktop';

// Types
import type { TabId, Pack, TherianEvent, Message, PackMember } from '@/types';

// Constants
import { CURRENT_USER } from '@/constants';

// Layouts
import { DesktopLayout } from '@/components/layout/DesktopLayout';
import { MobileLayout } from '@/components/layout/MobileLayout';

// Views
import { HomeView } from '@/views/home';
import { PacksView } from '@/views/packs';
import { EventsView } from '@/views/events';
import { ProfileView } from '@/views/profile';
import { ChatView } from '@/views/chat';
import { PackMembersView } from '@/views/packMembers';
import { MemberProfileView } from '@/views/memberProfile';
import { LoginView } from '@/views/login';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [packs, setPacks] = useState<Pack[]>([]);
  const [events, setEvents] = useState<TherianEvent[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);
  const [selectedMember, setSelectedMember] = useState<PackMember | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const isDesktop = useIsDesktop();

  // Verificar token al cargar la aplicación
  useEffect(() => {
    const checkAuth = async () => {
      const hasToken = TokenService.hasValidToken();

      if (hasToken) {
        // Verificar el token con el backend
        const { valid } = await AuthService.verifyToken();

        if (valid) {
          setIsAuthenticated(true);
        } else {
          // Token inválido o expirado
          TokenService.clearToken();
          setIsAuthenticated(false);
        }
      }

      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = useCallback((user: { username: string; email: string }) => {
    setIsAuthenticated(true);
    setActiveTab('home');
  }, []);

  const handleLogout = useCallback(() => {
    AuthService.logout();
    setIsAuthenticated(false);
    setActiveTab('home');
  }, []);

  const handleOpenChat = useCallback((pack: Pack) => {
    setSelectedPack(pack);
    setActiveTab('chat');
  }, []);

  const handleViewMembers = useCallback((pack: Pack) => {
    setSelectedPack(pack);
    setActiveTab('pack-members');
  }, []);

  const handleSelectMember = useCallback((member: PackMember) => {
    setSelectedMember(member);
    setActiveTab('member-profile');
  }, []);

  const handleBackFromMembers = useCallback(() => {
    setActiveTab('packs');
  }, []);

  const handleBackFromMemberProfile = useCallback(() => {
    setActiveTab('pack-members');
  }, []);

  const handleBackFromChat = useCallback(() => {
    setActiveTab('packs');
  }, []);

  // --- Render active view ---
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView events={events} packs={packs} onJoinEvent={() => { }} isDesktop={isDesktop} />;
      case 'packs':
        return <PacksView packs={packs} onViewMembers={handleViewMembers} onOpenChat={handleOpenChat} isDesktop={isDesktop} />;
      case 'pack-members':
        return selectedPack ? (
          <PackMembersView
            pack={selectedPack}
            onBack={handleBackFromMembers}
            onSelectMember={handleSelectMember}
            isDesktop={isDesktop}
          />
        ) : null;
      case 'member-profile':
        return selectedMember ? (
          <MemberProfileView
            member={selectedMember}
            onBack={handleBackFromMemberProfile}
            isDesktop={isDesktop}
          />
        ) : null;
      case 'events':
        return <EventsView events={events} onJoinEvent={() => { }} isDesktop={isDesktop} />;
      case 'profile':
        return <ProfileView user={CURRENT_USER} isDesktop={isDesktop} onLogout={handleLogout} />;
      case 'chat':
        return (
          <ChatView
            pack={selectedPack}
            messages={messages.filter((m) => m.packId === selectedPack?.id)}
            onSendMessage={() => { }}
            onBack={handleBackFromChat}
            isDesktop={isDesktop}
          />
        );
      default:
        return null;
    }
  };

  // --- Loading state ---
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-nature-50 to-nature-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nature-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-nature-600 font-medium">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  // --- Auth gate ---
  if (!isAuthenticated) {
    return <LoginView onLogin={handleLoginSuccess} />;
  }

  // --- Layout selection ---
  if (isDesktop) {
    return (
      <DesktopLayout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        packsCount={packs.length}
        eventsCount={events.length}
        selectedPack={selectedPack}
      >
        {renderContent()}
      </DesktopLayout>
    );
  }

  return (
    <MobileLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </MobileLayout>
  );
}
