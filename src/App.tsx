import { useState, useCallback, useEffect } from 'react';

// Services
import { AuthService, TokenService, PostService } from '@/services';
import { ProfileService } from '@/services/profile.service';

// Hooks
import { useIsDesktop } from '@/hooks/useIsDesktop';

// Types
import type { TabId, Pack, TherianEvent, Message, PackMember, TherianUser, Post } from '@/types';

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

// Helper para obtener usuario almacenado
function getStoredUser(): TherianUser | null {
  try {
    const storedUser = JSON.parse(localStorage.getItem("auth_user") || "{}");
    if (storedUser && storedUser.username) {
      return storedUser as TherianUser;
    }
  } catch (e) {
    console.error('Error parsing stored user:', e);
  }
  return null;
}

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
  const [isProfileSetup, setIsProfileSetup] = useState(JSON.parse(localStorage.getItem("auth_user") || "{}").profileComplete || false);
  const [loggedInUser, setLoggedInUser] = useState<TherianUser | null>(null);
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
          // Cargar usuario desde localStorage
          const userFromStorage = getStoredUser();
          if (userFromStorage) {
            setLoggedInUser(userFromStorage);
            setIsProfileSetup(Boolean(userFromStorage.profileComplete));
          }

          // Cargar posts
          try {
            const fetchedPosts = await PostService.getPosts();
            setPosts(fetchedPosts);
          } catch (e) {
            console.error("Failed to load posts", e);
          }
        } else {
          // Token inválido o expirado
          TokenService.clearToken();
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }

      setIsLoading(false);
    };

    checkAuth();
  }, []);

  // Handler para login exitoso
  const handleLoginSuccess = useCallback((user: { id?: string; username: string; email: string; profileComplete?: boolean; theriotype?: string; bio?: string; avatar?: string; location?: string; traits?: { name: string; color: string; icon: string }[] }) => {
    const therianUser: TherianUser = {
      id: user.id || '',
      username: user.username,
      email: user.email,
      theriotype: user.theriotype || '',
      bio: user.bio || '',
      avatar: user.avatar || '',
      location: user.location || '',
      profileComplete: user.profileComplete,
      traits: user.traits,
    };

    // Save to localStorage immediately so that it persists
    localStorage.setItem("auth_user", JSON.stringify(therianUser));

    setIsAuthenticated(true);
    setLoggedInUser(therianUser);
    setIsProfileSetup(Boolean(user.profileComplete));

    if (user.profileComplete) {
      setActiveTab('home');
    }
  }, []);

  // Handler para post creado
  const handlePostCreated = useCallback(async (data: { content: string; imageUrl?: string }) => {
    if (!loggedInUser) return;
    try {
      const newPost = await PostService.createPost({
        userId: loggedInUser.id,
        content: data.content,
        imageUrl: data.imageUrl
      });
      setPosts((prev) => [newPost, ...prev]);
      setActiveTab('home');
    } catch (e) {
      console.error("Failed to create post", e);
    }
  }, [loggedInUser]);

  const handleComment = useCallback(async (postId: string, text: string) => {
    if (!loggedInUser) return;
    try {
      const comment = await PostService.addComment(postId, { userId: loggedInUser.id, text });
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          return { ...p, comments: [...p.comments, comment] };
        }
        return p;
      }));
    } catch (e) {
      console.error("Failed to add comment", e);
    }
  }, [loggedInUser]);

  const handleReact = useCallback(async (postId: string, type: string) => {
    if (!loggedInUser) return;
    try {
      const res = await PostService.toggleReaction(postId, { userId: loggedInUser.id, type });
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          let reactions = [...p.reactions];
          if (res.message === 'Reaction removed') {
            reactions = reactions.filter(r => !(r.userId === loggedInUser.id && r.type === type));
          } else {
            reactions.push(res.reaction);
          }
          return { ...p, reactions };
        }
        return p;
      }));
    } catch (e) {
      console.error("Failed to toggle reaction", e);
    }
  }, [loggedInUser]);

  const handleProfileSetupComplete = useCallback(async (data: ProfileSetupData) => {
    if (loggedInUser) {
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
    } else {
      console.warn('loggedInUser is null, skipping backend save');
    }

    // Actualizar auth_user en localStorage para persistir el estado
    try {
      const storedUser = JSON.parse(localStorage.getItem("auth_user") || "{}");
      localStorage.setItem("auth_user", JSON.stringify({ ...storedUser, profileComplete: true }));
    } catch (e) {
      console.error('Error updating stored user:', e);
    }

    // Siempre navegar al home, incluso si no hay loggedInUser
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
    AuthService.logout();
    setIsAuthenticated(false);
    setIsProfileSetup(false);
    setLoggedInUser(null);
    setActiveTab('home');
    localStorage.removeItem('token');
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
        return <HomeView
          user={loggedInUser}
          events={events}
          packs={packs}
          posts={posts}
          onJoinEvent={() => { }}
          isDesktop={isDesktop}
          onPostCreated={handlePostCreated}
          onComment={handleComment}
          onReact={handleReact}
        />;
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
        return loggedInUser ? (
          <ProfileView user={loggedInUser} isDesktop={isDesktop} onLogout={handleLogout} />
        ) : null;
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
      case 'create-post':
        return <CreatePostView onPostCreated={(data) => handlePostCreated({ content: data.comment, imageUrl: data.imageUrl })} onCancel={() => setActiveTab('home')} isDesktop={isDesktop} />;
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
