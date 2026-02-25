import { useState, useCallback } from 'react';

import { v4 as uuidv4 } from 'uuid';

// Hooks
import { useIsDesktop } from '@/hooks/useIsDesktop';
import { useSocket } from '@/hooks/useSocket';

// Services
import * as api from '@/services/api';
import { ProfileService } from '@/services/profile.service';

// Types
import type { TabId, Pack, TherianEvent, Message, PackMember, TherianUser, Post } from '@/types';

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
import { CreatePostView } from '@/views/createPost';
import { LoginView } from '@/views/login';
import { ProfileSetupView } from '@/views/profileSetup';
import type { ProfileSetupData } from '@/views/profileSetup';

import { useEffect } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [packs, setPacks] = useState<Pack[]>([]);
  const [events, setEvents] = useState<TherianEvent[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);
  const [selectedMember, setSelectedMember] = useState<PackMember | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileSetup, setIsProfileSetup] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<TherianUser | null>(null);
  const isDesktop = useIsDesktop();

  const handleLoginSuccess = useCallback((user: { id?: string; username: string; email: string; profileComplete?: boolean; theriotype?: string; bio?: string; avatar?: string; location?: string; traits?: { name: string; color: string; icon: string }[] }) => {
    const therianUser: TherianUser = {
      id: user.id || 'temp-' + Date.now(),
      username: user.username,
      email: user.email,
      theriotype: user.theriotype || '',
      bio: user.bio || '',
      avatar: user.avatar || '',
      location: user.location || '',
      profileComplete: user.profileComplete || false,
      traits: user.traits || [],
    };

    setLoggedInUser(therianUser);
    setIsAuthenticated(true);

    if (therianUser.profileComplete) {
      setIsProfileSetup(true);
      setActiveTab('home');
    } else {
      setIsProfileSetup(false);
    }
  }, []);

  const handleProfileSetupComplete = useCallback(async (data: ProfileSetupData) => {
    if (!loggedInUser) return;

    try {
      // Guardar perfil en el backend
      const updatedUser = await ProfileService.updateProfile(loggedInUser.id, {
        avatar: data.avatar,
        theriotype: data.theriotype,
        bio: data.bio,
        location: data.location,
        traits: data.traits,
      });

      // Actualizar el usuario local
      setLoggedInUser({
        ...loggedInUser,
        avatar: updatedUser.avatar,
        theriotype: updatedUser.theriotype,
        bio: updatedUser.bio,
        location: updatedUser.location,
        traits: updatedUser.traits,
        profileComplete: true,
      });
    } catch (error) {
      console.error('Error saving profile to backend:', error);
      // Fallback: guardar localmente aunque falle el backend
      setLoggedInUser({
        ...loggedInUser,
        avatar: data.avatar,
        theriotype: data.theriotype,
        bio: data.bio,
        location: data.location,
        traits: data.traits,
        profileComplete: true,
      });
    }

    setIsProfileSetup(true);
    setActiveTab('home');
  }, [loggedInUser]);

  const handleProfileSetupSkip = useCallback(async () => {
    if (loggedInUser) {
      try {
        await ProfileService.updateProfile(loggedInUser.id, {});
      } catch (error) {
        console.error('Error saving skip to backend:', error);
      }
      setLoggedInUser({ ...loggedInUser, profileComplete: true });
    }
    setIsProfileSetup(true);
    setActiveTab('home');
  }, [loggedInUser]);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setIsProfileSetup(false);
    setLoggedInUser(null);
    setActiveTab('home');
    localStorage.removeItem('token');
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

  // Obtener el usuario efectivo para usar en la app
  const currentUser: TherianUser = loggedInUser || CURRENT_USER;

  const handlePostCreated = useCallback((data: { imageUrl: string; comment: string }) => {
    const newPost: Post = {
      id: uuidv4(),
      userId: currentUser.id,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      imageUrl: data.imageUrl,
      comment: data.comment,
      timestamp: new Date().toISOString(),
      likes: 0,
    };
    setPosts(prev => [newPost, ...prev]);
    setActiveTab('home');
  }, [currentUser]);

  const handleJoinPack = useCallback(async (packId: string) => {
    try {
      const ok = await api.joinPack(packId, currentUser.id);
      if (ok) {
        fetchData();
        alert('¡Te has unido a la manada!');
      }
    } catch (error) {
      console.error('Error joining pack:', error);
    }
  }, [fetchData, currentUser.id]);

  const handleJoinEvent = useCallback(async (eventId: string) => {
    try {
      const ok = await api.joinEvent(eventId, currentUser.id);
      if (ok) {
        fetchData();
        alert('¡Te has unido al evento!');
      }
    } catch (error) {
      console.error('Error joining event:', error);
    }
  }, [fetchData, currentUser.id]);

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
      userId: currentUser.id,
      username: currentUser.username,
      text,
      timestamp: new Date().toISOString(),
    };
    emit('send-message', msg);
  }, [selectedPack, emit, currentUser.id, currentUser.username]);

  const handleBackFromChat = useCallback(() => {
    setActiveTab('packs');
  }, []);

  // --- Render active view ---
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView events={events} packs={packs} posts={posts} onJoinEvent={handleJoinEvent} isDesktop={isDesktop} />;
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
        return <ProfileView user={currentUser} isDesktop={isDesktop} onLogout={handleLogout} />;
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
      case 'create-post':
        return <CreatePostView onPostCreated={handlePostCreated} onCancel={() => setActiveTab('home')} isDesktop={isDesktop} />;
      default:
        return null;
    }
  };

  // --- Auth gate ---
  if (!isAuthenticated) {
    return <LoginView onLogin={handleLoginSuccess} />;
  }

  // --- Profile setup gate ---
  if (!isProfileSetup) {
    return (
      <ProfileSetupView
        username={loggedInUser?.username || ''}
        onComplete={handleProfileSetupComplete}
        onSkip={handleProfileSetupSkip}
      />
    );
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
