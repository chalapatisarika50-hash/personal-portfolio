import React, { useState, useMemo } from 'react';
import { Blog } from '../types.js';
import { Calendar, User, Search, BookOpen, Clock, X, Terminal, ArrowRight, Share2 } from 'lucide-react';

interface BlogSectionProps {
  isDarkMode: boolean;
  blogs: Blog[];
  isLoading: boolean;
}

export default function BlogSection({ isDarkMode, blogs, isLoading }: BlogSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Blog | null>(null);

  // Search filter
  const filteredBlogs = useMemo(() => {
    return blogs.filter(b => 
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [blogs, searchTerm]);

  return (
    <section 
      id="blogs" 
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
            Engineering Logs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            The Senior Developer Journal
          </h2>
          <p className="text-sm text-zinc-550 dark:text-zinc-400 max-w-lg mx-auto">
            Deep dives on low-overhead React design patterns, secure token management, and SVG canvas Zoom matrices.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Filter / Search control bar */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search journals (e.g. state, browser)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                isDarkMode 
                  ? 'bg-slate-850 border border-slate-750 text-white' 
                  : 'bg-white border border-zinc-200 text-zinc-805 shadow-2xs'
              }`}
            />
          </div>
        </div>

        {/* Active grids load layout */}
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mx-auto mb-4" />
            <p className="text-zinc-500 text-xs">Loading database records...</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center p-12 border-2 border-dashed border-zinc-200 dark:border-slate-800 rounded-3xl">
            <BookOpen className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
            <span className="text-sm text-zinc-500 block">No matching articles located.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((post) => {
              
              // Formatting helper for issue dates
              const dateDisplay = new Date(post.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              });

              return (
                <div 
                  key={post.id}
                  className={`group rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isDarkMode 
                      ? 'bg-slate-850/50 border-slate-800 hover:border-slate-700' 
                      : 'bg-white border-zinc-200 shadow-2xs'
                  }`}
                >
                  
                  {/* Article Thumbnail */}
                  <div className="h-44 overflow-hidden relative cursor-pointer" onClick={() => setSelectedArticle(post)}>
                    <img 
                      src={post.thumbnail} 
                      alt={post.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                    />
                    <div className="absolute top-4 left-4 bg-zinc-900/80 backdrop-blur-xs text-white px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                      Technical guide
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2 mt-0.5" onClick={() => setSelectedArticle(post)}>
                      
                      {/* Date details */}
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-450 dark:text-zinc-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{dateDisplay}</span>
                        <span className="text-zinc-300 dark:text-slate-700">•</span>
                        <Clock className="w-3.5 h-3.5" />
                        <span>5 Min read</span>
                      </div>

                      <h3 className="text-base font-extrabold font-display leading-tight tracking-tight text-zinc-900 dark:text-white group-hover:text-indigo-650 dark:group-hover:text-teal-300 transition-colors cursor-pointer line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-zinc-550 dark:text-zinc-305 line-clamp-3 leading-relaxed">
                        {post.content}
                      </p>

                    </div>

                    <div className="pt-4 border-t border-zinc-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full overflow-hidden bg-indigo-100">
                          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Alex Morgan" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 uppercase leading-none font-mono">
                          {post.author}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedArticle(post)}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 dark:text-teal-400 dark:hover:text-teal-300 flex items-center gap-1 cursor-pointer"
                      >
                        <span>Expose Entry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Reader overlay modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div 
            className={`w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border flex flex-col max-h-[85vh] ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
            }`}
          >
            
            {/* Header section with cover image */}
            <div className="relative h-48 md:h-64 shrink-0">
              <img 
                src={selectedArticle.thumbnail} 
                alt={selectedArticle.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center gap-3 text-white/80 text-[10px] font-mono mb-2">
                    <span className="bg-indigo-650 px-2 py-0.5 rounded uppercase tracking-wider text-[9px] font-bold text-white">
                      Technical post
                    </span>
                    <span>•</span>
                    <span>{new Date(selectedArticle.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h4 className="text-xl md:text-3xl font-extrabold text-white tracking-tight leading-snug font-display">
                    {selectedArticle.title}
                  </h4>
                </div>
              </div>

              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/90 text-white rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Markdown reading scroll section */}
            <div className="px-6 py-6 overflow-y-auto space-y-6">
              
              {/* Writer detail banner */}
              <div className="flex items-center justify-between text-xs pb-4 border-b border-zinc-150 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-indigo-50">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Author" className="w-full h-full object-cover" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-bold text-zinc-800 dark:text-zinc-200 uppercase leading-none font-mono tracking-wider">{selectedArticle.author}</p>
                    <p className="text-[10px] text-zinc-400 mt-1">Lead Architect & Writer</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Share2 className="w-4 h-4" />
                  <span className="text-[10px] font-semibold uppercase">Internal Ledger Copy #01</span>
                </div>
              </div>

              {/* Core prose reading texts */}
              <div className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed font-sans space-y-4">
                <p className="font-semibold text-base text-indigo-600 dark:text-teal-400 italic">
                  Excerpt summary: "{selectedArticle.content.substring(0, 160)}..."
                </p>
                <p className="whitespace-pre-line text-xs sm:text-sm">
                  {selectedArticle.content}
                </p>
                <p className="pt-4 text-xs font-mono text-zinc-400 border-t border-zinc-100 dark:border-slate-800">
                  // end of log entry. All statements and architectures referenced are verified by Author's local container constraints of system 2026.
                </p>
              </div>

            </div>

            {/* Footer reader tools */}
            <div className={`px-6 py-4 border-t flex items-center justify-end shrink-0 ${
              isDarkMode ? 'bg-slate-905 border-slate-800' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Dismiss Journal Reader
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
