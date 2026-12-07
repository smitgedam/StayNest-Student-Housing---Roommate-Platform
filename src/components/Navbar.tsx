import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useFavorites } from '../context/FavoritesContext';
import { StayNestLogo } from './StayNestLogo';
import { ThemeToggle } from './ThemeToggle';
import { UserAvatar } from './UserAvatar';
import {
  Home,
  UtensilsCrossed,
  Users,
  CalendarCheck,
  MessageSquare,
  UserCheck,
  ShieldAlert,
  LogOut,
  ChevronDown,
  Sparkles,
  Wifi,
  Menu,
  X,
  Building,
  Heart,
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openBookingCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  openBookingCount = 0,
}) => {
  const { user, logout } = useAuth();
  const { totalFavoritesCount } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 4);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const role = user?.role || 'guest';

  return (
    <header className={`sticky top-0 z-50 w-full transform-gpu transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ${
      isScrolled
        ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-md'
        : 'bg-white/85 dark:bg-slate-900/85 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs'
    }`}>
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand + Role */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentTab(user ? 'browse' : 'login')}
              className="flex items-center hover:opacity-95 transition group cursor-pointer"
            >
              <StayNestLogo size="md" showWordmark={true} variant="navbar" />
            </button>

            {user && (
              <span className="hidden sm:inline-block text-xs font-medium text-slate-500 dark:text-slate-400 capitalize bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                {user.role === 'mess_provider' ? 'Mess Provider' : user.role}
              </span>
            )}
          </div>

          {/* Desktop Navigation Links (Only for authenticated users) */}
          {/* Desktop Navigation Links - Tailored for each role */}
          {user && (
            <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
              {/* Role: STUDENT Navigation */}
              {role === 'student' && (
                <>
                  <button
                    onClick={() => setCurrentTab('browse')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'browse'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    Browse
                  </button>

                  <button
                    onClick={() => setCurrentTab('mess')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'mess'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    Mess
                  </button>

                  <button
                    onClick={() => setCurrentTab('favorites')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 relative ${
                      currentTab === 'favorites'
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        currentTab === 'favorites'
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-rose-500'
                      }`}
                    />
                    Favorites
                    {totalFavoritesCount > 0 && (
                      <span className="px-1.5 py-0.2 bg-rose-600 text-white rounded-full text-[10px] font-bold">
                        {totalFavoritesCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setCurrentTab('roommates')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'roommates'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    Roommates
                  </button>

                  <button
                    onClick={() => setCurrentTab('bookings')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 relative ${
                      currentTab === 'bookings'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Bookings
                    {openBookingCount > 0 && (
                      <span className="px-1.5 py-0.2 bg-blue-600 text-white rounded-full text-[10px] font-bold">
                        {openBookingCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setCurrentTab('tools')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'tools'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Campus Tools
                  </button>
                </>
              )}

              {/* Role: OWNER Navigation */}
              {role === 'owner' && (
                <>
                  <button
                    onClick={() => setCurrentTab('dashboard')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 relative ${
                      currentTab === 'dashboard'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    Dashboard
                    {openBookingCount > 0 && (
                      <span className="px-1.5 py-0.2 bg-amber-500 text-white rounded-full text-[10px] font-bold">
                        {openBookingCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setCurrentTab('browse')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'browse'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    Browse
                  </button>

                  <button
                    onClick={() => setCurrentTab('mess')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'mess'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    Mess
                  </button>

                  <button
                    onClick={() => setCurrentTab('favorites')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 relative ${
                      currentTab === 'favorites'
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    Favorites
                  </button>
                </>
              )}

              {/* Role: MESS PROVIDER Navigation */}
              {role === 'mess_provider' && (
                <>
                  <button
                    onClick={() => setCurrentTab('mymess')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'mymess'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    My Mess
                  </button>

                  <button
                    onClick={() => setCurrentTab('mess')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'mess'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    Mess Directory
                  </button>

                  <button
                    onClick={() => setCurrentTab('browse')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'browse'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    Browse
                  </button>

                  <button
                    onClick={() => setCurrentTab('favorites')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 relative ${
                      currentTab === 'favorites'
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    Favorites
                  </button>
                </>
              )}

              {/* Role: ADMIN Navigation */}
              {role === 'admin' && (
                <>
                  <button
                    onClick={() => setCurrentTab('admin_verifications')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'admin_verifications'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    Verification Queue
                  </button>

                  <button
                    onClick={() => setCurrentTab('admin_reports')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'admin_reports'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Reports
                  </button>

                  <button
                    onClick={() => setCurrentTab('browse')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'browse'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    Browse
                  </button>

                  <button
                    onClick={() => setCurrentTab('mess')}
                    className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                      currentTab === 'mess'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                        : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    Mess
                  </button>
                </>
              )}

              {/* Chat Available for all authenticated roles */}
              <button
                onClick={() => setCurrentTab('chat')}
                className={`px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 ${
                  currentTab === 'chat'
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                    : 'text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Chat
              </button>
            </nav>
          )}

          {/* User Account / Dark Mode Toggle Actions */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            {/* Dark Mode Button */}
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentTab('profile')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 border transition ${
                    currentTab === 'profile'
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 font-bold'
                      : 'border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <UserAvatar src={user.avatarUrl} name={user.name} role={user.role} size="sm" />
                  <span className="truncate max-w-[120px]">{user.name}</span>
                </button>

                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-gray-400 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentTab('login')}
                  className="px-3.5 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentTab('register')}
                  className="px-3.5 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Actions & Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 pt-2 pb-5 space-y-1 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md max-h-[calc(100vh-4rem)] overflow-y-auto shadow-xl transition-all">
          {/* Role: STUDENT Mobile Navigation */}
          {role === 'student' && (
            <>
              <button
                onClick={() => { setCurrentTab('browse'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Home className="w-4 h-4" /> Browse Properties
              </button>
              <button
                onClick={() => { setCurrentTab('mess'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" /> Mess Directory
              </button>
              <button
                onClick={() => { setCurrentTab('favorites'); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium flex items-center justify-between ${
                  currentTab === 'favorites'
                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 font-semibold'
                    : 'text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> My Favorites
                </span>
                {totalFavoritesCount > 0 && (
                  <span className="px-1.5 py-0.2 bg-rose-600 text-white rounded-full text-[10px] font-bold">
                    {totalFavoritesCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => { setCurrentTab('roommates'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Users className="w-4 h-4" /> Roommates
              </button>
              <button
                onClick={() => { setCurrentTab('bookings'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4" /> My Bookings
                </span>
                {openBookingCount > 0 && (
                  <span className="px-1.5 py-0.2 bg-blue-600 text-white rounded-full text-[10px] font-bold">
                    {openBookingCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => { setCurrentTab('tools'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Campus Tools
              </button>
            </>
          )}

          {/* Role: OWNER Mobile Navigation */}
          {role === 'owner' && (
            <>
              <button
                onClick={() => { setCurrentTab('dashboard'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Building className="w-4 h-4" /> Owner Dashboard
                </span>
                {openBookingCount > 0 && (
                  <span className="px-1.5 py-0.2 bg-amber-500 text-white rounded-full text-[10px] font-bold">
                    {openBookingCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => { setCurrentTab('browse'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Home className="w-4 h-4" /> Browse Properties
              </button>
              <button
                onClick={() => { setCurrentTab('mess'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" /> Mess Directory
              </button>
              <button
                onClick={() => { setCurrentTab('favorites'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Heart className="w-4 h-4 text-rose-500" /> My Favorites
              </button>
            </>
          )}

          {/* Role: MESS PROVIDER Mobile Navigation */}
          {role === 'mess_provider' && (
            <>
              <button
                onClick={() => { setCurrentTab('mymess'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" /> My Mess Listings
              </button>
              <button
                onClick={() => { setCurrentTab('mess'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" /> Mess Directory
              </button>
              <button
                onClick={() => { setCurrentTab('browse'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Home className="w-4 h-4" /> Browse Properties
              </button>
              <button
                onClick={() => { setCurrentTab('favorites'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Heart className="w-4 h-4 text-rose-500" /> My Favorites
              </button>
            </>
          )}

          {/* Role: ADMIN Mobile Navigation */}
          {role === 'admin' && (
            <>
              <button
                onClick={() => { setCurrentTab('admin_verifications'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UserCheck className="w-4 h-4" /> Verification Queue
              </button>
              <button
                onClick={() => { setCurrentTab('admin_reports'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" /> Reports
              </button>
              <button
                onClick={() => { setCurrentTab('browse'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <Home className="w-4 h-4" /> Browse Properties
              </button>
              <button
                onClick={() => { setCurrentTab('mess'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" /> Mess Directory
              </button>
            </>
          )}

          {/* Chat Available for all */}
          <button
            onClick={() => { setCurrentTab('chat'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" /> Chat
          </button>

          <div className="pt-2 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
            {user ? (
              <>
                <button
                  onClick={() => { setCurrentTab('profile'); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2.5 text-sm font-medium text-gray-800 dark:text-slate-200"
                >
                  <UserAvatar src={user.avatarUrl} name={user.name} role={user.role} size="sm" />
                  <span>{user.name}</span>
                </button>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="text-xs text-red-600 dark:text-red-400 font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 w-full">
                <button
                  onClick={() => { setCurrentTab('login'); setMobileMenuOpen(false); }}
                  className="flex-1 py-1.5 text-center text-sm border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 rounded"
                >
                  Login
                </button>
                <button
                  onClick={() => { setCurrentTab('register'); setMobileMenuOpen(false); }}
                  className="flex-1 py-1.5 text-center text-sm bg-blue-600 text-white rounded"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

