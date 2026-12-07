import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, BookOpen, Users, Home, Info, Menu, X, Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const location = useLocation();
  const { socketConnected } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/stories', label: 'Stories', icon: BookOpen },
    { path: '/random-chat', label: 'Random Chat', icon: MessageCircle },
    { path: '/private-room', label: 'Private Room', icon: Users },
    { path: '/about', label: 'About', icon: Info },
  ];

  return (
    <header className="bg-slate-900/40 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50 transition-colors">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Clickable Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 group focus:outline-none focus:ring-2 focus:ring-white/50 rounded-xl p-1 -ml-1 transition-all"
            aria-label="SpeakUp Home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-slate-950/40 rounded-[10px] flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                SpeakUp
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-purple-200/80 -mt-1 hidden sm:block">
                Anonymous &amp; Free
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1.5" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-white text-purple-700 font-semibold shadow-md shadow-black/10'
                      : 'text-white/90 hover:text-white hover:bg-white/15'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Connection Status Pill */}
            <div
              className={`ml-3 px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center space-x-1.5 border ${
                socketConnected
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
              }`}
              title={socketConnected ? 'Connected to chat server' : 'Connecting to chat server...'}
            >
              {socketConnected ? (
                <>
                  <Wifi className="w-3 h-3 text-emerald-400" />
                  <span>Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-amber-400" />
                  <span>Connecting</span>
                </>
              )}
            </div>
          </nav>

          {/* Mobile Right Controls: Status & Hamburger Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                socketConnected ? 'bg-emerald-400 ring-2 ring-emerald-400/40' : 'bg-amber-400 animate-pulse'
              }`}
              title={socketConnected ? 'Online' : 'Connecting'}
            />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/50 transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-2xl animate-fade-in shadow-2xl">
          <nav className="container mx-auto px-4 py-4 space-y-1.5" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl font-medium text-base transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10 px-2 flex items-center justify-between text-xs text-white/60">
              <span>Server Status:</span>
              <span className={`font-semibold ${socketConnected ? 'text-emerald-400' : 'text-amber-400'}`}>
                {socketConnected ? 'Connected & Ready' : 'Connecting...'}
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
