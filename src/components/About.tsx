import React from 'react';
import { Target, Milestone, ShieldCheck, Cpu, Code2, Globe } from 'lucide-react';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  const personalInfo = [
    { label: 'Name', value: 'Alex Morgan' },
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Location', value: 'San Francisco, California' },
    { label: 'Email', value: 'alex.morgan@portfolio.pro' },
    { label: 'Experience', value: '6+ Years Experience' }
  ];

  const myGoals = [
    {
      title: 'Architect Scalable Systems',
      description: 'Build fault-tolerant cloud backends and enterprise API networks using Node.js and modern caching hierarchies.',
      icon: <Cpu className="w-5 h-5 text-indigo-500" />
    },
    {
      title: 'Craft Seamless Frontend Products',
      description: 'Design premium, highly responsive single-page responsive systems utilizing polished design guides.',
      icon: <Code2 className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'Harden Application Integrity',
      description: 'Implement secure JWT-claimed authentication streams, bulletproof data proxies, and strict rate-limiting middlewares.',
      icon: <ShieldCheck className="w-5 h-5 text-teal-400" />
    }
  ];

  return (
    <section 
      id="about" 
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
          ? 'bg-slate-950 text-white border-t border-slate-900' 
          : 'bg-white text-zinc-900 border-t border-zinc-100'
      }`}
    >
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-indigo-505/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-650 dark:text-teal-400 uppercase inline-block">
            Professional Overview
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            About Me
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
            A synopsis of my operations, core mission, and career objectives as a full-stack engineer.
          </p>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal Card and Overview */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-6 rounded-2xl border transition-all ${
              isDarkMode 
                ? 'bg-slate-900/50 border-slate-800' 
                : 'bg-zinc-50 border-zinc-200 shadow-xs'
            }`}>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">Career Objective</span>
              <h3 className="text-xl font-bold font-display mb-3">Objective & Summary</h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                Enthusiastic and metrics-driven full-stack software engineer with 6+ years of personal and professional experience building high-performance Node API routers, secure OAuth integrations, and reactive client dashboards. Focused on reducing web-application latencies, hardening enterprise backends with JWT filters, and driving solid engineering choices.
              </p>

              <hr className={`my-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-zinc-200'}`} />

              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">Quick Profile Registry</span>
              <div className="space-y-3">
                {personalInfo.map((info, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-zinc-450 dark:text-zinc-400 font-medium">{info.label}</span>
                    <span className="text-zinc-800 dark:text-zinc-150 font-bold">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl text-center border ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-indigo-50/20 border-indigo-100/50'
              }`}>
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-teal-400">6+</span>
                <p className="text-[10px] font-semibold text-zinc-500 uppercase mt-1">Years Operations</p>
              </div>

              <div className={`p-4 rounded-xl text-center border ${
                isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-teal-400">45+</span>
                <p className="text-[10px] font-semibold text-zinc-500 uppercase mt-1">Projects Deployed</p>
              </div>
            </div>

          </div>

          {/* Right Column: Mission and Goals Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-indigo-600 dark:text-teal-400" />
              <span className="text-sm font-extrabold tracking-widest uppercase text-zinc-400">My Goals & Focus</span>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {myGoals.map((goal, idx) => (
                <div 
                  key={idx}
                  className={`p-6 rounded-2xl border flex gap-4 transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-slate-900/30 border-slate-800 hover:bg-slate-900/50' 
                      : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/50 hover:shadow-xs'
                  }`}
                >
                  <div className={`p-3 rounded-xl shrink-0 self-start ${
                    isDarkMode ? 'bg-slate-800' : 'bg-white shadow-xs'
                  }`}>
                    {goal.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-black tracking-tight font-display">{goal.title}</h4>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{goal.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={`p-5 rounded-2xl border flex items-center gap-3.5 leading-relaxed text-xs font-mono font-bold ${
              isDarkMode ? 'bg-slate-900/50 border-slate-800 text-teal-400' : 'bg-indigo-50/20 border-indigo-150 text-indigo-600'
            }`}>
              <Milestone className="w-5 h-5 shrink-0 text-amber-500" />
              <span>Actively researching distributed ledger efficiency systems and server-side machine learning scaling architectures.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
