import React, { useState, useMemo } from 'react';
import { Project } from '../types.js';
import { Search, Filter, ExternalLink, Github, ZoomIn, X, Calendar, Globe, Box, Archive, Info } from 'lucide-react';

interface ProjectsProps {
  isDarkMode: boolean;
  projects: Project[];
  isLoading: boolean;
}

export default function Projects({ isDarkMode, projects, isLoading }: ProjectsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'architecture' | 'challenges'>('overview');

  const itemsPerPage = 4;

  // Categories list
  const categories = useMemo(() => {
    const list = new Set(projects.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [projects]);

  // Filter & Search projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchSearch = 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.technologies.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [projects, searchTerm, selectedCategory]);

  // Handle pagination values
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProjects, currentPage]);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum);
    // Smooth scroll back to section header
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1); // Reset page index
  };

  return (
    <section 
      id="projects" 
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
            Deployed Software
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Featured Engineering Projects
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            A verified ledger of secure microservices, live analytics, and system synchronizers.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Search bar inputs */}
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by name or tech stack (e.g., React)..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border border-slate-800 text-white placeholder:text-zinc-500' 
                  : 'bg-zinc-50 border border-zinc-200 text-zinc-800 placeholder:text-zinc-400'
              }`}
            />
          </div>

          {/* Categories pill horizontal browser */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : isDarkMode
                      ? 'bg-slate-900 text-zinc-400 hover:text-white border border-slate-800'
                      : 'bg-zinc-100/80 text-zinc-600 hover:bg-zinc-150 border border-zinc-150'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Projects Core Grid */}
        {isLoading ? (
          <div className="py-24 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent mx-auto mb-4" />
            <p className="text-zinc-500 text-sm">Synchronizing cloud project ledger...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-24 text-center border-2 border-dashed border-zinc-200 dark:border-slate-800 rounded-3xl">
            <Archive className="w-10 h-10 text-zinc-400 mx-auto mb-3 stroke-[1.5]" />
            <h3 className="text-sm font-extrabold text-zinc-700 dark:text-zinc-350">No Projects Found</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1 max-w-xs mx-auto leading-relaxed">
              We couldn't locate any records matching "{searchTerm}". Try broadening your constraints!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paginatedProjects.map((project) => (
              <div 
                key={project.id} 
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col ${
                  isDarkMode 
                    ? 'bg-slate-900/50 border-slate-850 hover:border-slate-700' 
                    : 'bg-white border-zinc-200 shadow-xs'
                }`}
              >
                
                {/* Product Cover image */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                  />
                  
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 inline-block px-3 py-1 rounded-full text-[9px] font-extrabold tracking-widest bg-zinc-900/85 backdrop-blur-xs text-white uppercase select-none">
                    {project.category}
                  </span>

                  {/* Zoom Modal activation trigger */}
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="absolute bottom-4 right-4 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                    title="View technical details"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                {/* Cover Texts */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold font-display leading-tight tracking-tight mb-2 text-zinc-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-305 leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Tech list */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span 
                          key={idx} 
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all duration-200 cursor-default select-none hover:scale-105 hover:shadow-xs ${
                            isDarkMode 
                              ? 'bg-slate-800 text-zinc-350 hover:bg-teal-400 hover:text-slate-950' 
                              : 'bg-zinc-100 text-zinc-600 border border-zinc-150 hover:bg-indigo-600 hover:text-white hover:border-transparent shadow-2xs'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[10px] text-zinc-400 font-bold self-center">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    <hr className={`border-t ${isDarkMode ? 'border-slate-800' : 'border-zinc-200'}`} />

                    {/* Action Links */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="text-xs font-bold text-indigo-650 hover:text-indigo-800 dark:text-teal-400 dark:hover:text-teal-300 flex items-center gap-1 cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Specifications</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-2 rounded-xl transition-all ${
                              isDarkMode 
                                ? 'bg-slate-800 hover:bg-slate-700 text-zinc-300' 
                                : 'bg-zinc-50 border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                            }`}
                            title="View Github codebase"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className={`p-2 rounded-xl transition-all ${
                              isDarkMode 
                                ? 'bg-slate-800 hover:bg-slate-700 text-zinc-300' 
                                : 'bg-zinc-550 border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                            }`}
                            title="Launch Live Prototype"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

        {/* Pagination navigator controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  onClick={() => handlePageChange(pNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    currentPage === pNum
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                      : isDarkMode
                        ? 'bg-slate-905 hover:bg-slate-800 text-zinc-400 border border-slate-850'
                        : 'bg-zinc-100 hover:bg-zinc-150 text-zinc-700 border border-zinc-150'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}
          </div>
        )}

      </div>

      {/* Large visual Modal panel for specifications detail view */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div 
            className={`w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border flex flex-col max-h-[85vh] ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
            }`}
          >
            
            {/* Header section with image */}
            <div className="relative h-48 md:h-60 shrink-0">
              <img 
                src={activeModalProject.image} 
                alt={activeModalProject.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-6">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest bg-indigo-600 text-white uppercase mb-2">
                    {activeModalProject.category}
                  </span>
                  <h4 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-none font-display">
                    {activeModalProject.title}
                  </h4>
                </div>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Context Sub-Tabs for Modal */}
            <div className={`mx-6 mt-4 p-1 rounded-xl border flex items-center shrink-0 ${
              isDarkMode ? 'bg-slate-950 border-slate-850' : 'bg-zinc-100 border-zinc-250'
            }`}>
              <button
                onClick={() => setModalTab('overview')}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                  modalTab === 'overview'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Overview & Features
              </button>
              <button
                onClick={() => setModalTab('architecture')}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                  modalTab === 'architecture'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Architecture & DB
              </button>
              <button
                onClick={() => setModalTab('challenges')}
                className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                  modalTab === 'challenges'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                Challenges & API
              </button>
            </div>

            {/* Content pane with scroll constraints */}
            <div className="px-6 py-5 overflow-y-auto space-y-5 flex-grow">
              
              {modalTab === 'overview' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Project Abstract</span>
                    <p className="text-xs text-zinc-650 dark:text-zinc-300 leading-relaxed">
                      {activeModalProject.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Key Features list</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-350 list-inside">
                      <li className="flex items-start gap-1"><span>✓</span> <span>High performance rendering loops</span></li>
                      <li className="flex items-start gap-1"><span>✓</span> <span>Intuitive light & dark visual theme configurations</span></li>
                      <li className="flex items-start gap-1"><span>✓</span> <span>Strict rate limiting & secure JWT defenses</span></li>
                      <li className="flex items-start gap-1"><span>✓</span> <span>Fully glassmorphic, mobile optimized interface layouts</span></li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Deployment Platform</span>
                    <p className="text-xs font-mono font-bold text-indigo-605 dark:text-teal-400">
                      Frontend: Vercel Cloud Network / Server: Render Cluster Containers Node Server
                    </p>
                  </div>
                </div>
              )}

              {modalTab === 'architecture' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Architecture Configuration Details</span>
                    <p className="text-xs text-zinc-650 dark:text-zinc-305 leading-relaxed">
                      Constructed using a clean serverless full-stack paradigm: **React on Vite Engine** proxying to a containerized **Node.js Express** service. State hydration is handled gracefully via context stores to maintain immediate localized caching.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Database Schema & Collections</span>
                    <div className="p-3 rounded-lg border dark:border-slate-850 bg-slate-950 dark:bg-black/40 font-mono text-[10px] text-zinc-405 space-y-1 leading-normal">
                      <p className="text-indigo-400 font-bold">MongoDB Atlas Cluster Schema:</p>
                      <p className="pl-3">{`{`}</p>
                      <p className="pl-6">id: ObjectId("..."),</p>
                      <p className="pl-6">title: String (required),</p>
                      <p className="pl-6">technologies: Array[String],</p>
                      <p className="pl-6">engagement_stats: {`{`} active_users: Number, requests_per_min: Number {`}`}</p>
                      <p className="pl-3">{`}`}</p>
                    </div>
                  </div>
                </div>
              )}

              {modalTab === 'challenges' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">API Endpoint Specifications</span>
                    <div className="p-3 rounded-lg border dark:border-slate-850 bg-slate-950 dark:bg-black/40 font-mono text-[10px] text-indigo-300 space-y-1 leading-normal">
                      <p><span className="text-emerald-400">GET</span> /api/projects - Pull projects ledger database</p>
                      <p><span className="text-indigo-400">POST</span> /api/projects - Create record (Admin session secure)</p>
                      <p><span className="text-red-400">DELETE</span> /api/projects/:id - Remove record (JWT Auth required)</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Challenges Tackled & Solved</span>
                    <p className="text-xs text-zinc-650 dark:text-zinc-305 leading-relaxed">
                      Solved connection pools latency by integrating localized caching strategies and bundling multiple server assets into compressed, cached esbuild pipelines. Protected active workspace using JWT claims-validation middleware.
                    </p>
                  </div>
                </div>
              )}

              {/* Technologies category list */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase leading-none block">Core Tech Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalProject.technologies.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all duration-200 cursor-default select-none hover:scale-105 hover:shadow-xs ${
                        isDarkMode 
                          ? 'bg-slate-800 text-teal-405 border border-slate-700 hover:bg-teal-400 hover:text-slate-950 hover:border-transparent' 
                          : 'bg-indigo-50 text-indigo-600 border border-indigo-100/55 hover:bg-indigo-600 hover:text-white hover:border-transparent shadow-2xs'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footnotes */}
              <div className="flex items-center gap-6 text-2xs md:text-xs text-zinc-500 font-mono pt-2">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Crystallized Q3 2026</span>
                </div>
                <div className="flex items-center gap-1">
                  <Box className="w-3.5 h-3.5" />
                  <span>Full-Stack Verified</span>
                </div>
              </div>

            </div>

            {/* Footer action bars */}
            <div className={`px-6 py-4 border-t flex items-center justify-end gap-3 shrink-0 ${
              isDarkMode ? 'bg-slate-905 border-slate-800' : 'bg-zinc-50 border-zinc-200'
            }`}>
              {activeModalProject.githubLink && (
                <a
                  href={activeModalProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors ${
                    isDarkMode 
                      ? 'border-slate-700 text-zinc-300 hover:text-white' 
                      : 'border-zinc-250 text-zinc-650 hover:bg-zinc-100 hover:text-zinc-900 bg-white shadow-xs'
                  }`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}

              {activeModalProject.liveLink && (
                <a
                  href={activeModalProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-indigo-650 hover:bg-indigo-750 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Launch Live Demo</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
