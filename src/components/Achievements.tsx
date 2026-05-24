import React from 'react';
import { ACHIEVEMENTS_LIST } from '../constants.js';
import { Award, Trophy, Star, Shield, ArrowUpRight } from 'lucide-react';

interface AchievementsProps {
  isDarkMode: boolean;
}

export default function Achievements({ isDarkMode }: AchievementsProps) {
  return (
    <section 
      id="achievements" 
      className={`py-24 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-950 text-white border-t border-slate-900' 
          : 'bg-white text-zinc-900 border-t border-zinc-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-teal-400 uppercase inline-block font-mono">
            Track Records
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Competitions, Hackathons & Merits
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            Honorable mentions and first-place recognitions awarded in high-pressure algorithmic trials.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Bento/Accordion Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS_LIST.map((ach) => (
            <div 
              key={ach.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition-all hover:-translate-y-1 hover:shadow-xl duration-350 relative overflow-hidden group ${
                isDarkMode 
                  ? 'bg-slate-900/40 border-slate-800' 
                  : 'bg-zinc-50 border-zinc-200 shadow-2xs'
              }`}
            >
              
              {/* Overlay accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>

              <div className="space-y-3.5">
                
                {/* Award Icon and Year */}
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl ${
                    isDarkMode ? 'bg-slate-800 text-yellow-500' : 'bg-amber-50 text-amber-600'
                  }`}>
                    <Trophy className="w-5 h-5" />
                  </div>
                  
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    isDarkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                  }`}>
                    {ach.year}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold font-display leading-tight tracking-tight text-zinc-900 dark:text-white">
                    {ach.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-zinc-400">
                    Host: <strong className="text-zinc-600 dark:text-zinc-300 font-bold">{ach.host}</strong>
                  </p>
                </div>

                <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed">
                  {ach.description}
                </p>

              </div>

              {/* Reward indicator */}
              <div className={`p-3 rounded-xl flex items-center gap-2 text-xs border ${
                isDarkMode 
                  ? 'bg-slate-850 border-slate-800 text-emerald-400' 
                  : 'bg-emerald-50/50 border-emerald-100 text-emerald-700'
              }`}>
                <Star className="w-4 h-4 fill-current text-amber-400 shrink-0" />
                <span className="font-extrabold text-[11px] font-mono">{ach.rewardDetails}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
