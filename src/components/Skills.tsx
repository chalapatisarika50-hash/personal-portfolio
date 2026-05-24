import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../constants.js';
import { Award, Code2, Database, Cpu, Terminal, Sparkles, Layout, Globe, Layers, ListTodo, Sliders, CheckCircle2 } from 'lucide-react';

interface SkillsProps {
  isDarkMode: boolean;
}

export default function Skills({ isDarkMode }: SkillsProps) {
  const [activeViewMode, setActiveViewMode] = useState<'standard' | 'circular'>('standard');

  // Interactive hover index for highlighting specific cards
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  // Circular dashboard highlights
  const circularSkills = [
    { name: "React / Frontend", level: 93, color: "#6366f1", label: "Component architecture, hooks, context store optimization" },
    { name: "Node.js & Express", level: 90, color: "#10b981", label: "Secure server-side API proxy routing & microservices" },
    { name: "MongoDB Stores", level: 88, color: "#059669", label: "Query streams, schema design & fast retrieval indexes" },
    { name: "Advanced Languages", level: 87, color: "#0ea5e9", label: "Python scripting & enterprise Java development" },
    { name: "GitHub Versioning", level: 92, color: "#8b5cf6", label: "CI/CD automated actions, branch merges & codespaces" }
  ];

  // Helper mapping category titles to icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend Skills":
        return <Code2 className="w-5 h-5 text-orange-500" />;
      case "Backend Skills":
        return <Cpu className="w-5 h-5 text-indigo-500" />;
      case "Database Skills":
        return <Database className="w-5 h-5 text-teal-400" />;
      case "Programming Languages":
        return <Layers className="w-5 h-5 text-pink-500" />;
      case "Tools & Platforms":
        return <Terminal className="w-5 h-5 text-amber-500" />;
      default:
        return <Sliders className="w-5 h-5 text-zinc-500" />;
    }
  };

  return (
    <section 
      id="skills" 
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
          ? 'bg-slate-900 border-t border-slate-850 text-white' 
          : 'bg-zinc-50 border-t border-zinc-150 text-zinc-900'
      }`}
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-teal-400 uppercase inline-block">
              Skill Analytics
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
              Technical Stack & Competencies
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
              Clean structured catalogs covering Frontend, Backend, Database ecosystems, programming methodologies, and collaboration workspaces.
            </p>
          </div>

          {/* View Toggler */}
          <div className={`p-1 rounded-xl flex items-center border self-start md:self-auto ${
            isDarkMode ? 'bg-slate-950 border-slate-850' : 'bg-zinc-200 border-zinc-300'
          }`}>
            <button
              onClick={() => setActiveViewMode('standard')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeViewMode === 'standard'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-450 dark:hover:text-white'
              }`}
            >
              <span>Structured Skill Grid</span>
            </button>

            <button
              onClick={() => setActiveViewMode('circular')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeViewMode === 'circular'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-450 dark:hover:text-white'
              }`}
            >
              <span>Circular Metrics Dials</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Classic Categorized Progress Bars */}
        {activeViewMode === 'standard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div 
                key={idx} 
                onMouseEnter={() => setHoveredCategory(idx)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  hoveredCategory === idx 
                    ? 'shadow-xl scale-[1.02] border-indigo-500 dark:border-teal-500 bg-white dark:bg-slate-850'
                    : isDarkMode 
                    ? 'bg-slate-850/50 border-slate-800' 
                    : 'bg-white border-zinc-200/80 shadow-xs'
                }`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2.5 rounded-xl ${
                      isDarkMode ? 'bg-slate-800' : 'bg-zinc-100'
                    }`}>
                      {getCategoryIcon(cat.category)}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold tracking-tight font-display">{cat.category}</h3>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{cat.skills.length} core profiles synced</p>
                    </div>
                  </div>

                  {/* Skills Progress list */}
                  <div className="space-y-4">
                    {cat.skills.map((skill, sIdx) => {
                      let grade = "Novice";
                      if (skill.level >= 90) grade = "Expert";
                      else if (skill.level >= 80) grade = "Advanced";
                      else if (skill.level >= 70) grade = "Proficient";

                      return (
                        <div key={sIdx} className="space-y-1.5 group/skill cursor-default">
                          
                          {/* Title & value */}
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-zinc-700 dark:text-zinc-200 group-hover/skill:text-indigo-600 dark:group-hover/skill:text-teal-400 transition-colors">
                              {skill.name}
                            </span>
                            <div className="flex items-center gap-2 font-mono text-[10px]">
                              <span className="text-zinc-400 dark:text-zinc-500">{grade}</span>
                              <span className="text-indigo-605 dark:text-teal-400 font-bold">{skill.level}%</span>
                            </div>
                          </div>

                          {/* Progress bar stream */}
                          <div className={`h-2 w-full rounded-full overflow-hidden ${
                            isDarkMode ? 'bg-slate-805' : 'bg-zinc-100'
                          }`}>
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ease-out ${skill.color}`}
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t dark:border-slate-800/60 border-zinc-100/80 flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Production verified proficiency</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View Mode 2: Interactive Circle Dial Graphic Nodes */}
        {activeViewMode === 'circular' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 animate-fadeIn">
            {circularSkills.map((cSkill, idx) => {
              // Calculate circle parameters
              const radius = 38;
              const strokeWidth = 8;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (cSkill.level / 100) * circumference;

              return (
                <div
                  key={idx}
                  className={`p-6 rounded-3xl border text-center transition-all duration-300 hover:shadow-lg flex flex-col items-center justify-between ${
                    isDarkMode 
                      ? 'bg-slate-850/40 border-slate-800 hover:bg-slate-850 hover:border-slate-700' 
                      : 'bg-white border-zinc-200 hover:bg-zinc-100/50 shadow-xs'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase font-mono">CORE DIAL</span>
                    <h4 className="text-sm font-bold font-display leading-tight">{cSkill.name}</h4>
                  </div>

                  {/* SVG Circle visualizer */}
                  <div className="relative w-24 h-24 my-6 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Grey Track */}
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        fill="transparent"
                        stroke={isDarkMode ? "#1e293b" : "#f4f4f5"}
                        strokeWidth={strokeWidth}
                      />
                      {/* Active Colored Arc */}
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        fill="transparent"
                        stroke={cSkill.color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                      />
                    </svg>
                    {/* Centered level label */}
                    <div className="absolute font-mono text-base font-extrabold text-zinc-850 dark:text-white">
                      {cSkill.level}%
                    </div>
                  </div>

                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">
                    {cSkill.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Footnote Badge of Reliability */}
        <div className="mt-12 flex justify-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs leading-none ${
            isDarkMode 
              ? 'bg-slate-950 border-slate-850 text-teal-400' 
              : 'bg-indigo-50 border-indigo-100 text-indigo-600'
          }`}>
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow shrink-0" />
            <span className="font-semibold text-[10px] sm:text-xs">Continuous Education Track: Docker orchestration & Prompt pipelines are actively refreshed.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
