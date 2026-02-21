import { useState, useCallback } from 'react';

import { v4 as uuidv4 } from 'uuid';

// Hooks
import { useIsDesktop } from '@/hooks/useIsDesktop';
import { useSocket } from '@/hooks/useSocket';

// Services
import * as api from '@/services/api';

// Types
import type { TabId, Pack, TherianEvent, Message, PackMember } from '@/types';

// Constants
import { CURRENT_USER } from '@/constants';

// Layouts
import { DesktopLayout } from '@/components/layout/DesktopLayout';
import { MobileLayout } from '@/components/layout/MobileLayout';

// Views
import { HomeView } from '@/views/HomeView';
import { PacksView } from '@/views/PacksView';
import { EventsView } from '@/views/EventsView';
import { ProfileView } from '@/views/ProfileView';
import { ChatView } from '@/views/ChatView';
import { PackMembersView } from '@/views/PackMembersView';
import { MemberProfileView } from '@/views/MemberProfileView';
import { LoginView } from '@/views/LoginView';

import { useEffect } from 'react';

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

  const handleLoginSuccess = useCallback((user: { username: string; email: string }) => {
    setIsAuthenticated(true);
    setActiveTab('home');
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setActiveTab('home');
  }, []);

  const { emit } = useSocket((msg) => {
    setMessages((prev) => [...prev, msg]);
  });

  const fetchData = useCallback(async () => {
    try {
      const [packsData, eventsData] = await Promise.all([
        api.fetchPacks(),
        api.fetchEvents(),
      ]);
      setPacks(packsData);
      setEvents(eventsData);

      await api.ensureUserExists(CURRENT_USER);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleJoinPack = useCallback(async (packId: string) => {
    try {
      const ok = await api.joinPack(packId, CURRENT_USER.id);
      if (ok) {
        fetchData();
        alert('¡Te has unido a la manada!');
      }
    } catch (error) {
      console.error('Error joining pack:', error);
    }
  }, [fetchData]);

  const handleJoinEvent = useCallback(async (eventId: string) => {
    try {
      const ok = await api.joinEvent(eventId, CURRENT_USER.id);
      if (ok) {
        fetchData();
        alert('¡Te has unido al evento!');
      }
    } catch (error) {
      console.error('Error joining event:', error);
    }
  }, [fetchData]);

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

  const handleSendMessage = useCallback((text: string) => {
    if (!selectedPack || !text.trim()) return;
    const msg: Message = {
      id: uuidv4(),
      packId: selectedPack.id,
      userId: CURRENT_USER.id,
      username: CURRENT_USER.username,
      text,
      timestamp: new Date().toISOString(),
    };
    emit('send-message', msg);
  }, [selectedPack, emit]);

  const handleBackFromChat = useCallback(() => {
    setActiveTab('packs');
  }, []);

  // --- Render active view ---
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView events={events} packs={packs} onJoinEvent={handleJoinEvent} isDesktop={isDesktop} />;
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
        return <EventsView events={events} onJoinEvent={handleJoinEvent} isDesktop={isDesktop} />;
      case 'profile':
        return <ProfileView user={CURRENT_USER} isDesktop={isDesktop} onLogout={handleLogout} />;
      case 'chat':
        return (
          <ChatView
            pack={selectedPack}
            messages={messages.filter((m) => m.packId === selectedPack?.id)}
            onSendMessage={handleSendMessage}
            onBack={handleBackFromChat}
            isDesktop={isDesktop}
          />
        );
      default:
        return null;
    }
  };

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
