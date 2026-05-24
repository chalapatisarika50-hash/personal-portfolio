import React from 'react';
import { EXPERIENCE_TIMELINE } from '../constants.js';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

interface ExperienceProps {
  isDarkMode: boolean;
}

export default function Experience({ isDarkMode }: ExperienceProps) {
  return (
    <section 
      id="experience" 
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
          ? 'bg-slate-950 border-t border-slate-900 text-white' 
          : 'bg-white border-t border-zinc-150 text-zinc-900'
      }`}
    >
      {/* Background blurs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-indigo-505/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 space-y-3 text-left">
          <span className="text-xs font-bold tracking-widest text-indigo-605 dark:text-teal-400 uppercase inline-block">
            Professional Chronicle
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Internship & Work Experience
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
            A selective history of my software development work, system designs, and team collaborations.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l-2 border-indigo-500/30 dark:border-teal-400/20 pl-6 ml-3 space-y-12">
          {EXPERIENCE_TIMELINE.map((exp, index) => (
            <div key={index} className="relative group animate-fadeIn">
              
              {/* Bullet tracker node */}
              <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full border-4 border-indigo-600 dark:border-teal-400 bg-white dark:bg-slate-950 transition-all group-hover:scale-120 flex items-center justify-center shadow-sm">
                <Briefcase className="w-2.5 h-2.5 text-indigo-600 dark:text-teal-400" />
              </div>

              {/* Box wrapper */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                isDarkMode 
                  ? 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700' 
                  : 'bg-zinc-50 border-zinc-200 hover:border-zinc-300/80 shadow-xs'
              }`}>
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-black tracking-tight font-display leading-tight group-hover:text-indigo-605 dark:group-hover:text-teal-450 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400 mt-1 uppercase tracking-wide">
                      {exp.company}
                    </p>
                  </div>

                  <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold self-start sm:self-center shrink-0 ${
                    isDarkMode 
                      ? 'bg-slate-800 text-teal-400 border border-slate-700' 
                      : 'bg-white border border-zinc-200 text-zinc-650 shadow-sm'
                  }`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </span>
                </div>

                <hr className={`my-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-zinc-200'}`} />

                {/* Paragraph bio */}
                <p className="text-xs sm:text-sm text-zinc-605 dark:text-zinc-300 leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* High quality bullets descriptors */}
                <div className="flex items-center gap-2.5 text-[10px] sm:text-xs font-mono text-zinc-450">
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-505" />
                  <span>Production verified deliverables</span>
                </div>

              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
