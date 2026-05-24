import React from 'react';
import { SERVICES_CATALOG } from '../constants.js';
import { Layout, Database, Cpu, Globe, Layers, ArrowUpRight, ShieldAlert } from 'lucide-react';

interface ServicesProps {
  isDarkMode: boolean;
}

export default function Services({ isDarkMode }: ServicesProps) {
  
  // Icon picker helper
  const renderIcon = (iconName: string) => {
    const classes = "w-6 h-6 text-indigo-505 dark:text-teal-400";
    switch (iconName) {
      case "Globe":
        return <Globe className={classes} />;
      case "Layout":
        return <Layout className={classes} />;
      case "Cpu":
        return <Cpu className={classes} />;
      case "Database":
        return <Database className={classes} />;
      case "Layers":
        return <Layers className={classes} />;
      default:
        return <Layers className={classes} />;
    }
  };

  return (
    <section 
      id="services" 
      className={`py-24 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-900 text-white' 
          : 'bg-zinc-50 text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-650 dark:text-teal-400 uppercase inline-block font-mono">
            Professional Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            High-Performance System Capabilities
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            Engineered solution patterns focusing on database safety, sub-second browser paints, and secure web environments.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_CATALOG.map((serv) => (
            <div 
              key={serv.id}
              className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group relative flex flex-col justify-between ${
                isDarkMode 
                  ? 'bg-slate-850/70 border-slate-800' 
                  : 'bg-white border-zinc-200/90 shadow-2xs'
              }`}
            >
              
              <div className="space-y-5">
                
                {/* Icon box */}
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl inline-block ${
                    isDarkMode ? 'bg-slate-800 text-teal-400' : 'bg-indigo-50 text-indigo-650'
                  }`}>
                    {renderIcon(serv.iconName)}
                  </div>
                  
                  {/* Small decorative index */}
                  <span className="text-xs font-mono font-bold text-zinc-300 dark:text-slate-700">
                    {serv.id.replace('s-', '#0')}
                  </span>
                </div>

                {/* Cover info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-display tracking-tight text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-teal-300 transition-colors">
                    {serv.title}
                  </h3>
                  <p className="text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed">
                    {serv.description}
                  </p>
                </div>

              </div>

              {/* Service SLA indicators */}
              <div className={`mt-6 pt-4 border-t text-[10px] font-bold font-mono tracking-wider flex items-center gap-1 uppercase ${
                isDarkMode ? 'border-slate-800 text-slate-400' : 'border-zinc-100 text-zinc-450'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Production SLA: 99.9% UPTIME DESIGN</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
