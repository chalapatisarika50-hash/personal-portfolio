import React from 'react';
import { Mail, Github, Linkedin, Twitter, Sparkles, MapPin, Phone, ShieldCheck } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
  onNavClick: (sectId: string) => void;
}

export default function Footer({ isDarkMode, onNavClick }: FooterProps) {
  
  const quickLinks = [
    { id: 'hero', name: 'Home' },
    { id: 'about', name: 'About me' },
    { id: 'skills', name: 'Skills' },
    { id: 'projects', name: 'Projects' },
    { id: 'education', name: 'Education' },
    { id: 'certifications', name: 'Certifications' },
    { id: 'experience', name: 'Experience' },
    { id: 'contact', name: 'Contact' }
  ];

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-slate-950 border-slate-900 text-white' 
        : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10">
          
          {/* Brand col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-600 text-white rounded-lg flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <span className="text-base font-extrabold tracking-tight font-display">Alex Morgan<span className="text-indigo-600">.</span></span>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm">
              An advanced personal software architect catalog. Scaled behind a file-system backend using modular and strongly typed ES6 React components.
            </p>

            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 font-semibold uppercase tracking-widest bg-zinc-50 dark:bg-slate-900 border border-zinc-150 dark:border-slate-850 p-2.5 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>SSL SECURED ARCHIVE LAYER 1.0</span>
            </div>
          </div>

          {/* Quick links col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-605 dark:text-teal-400 font-mono">Quick Anchors</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map((lnk) => (
                <button
                  key={lnk.id}
                  onClick={() => onNavClick(lnk.id)}
                  className="text-left text-xs text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-teal-300 font-semibold transition-colors cursor-pointer"
                >
                  {lnk.name}
                </button>
              ))}
            </div>
          </div>

          {/* Coordinates col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-605 dark:text-teal-400 font-mono">Specifications</h4>
            <div className="space-y-3.5 text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>San Francisco, California</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-400" />
                <a href="mailto:alex.morgan@portfolio.pro" className="hover:underline">alex.morgan@portfolio.pro</a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-400" />
                <span>+1 (415) 555-0199</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider bar */}
        <hr className={`border-t ${isDarkMode ? 'border-slate-900' : 'border-zinc-150'}`} />

        {/* Bottom footer credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-zinc-405 font-medium font-mono">
          <p>© {new Date().getFullYear()} Alex Morgan Portfolio Suite. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">LinkedIn</a>
            <span>•</span>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">Twitter</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
