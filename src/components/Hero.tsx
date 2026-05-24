import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, Download, Mail, ArrowRight, ShieldCheck, Cpu, Terminal } from 'lucide-react';

interface HeroProps {
  isDarkMode: boolean;
  onHireMeClick: () => void;
}

export default function Hero({ isDarkMode, onHireMeClick }: HeroProps) {
  // Simple typing carousel
  const phrases = [
    "Full-Stack Software Architect",
    "Secure API Integrations Lead",
    "Expert Systems Engineer",
    "Advanced Web Interfaces Designer"
  ];
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = phrases[currentIdx];

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(fullText.substring(0, typedText.length + 1));
        if (typedText === fullText) {
          // Pause at peak
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        setTypedText(fullText.substring(0, typedText.length - 1));
        if (typedText === "") {
          setIsDeleting(false);
          setCurrentIdx((currentIdx + 1) % phrases.length);
        }
      }

      setTypeSpeed(isDeleting ? 40 : 80);
    };

    timer = setTimeout(handleType, typeSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentIdx]);

  return (
    <section 
      id="hero" 
      className={`relative min-h-[90vh] flex items-center overflow-hidden py-16 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-radial from-slate-900 via-slate-950 to-black text-white' 
          : 'bg-radial from-indigo-50/40 via-white to-zinc-50 text-zinc-900'
      }`}
    >
      
      {/* Decorative Blur Spheres */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-[10%] left-[10%] w-[35vw] h-[35vw] bg-indigo-500/20 rounded-full blur-[110px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-emerald-400/10 rounded-full blur-[130px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main profile introduction */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Work Emblem */}
            <div className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              isDarkMode 
                ? 'bg-slate-800 border border-slate-700 text-indigo-400' 
                : 'bg-indigo-50 border border-indigo-100 text-indigo-600'
            }`}>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Contract Projects in Q3 2026</span>
            </div>

            {/* Display Typography */}
            <div className="space-y-3">
              <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 block tracking-widest uppercase">
                Welcome to my engineering suite
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.1]">
                Delivering Secure, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-teal-300">
                  Resilient Applications
                </span>
              </h2>
              
              {/* Dynamic typed output block */}
              <div className="h-10 flex items-center justify-center lg:justify-start gap-1">
                <span className="text-base font-mono text-indigo-600 dark:text-teal-400 font-semibold">{'>'}</span>
                <span className="text-lg md:text-xl font-mono text-zinc-700 dark:text-zinc-200 font-semibold">
                  {typedText}
                </span>
                <span className="w-1.5 h-5 bg-indigo-600 dark:bg-teal-400 animate-blink"></span>
              </div>
            </div>

            {/* Concise description */}
            <p className="text-sm md:text-base text-zinc-650 dark:text-zinc-305 max-w-2xl leading-relaxed">
              Hi, I'm <strong className="text-zinc-900 dark:text-white">Alex Morgan</strong>. I orchestrate cloud architecture, scale high-throughput Express.js services, set up robust authentication systems, and design gorgeous glassmorphism UI/UX canvases that look premium across devices.
            </p>

            {/* Premium Bento Statistics Section */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 max-w-3xl">
              {[
                { count: "45+", label: "Projects Completed", color: "text-indigo-600 dark:text-teal-400" },
                { count: "25+", label: "Technologies Mastered", color: "text-indigo-600 dark:text-indigo-400" },
                { count: "10+", label: "Certificates Earned", color: "text-indigo-600 dark:text-amber-400" },
                { count: "38+", label: "GitHub Repos", color: "text-indigo-600 dark:text-sky-450" },
                { count: "2", label: "Internships Completed", color: "text-indigo-600 dark:text-emerald-400" }
              ].map((stat, sIdx) => (
                <div 
                  key={sIdx} 
                  className={`p-3.5 rounded-xl border text-center transition-all hover:scale-105 duration-350 ${
                    isDarkMode 
                      ? 'bg-slate-900/40 border-slate-850 hover:bg-slate-900/70 hover:border-slate-800' 
                      : 'bg-zinc-50 border-zinc-200/80 hover:bg-zinc-100/30 hover:border-zinc-300'
                  }`}
                >
                  <p className={`text-xl sm:text-2xl font-extrabold font-display leading-none tracking-tight ${stat.color}`}>
                    {stat.count}
                  </p>
                  <p className="text-[9px] font-bold text-zinc-400 uppercase mt-2 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Actions Panel */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
              <button
                onClick={onHireMeClick}
                className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Mail className="w-4.5 h-4.5" />
                <span>Hire Me Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className={`w-full sm:w-auto px-6 py-3.5 border font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all ${
                  isDarkMode 
                    ? 'border-slate-700 bg-slate-800 text-white hover:bg-slate-750' 
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 shadow-sm'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Download className="w-4.5 h-4.5 text-zinc-500" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social linkages indicator */}
            <div className="flex items-center justify-center lg:justify-start gap-4 text-zinc-450 pt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">CONNECT SECURELY:</span>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: <Github className="w-4 h-4" />, link: "https://github.com", name: "GitHub" },
                  { icon: <Linkedin className="w-4 h-4" />, link: "https://linkedin.com", name: "LinkedIn" },
                  { icon: <Twitter className="w-4 h-4" />, link: "https://twitter.com", name: "Twitter" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-2 rounded-xl transition-all ${
                      isDarkMode 
                        ? 'bg-slate-800/80 hover:bg-slate-700 text-zinc-300 hover:text-white' 
                        : 'bg-white border border-zinc-200/80 hover:bg-zinc-50 text-zinc-650 hover:text-zinc-900 shadow-xs'
                    }`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Profile Graphics Frame (Right Column) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 relative">
              
              {/* Outer decorative neon border */}
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-teal-400 rounded-3xl blur-[12px] opacity-40 animate-pulse"></div>
              
              {/* Portrait Box */}
              <div className={`absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border ${
                isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-zinc-200 bg-white'
              }`}>
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                  alt="Alex Morgan - Portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700" 
                />
              </div>

              {/* Floating microchips indicators */}
              <div className={`absolute -top-4 -right-4 p-3.5 rounded-2xl shadow-xl flex items-center gap-3 transition-colors ${
                isDarkMode ? 'bg-slate-850 border border-slate-700 text-white' : 'bg-white border border-zinc-250 text-zinc-800'
              }`}>
                <Cpu className="w-5 h-5 text-indigo-500 animate-spin-slow" />
                <div className="leading-tight">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">SYSTEM ENGINE</p>
                  <p className="text-xs font-bold mt-1">Docker & Express</p>
                </div>
              </div>

              <div className={`absolute -bottom-4 -left-4 p-3.5 rounded-2xl shadow-xl flex items-center gap-3 transition-colors ${
                isDarkMode ? 'bg-slate-850 border border-slate-700 text-indigo-300' : 'bg-white border border-zinc-250 text-indigo-600'
              }`}>
                <Terminal className="w-5 h-5 text-emerald-400" />
                <div className="leading-tight">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">TRUST SCORE</p>
                  <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 mt-1">✓ Verified Architect</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
