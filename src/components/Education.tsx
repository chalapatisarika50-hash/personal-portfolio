import React from 'react';
import { EDUCATION_HISTORY } from '../constants.js';
import { Calendar, School, Award } from 'lucide-react';

interface EducationProps {
  isDarkMode: boolean;
}

export default function Education({ isDarkMode }: EducationProps) {
  return (
    <section 
      id="education" 
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
          ? 'bg-slate-900 border-t border-slate-850 text-white' 
          : 'bg-zinc-50 border-t border-zinc-150 text-zinc-900'
      }`}
    >
      {/* Decorative background blobs */}
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-indigo-505/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-teal-400 uppercase inline-block">
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Education Timeline
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
            A chronicle of my academic search and theoretical foundations in computer logic, systems, and algorithms.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-indigo-500/30 dark:border-teal-400/20 pl-6 ml-3 space-y-12">
          {EDUCATION_HISTORY.map((edu, index) => (
            <div key={index} className="relative group">
              
              {/* Timeline dot marker with pulsed hover */}
              <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full border-4 border-indigo-650 dark:border-teal-400 bg-white dark:bg-slate-950 transition-transform group-hover:scale-125 flex items-center justify-center shadow-md">
                <School className="w-2.5 h-2.5 text-indigo-600 dark:text-teal-400" />
              </div>

              {/* Card wrapper */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                isDarkMode 
                  ? 'bg-slate-850/60 border-slate-800 hover:bg-slate-850 hover:border-slate-700' 
                  : 'bg-white border-zinc-200 hover:border-zinc-300/80 shadow-xs'
              }`}>
                
                {/* Degree & Year level */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-black tracking-tight font-display leading-tight group-hover:text-indigo-605 dark:group-hover:text-teal-450 transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400 mt-1 uppercase tracking-wide">
                      {edu.institution}
                    </p>
                  </div>

                  <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold self-start sm:self-center shrink-0 ${
                    isDarkMode 
                      ? 'bg-slate-800 text-teal-400' 
                      : 'bg-indigo-50 text-indigo-600'
                  }`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.duration}</span>
                  </span>
                </div>

                <hr className={`my-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-zinc-150'}`} />

                {/* Details summary */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {edu.details}
                </p>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
