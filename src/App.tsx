import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeToggle } from './components/ThemeToggle';
import { StayNestLogo } from './components/StayNestLogo';
import { Navbar } from './components/Navbar';
import { BrowsePage } from './pages/BrowsePage';
import { MessDirectoryPage } from './pages/MessDirectoryPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { RoommatesPage } from './pages/RoommatesPage';
import { OwnerDashboardPage } from './pages/OwnerDashboardPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { MyMessPage } from './pages/MyMessPage';
import { ChatPage } from './pages/ChatPage';
import { AdminPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';
import { StudentHubPage } from './pages/StudentHubPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { LandingPage } from './pages/LandingPage';
import { MessProvider } from './types';

function MainApp() {
  const { user, token, isLoading } = useAuth();
  const [unauthView, setUnauthView] = useState<'landing' | 'login' | 'register'>('landing');
  const [initialRegisterRole, setInitialRegisterRole] = useState<'student' | 'owner' | 'mess_provider'>('student');
  const [currentTab, setCurrentTab] = useState<string>('browse');

  // Chat navigation state
  const [chatRecipientId, setChatRecipientId] = useState<string | null>(null);
  const [chatPropertyId, setChatPropertyId] = useState<string | null>(null);

  // Selected mess navigation
  const [selectedMess, setSelectedMess] = useState<MessProvider | null>(null);

  // Open booking count for badge
  const [openBookingCount, setOpenBookingCount] = useState<number>(0);

  // Sync role defaults upon initial login
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        setCurrentTab('admin_verifications');
      } else if (user.role === 'owner') {
        setCurrentTab('dashboard');
      } else if (user.role === 'mess_provider') {
        setCurrentTab('mymess');
      } else {
        setCurrentTab('browse');
      }
    }
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!token || !user) return;
    const fetchCounts = async () => {
      try {
        if (user.role === 'student') {
          const res = await fetch('/api/bookings/sent', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = await res.json();
            setOpenBookingCount(data.filter((b: any) => b.status === 'pending' || b.status === 'accepted').length);
          }
        } else if (user.role === 'owner') {
          const res = await fetch('/api/bookings/received', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = await res.json();
            setOpenBookingCount(data.filter((b: any) => b.status === 'pending').length);
          }
        }
      } catch {
        // ignore
      }
    };
    fetchCounts();
  }, [token, user?.role]);

  const handleOpenChat = (userId: string, propertyId?: string) => {
    setChatRecipientId(userId);
    setChatPropertyId(propertyId || null);
    setCurrentTab('chat');
  };

  const handleViewMessDetails = (mess: MessProvider) => {
    setSelectedMess(mess);
    setCurrentTab('mess');
  };

  // Keep-alive lazy caching: tabs mount on-demand when first visited, then stay cached for instant 0ms switching
  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(() => new Set([currentTab]));
  const scrollPositions = React.useRef<Record<string, number>>({});

  useEffect(() => {
    setVisitedTabs((prev) => {
      if (prev.has(currentTab)) return prev;
      const next = new Set(prev);
      next.add(currentTab);
      return next;
    });
  }, [currentTab]);

  const handleTabChange = (newTab: string) => {
    if (newTab === currentTab) return;
    scrollPositions.current[currentTab] = window.scrollY;
    setCurrentTab(newTab);
    window.requestAnimationFrame(() => {
      const savedY = scrollPositions.current[newTab] || 0;
      window.scrollTo({ top: savedY, behavior: 'auto' });
    });
  };

  // Loading Splash Screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-blue-600 dark:text-blue-400">Loading StayNest...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated State: Landing Page or Login / Register
  if (!user) {
    if (unauthView === 'landing') {
      return (
        <LandingPage
          onNavigateToLogin={() => setUnauthView('login')}
          onNavigateToRegister={(role) => {
            if (role) setInitialRegisterRole(role);
            setUnauthView('register');
          }}
        />
      );
    }

    if (unauthView === 'login') {
      return (
        <LoginPage
          onSwitchToRegister={() => setUnauthView('register')}
          onBackToLanding={() => setUnauthView('landing')}
          onSuccess={() => {}}
        />
      );
    }

    return (
      <RegisterPage
        onSwitchToLogin={() => setUnauthView('login')}
        onBackToLanding={() => setUnauthView('landing')}
        initialRole={initialRegisterRole}
        onSuccess={() => {}}
      />
    );
  }

  // Authenticated State: Full Access based on Role with Sticky Navbar and Fast Transitions
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        openBookingCount={openBookingCount}
      />

      <main className="flex-1 pb-16 relative">
        {visitedTabs.has('browse') && (
          <div
            className={`w-full ${currentTab === 'browse' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'browse'}
          >
            <BrowsePage
              onOpenChat={handleOpenChat}
              onOpenBookings={() => handleTabChange('bookings')}
              onViewMessDetails={handleViewMessDetails}
            />
          </div>
        )}

        {visitedTabs.has('mess') && (
          <div
            className={`w-full ${currentTab === 'mess' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'mess'}
          >
            <MessDirectoryPage
              onOpenChat={handleOpenChat}
              selectedMess={selectedMess}
            />
          </div>
        )}

        {visitedTabs.has('favorites') && (
          <div
            className={`w-full ${currentTab === 'favorites' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'favorites'}
          >
            <FavoritesPage
              onOpenChat={handleOpenChat}
              onNavigateTab={handleTabChange}
              onViewMessDetails={handleViewMessDetails}
            />
          </div>
        )}

        {visitedTabs.has('roommates') && (
          <div
            className={`w-full ${currentTab === 'roommates' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'roommates'}
          >
            <RoommatesPage
              onOpenChat={handleOpenChat}
              onOpenProfile={() => handleTabChange('profile')}
            />
          </div>
        )}

        {visitedTabs.has('dashboard') && (
          <div
            className={`w-full ${currentTab === 'dashboard' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'dashboard'}
          >
            <OwnerDashboardPage />
          </div>
        )}

        {visitedTabs.has('bookings') && (
          <div
            className={`w-full ${currentTab === 'bookings' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'bookings'}
          >
            <MyBookingsPage />
          </div>
        )}

        {visitedTabs.has('mymess') && (
          <div
            className={`w-full ${currentTab === 'mymess' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'mymess'}
          >
            <MyMessPage />
          </div>
        )}

        {visitedTabs.has('tools') && (
          <div
            className={`w-full ${currentTab === 'tools' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'tools'}
          >
            <StudentHubPage
              onNavigateTab={handleTabChange}
              onOpenChat={handleOpenChat}
            />
          </div>
        )}

        {visitedTabs.has('chat') && (
          <div
            className={`w-full ${currentTab === 'chat' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'chat'}
          >
            <ChatPage
              initialRecipientId={chatRecipientId}
              initialPropertyId={chatPropertyId}
            />
          </div>
        )}

        {visitedTabs.has('admin_verifications') && (
          <div
            className={`w-full ${currentTab === 'admin_verifications' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'admin_verifications'}
          >
            <AdminPage initialSubTab="verifications" />
          </div>
        )}

        {visitedTabs.has('admin_reports') && (
          <div
            className={`w-full ${currentTab === 'admin_reports' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'admin_reports'}
          >
            <AdminPage initialSubTab="reports" />
          </div>
        )}

        {visitedTabs.has('profile') && (
          <div
            className={`w-full ${currentTab === 'profile' ? 'block page-transition' : 'hidden'}`}
            aria-hidden={currentTab !== 'profile'}
          >
            <ProfilePage />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>StayNest © 2026 — Verified Student Housing, Live Availability & Mess Directory</span>
          <span className="text-slate-500 dark:text-slate-400">Verified Campus Living Ecosystem</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <SocketProvider>
            <MainApp />
          </SocketProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
