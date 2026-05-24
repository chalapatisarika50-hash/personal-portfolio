import React, { useState } from 'react';
import { 
  Menu, X, Sun, Moon, Sparkles, LogIn, LogOut, User, 
  Home, Sliders, Briefcase, Award, Trophy, Wrench, 
  MessageSquare, BookOpen, Mail 
} from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  currentSection: string;
  setCurrentSection: (section: string) => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
  onOpenLogin: () => void;
  onToggleAdminView: () => void;
  isAdminViewActive: boolean;
}

export default function Header({
  isDarkMode,
  setIsDarkMode,
  currentSection,
  setCurrentSection,
  isAdminLoggedIn,
  onLogout,
  onOpenLogin,
  onToggleAdminView,
  isAdminViewActive
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'hero', name: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'about', name: 'About Me', icon: <User className="w-4 h-4" /> },
    { id: 'skills', name: 'Skills', icon: <Sliders className="w-4 h-4" /> },
    { id: 'projects', name: 'Projects', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', name: 'Education', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'certifications', name: 'Certifications', icon: <Award className="w-4 h-4" /> },
    { id: 'experience', name: 'Experience', icon: <Trophy className="w-4 h-4" /> },
    { id: 'contact', name: 'Contact', icon: <Mail className="w-4 h-4" /> }
  ];

  const handleNavClick = (sectionId: string) => {
    setCurrentSection(sectionId);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll support
    if (isAdminViewActive) {
      onToggleAdminView(); // Close admin panel to navigate
    }
    
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <>
      {/* 1. DESKTOP FIXED SIDEBAR NAVIGATION */}
      <aside className={`fixed top-0 left-0 h-screen w-80 z-45 border-r hidden lg:flex flex-col justify-between transition-all duration-300 ${
        isDarkMode 
          ? 'bg-slate-905 border-slate-850 text-white' 
          : 'bg-zinc-50 border-zinc-200 text-zinc-900 bg-opacity-70 backdrop-blur-xl'
      }`}>
        {/* Top brand & profile portrait container */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center text-center pb-6 border-b dark:border-slate-850 border-zinc-200/80">
            <div className="relative mb-3.5 group">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-indigo-550 to-teal-400 rounded-full blur-[8px] opacity-40 group-hover:opacity-75 transition-opacity"></div>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                alt="Alex Morgan" 
                referrerPolicy="referrer"
                className="relative w-20 h-20 rounded-full object-cover border-2 dark:border-slate-800 border-zinc-300 shadow-md grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
            
            <h1 className="text-xl font-black tracking-tight font-display">
              Alex Morgan<span className="text-indigo-600 font-extrabold font-sans">.</span>
            </h1>
            <p className="text-xs font-bold text-indigo-600 dark:text-teal-400 font-mono tracking-wide mt-1 uppercase">
              Full Stack Developer
            </p>
          </div>

          {/* Navigation link stacks */}
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = currentSection === item.id && !isAdminViewActive;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 text-left group ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/15'
                      : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-350 dark:hover:bg-slate-850 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <span className={`transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-teal-450'
                  }`}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom controls and settings deck */}
        <div className="p-6 border-t dark:border-slate-850 border-zinc-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-widest">THEME & ACCESS</span>
            
            {/* Dark Mode Icon Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl border transition-all duration-200 ${
                isDarkMode 
                  ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-750' 
                  : 'bg-zinc-50 border-zinc-200 text-zinc-650 hover:bg-zinc-100'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 animate-spin-slow" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Admin Integration Gate */}
          {isAdminLoggedIn ? (
            <div className="flex flex-col gap-2">
              <button
                onClick={onToggleAdminView}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  isAdminViewActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 dark:bg-emerald-500/5 dark:text-emerald-400'
                }`}
              >
                <User className="w-4 h-4" />
                <span>{isAdminViewActive ? 'Exit Admin View' : 'Access Admin Dashboard'}</span>
              </button>
              <button
                onClick={onLogout}
                className="w-full py-2 border dark:border-slate-800 border-zinc-200 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center justify-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout Session</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 border ${
                isDarkMode
                  ? 'bg-slate-800 border-slate-700 hover:bg-slate-750 text-white'
                  : 'bg-white border-zinc-200 hover:bg-zinc-50 text-zinc-700'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Admin Gateway Login</span>
            </button>
          )}
        </div>
      </aside>

      {/* 2. MOBILE RESPONSIVE TOP STICKY NAVBAR */}
      <header className={`sticky top-0 z-45 border-b lg:hidden transition-all duration-300 ${
        isDarkMode 
          ? 'bg-slate-900/95 border-slate-850 text-white' 
          : 'bg-white/95 border-zinc-200 text-zinc-900'
      } backdrop-blur-md`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            
            {/* Logo Brand / Simple info */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleNavClick('hero')}>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                alt="Alex Morgan Thumb" 
                className="w-8 h-8 rounded-full object-cover border-2 border-indigo-505"
              />
              <div>
                <span className="text-[9px] font-bold tracking-wider text-indigo-550 uppercase block leading-none">Full Stack Architect</span>
                <h1 className="text-sm font-extrabold tracking-tight">Alex Morgan<span className="text-indigo-605">.</span></h1>
              </div>
            </div>

            {/* Controls Gate */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-1.5 rounded-xl border transition-all ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-zinc-100 border-zinc-200 text-zinc-650'
                }`}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Admin Gate for quick diagnostic access on Mobile */}
              {isAdminLoggedIn && (
                <button
                  onClick={onToggleAdminView}
                  className={`p-1.5 rounded-xl border text-xs font-semibold ${
                    isAdminViewActive ? 'bg-indigo-600 text-white' : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                  }`}
                >
                  <User className="w-4 h-4" />
                </button>
              )}

              {/* Hamburger Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-1.5 rounded-xl border transition-all ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-zinc-200' : 'bg-zinc-100 border-zinc-250'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Drawer Menu Panel */}
        {isMobileMenuOpen && (
          <div className={`border-t px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto animate-fadeIn ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-zinc-200'
          }`}>
            {navigationItems.map((item) => {
              const isActive = currentSection === item.id && !isAdminViewActive;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-zinc-650 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-slate-850'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-zinc-400'}>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              );
            })}
            <div className="pt-3 border-t dark:border-slate-850 border-zinc-150 flex flex-col gap-2">
              {isAdminLoggedIn ? (
                <button
                  onClick={onLogout}
                  className="w-full py-2 rounded-xl text-center text-xs font-bold bg-rose-500/10 text-red-500"
                >
                  Logout Session
                </button>
              ) : (
                <button
                  onClick={onOpenLogin}
                  className="w-full py-2 rounded-xl text-center text-xs font-bold bg-indigo-50 dark:bg-slate-850 text-indigo-605 dark:text-indigo-400"
                >
                  Admin Portal Login
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
