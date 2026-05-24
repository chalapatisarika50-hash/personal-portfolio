import React from 'react';
import { Certificate } from '../types.js';
import { ShieldCheck, Award, ExternalLink, Calendar, PlusCircle } from 'lucide-react';

interface CertificationsProps {
  isDarkMode: boolean;
  certificates: Certificate[];
  isLoading: boolean;
}

export default function Certifications({ isDarkMode, certificates, isLoading }: CertificationsProps) {
  return (
    <section 
      id="certifications" 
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
            Credentials & Audits
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Official Certificates & Authorizations
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            A verified sequence of professional cloud architect authorizations and security compliance audits.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Dynamic certificates list layout */}
        {isLoading ? (
          <div className="py-16 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mx-auto mb-4" />
            <p className="text-zinc-500 text-xs">Authenticating certificate signatures...</p>
          </div>
        ) : certificates.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-850 rounded-2xl border border-zinc-150 dark:border-slate-800">
            <Award className="w-10 h-10 text-zinc-400 mx-auto mb-2" />
            <span className="text-xs text-zinc-550 block font-bold">No verified certificate records.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert) => (
              <div 
                key={cert.id}
                className={`group rounded-2xl overflow-hidden border transition-all duration-350 hover:-translate-y-1 hover:shadow-lg flex flex-col ${
                  isDarkMode 
                    ? 'bg-slate-850 border-slate-800 hover:border-slate-700' 
                    : 'bg-white border-zinc-200 shadow-xs'
                }`}
              >
                
                {/* Certificate Cover Thumbnail */}
                <div className="h-44 overflow-hidden relative bg-slate-100">
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/10 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <span className="text-[10px] font-extrabold text-white bg-indigo-650 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      Verified credential
                    </span>
                  </div>
                </div>

                {/* Cover info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-extrabold font-display leading-tight truncate-2-lines text-zinc-900 dark:text-white" title={cert.title}>
                      {cert.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-zinc-450 dark:text-zinc-400">
                      Issued by: <strong className="text-zinc-800 dark:text-zinc-350">{cert.organization}</strong>
                    </p>
                  </div>

                  {/* Date and Links */}
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-zinc-100 dark:border-slate-800 font-mono text-zinc-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{cert.issueDate}</span>
                    </div>

                    {cert.certificateLink && (
                      <a 
                        href={cert.certificateLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold text-indigo-650 dark:text-teal-400 flex items-center gap-1 hover:underline"
                        title="View Certificate validation link"
                      >
                        <span>Validate</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
