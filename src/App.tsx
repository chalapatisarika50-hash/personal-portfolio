import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import BlogSection from './components/Blog';
import Contact from './components/Contact';
import AdminDashboard from './components/AdminDashboard';
import AdminLoginModal from './components/AdminLoginModal';
import Footer from './components/Footer';
import AIAssistantWidget from './components/AIAssistantWidget';

import { Project, Certificate, Blog } from './types';
import { ArrowUp, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';

export default function App() {
  // Global appearance values
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('isDarkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark theme
  });

  // Active highlighted section identifier
  const [currentSection, setCurrentSection] = useState<string>('hero');

  // Administrator login validation triggers
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return !!localStorage.getItem('adminToken');
  });
  const [adminToken, setAdminToken] = useState<string>(() => {
    return localStorage.getItem('adminToken') || '';
  });
  const [adminUser, setAdminUser] = useState<any>(() => {
    const saved = localStorage.getItem('adminUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdminViewActive, setIsAdminViewActive] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  // Database models list
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);

  // Individual loading flags
  const [isLoadingApp, setIsLoadingApp] = useState<boolean>(true);
  const [isLoadingProjects, setIsLoadingProjects] = useState<boolean>(false);
  const [isLoadingCertificates, setIsLoadingCertificates] = useState<boolean>(false);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState<boolean>(false);

  // Back-to-top vertical coordinates display toggle
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Sync state triggers
  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Synchronize entire client database collections from Express endpoints
  const fetchGlobalCollections = async () => {
    try {
      setIsLoadingProjects(true);
      setIsLoadingCertificates(true);
      setIsLoadingBlogs(true);

      // Projects
      const projRes = await fetch('/api/projects');
      if (projRes.ok) {
        const projData = await projRes.json();
        setProjects(projData);
      }

      // Certifications
      const certRes = await fetch('/api/certificates');
      if (certRes.ok) {
        const certData = await certRes.json();
        setCertificates(certData);
      }

      // Blogs
      const blogRes = await fetch('/api/blogs');
      if (blogRes.ok) {
        const blogData = await blogRes.json();
        setBlogs(blogData);
      }

    } catch (error) {
      console.error('Error fetching dynamic database elements:', error);
    } finally {
      setIsLoadingProjects(false);
      setIsLoadingCertificates(false);
      setIsLoadingBlogs(false);
    }
  };

  // Run initial boot routine
  useEffect(() => {
    const initBoot = async () => {
      await fetchGlobalCollections();
      // Simple timeout for the premium loading screen
      setTimeout(() => {
        setIsLoadingApp(false);
      }, 950);
    };

    initBoot();
  }, []);

  // Track window scroll coordinates for highlighting header tabs & displaying back to top
  useEffect(() => {
    const handleScroll = () => {
      // 1. Core scroll toggle back to top
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // 2. Observer highlight section anchors
      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'certifications', 'experience', 'contact'];
      const scrollPos = window.scrollY + 180; // offset the header height

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setCurrentSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Admin session authentication success handler
  const handleAdminSuccess = (token: string, userData: any) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminUser', JSON.stringify(userData));
    setAdminToken(token);
    setAdminUser(userData);
    setIsAdminLoggedIn(true);
    setIsAdminViewActive(true); // Direct enter workspace on success
  };

  // Admin exit routine
  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setAdminToken('');
    setAdminUser(null);
    setIsAdminLoggedIn(false);
    setIsAdminViewActive(false);
  };

  const handleScrollToSection = (sectionId: string) => {
    setCurrentSection(sectionId);
    setIsAdminViewActive(false); // Make sure admin dashboard swaps back
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  // Back to top scroll handler
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Page level premium loading splash
  if (isLoadingApp) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white font-mono animate-fadeIn">
        <div className="relative flex flex-col items-center space-y-6">
          {/* Logo animation */}
          <div className="p-4 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-600/30 animate-bounce flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white animate-spin-slow" />
          </div>
          
          <div className="text-center space-y-2">
            <h1 className="text-lg font-extrabold tracking-widest uppercase">Alex Morgan</h1>
            <p className="text-xs text-indigo-400 font-bold tracking-tight">Initializing secure backend files, databases & UI elements...</p>
          </div>

          {/* Simple load metrics indicator */}
          <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-505 to-teal-400 rounded-full w-2/3 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950 text-white' : 'bg-white text-zinc-900'
    }`}>
      
      {/* GLOBAL HEADER / SIDEBAR NAV */}
      <Header
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onToggleAdminView={() => setIsAdminViewActive(!isAdminViewActive)}
        isAdminViewActive={isAdminViewActive}
      />

      {/* RIGHT SIDE RESPONSIVE CONTENT CONTAINER */}
      <div className="flex-grow lg:pl-80 flex flex-col min-w-0">
        <main className="flex-grow">
          {isAdminViewActive && isAdminLoggedIn ? (
            /* Render full control admin dashboard workspace */
            <AdminDashboard
              isDarkMode={isDarkMode}
              adminToken={adminToken}
              onRefreshData={fetchGlobalCollections}
              allProjects={projects}
              allCertificates={certificates}
              allBlogs={blogs}
            />
          ) : (
            /* Render primary developer portfolio client layouts */
            <div className="animate-fadeIn">
              
              <Hero 
                isDarkMode={isDarkMode} 
                onHireMeClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }} 
              />
              
              <About isDarkMode={isDarkMode} />
              
              <Skills isDarkMode={isDarkMode} />
              
              <Projects 
                isDarkMode={isDarkMode} 
                projects={projects} 
                isLoading={isLoadingProjects} 
              />
              
              <Education isDarkMode={isDarkMode} />
              
              <Certifications 
                isDarkMode={isDarkMode} 
                certificates={certificates} 
                isLoading={isLoadingCertificates} 
              />
              
              <Experience isDarkMode={isDarkMode} />
              
              <Contact isDarkMode={isDarkMode} />

            </div>
          )}
        </main>

        {/* GLOBAL FOOTER */}
        <Footer 
          isDarkMode={isDarkMode} 
          onNavClick={handleScrollToSection} 
        />
      </div>

      {/* ADMIN SESSION CREDENTIAL DIALOG TRIGGER */}
      <AdminLoginModal
        isDarkMode={isDarkMode}
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleAdminSuccess}
      />

      {/* INTELLIGENT AI PORTFOLIO CHAT COMPANION */}
      <AIAssistantWidget isDarkMode={isDarkMode} />

      {/* FLOATING ACTION BUTTONS BACK TO TOP */}
      {showBackToTop && (
        <button
          onClick={handleBackToTop}
          className={`fixed bottom-6 right-24 p-3 rounded-xl border z-40 shadow-xl transition-all hover:-translate-y-1 hover:scale-105 hover:bg-opacity-100 cursor-pointer ${
            isDarkMode 
              ? 'bg-slate-900/80 border-slate-800 text-teal-400 hover:bg-slate-800' 
              : 'bg-white/80 border-zinc-200 text-indigo-605 hover:bg-zinc-50'
          } backdrop-blur-md`}
          title="Top scroll shortcut"
        >
          <ArrowUp className="w-5 h-5 animate-bounce" />
        </button>
      )}

    </div>
  );
}
