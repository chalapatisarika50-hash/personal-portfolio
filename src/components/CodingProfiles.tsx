import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Code2, GitFork, Star, Award, Trophy, Sparkles, Network, ExternalLink, RefreshCw, Calendar, Search, BookOpen, Layers, ListFilter } from 'lucide-react';

interface CodingProfilesProps {
  isDarkMode: boolean;
}

interface GithubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
}

export default function CodingProfiles({ isDarkMode }: CodingProfilesProps) {
  const [activeTab, setActiveTab] = useState<'github' | 'competitive'>('github');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('All');
  const [isLoading, setIsLoading] = useState(false);

  // Mock-Dynamic state for GitHub statistics with auto refreshing
  const [githubStats, setGithubStats] = useState({
    user: "alexmorgan-dev",
    publicRepos: 38,
    totalStars: 247,
    totalForks: 89,
    contributionsThisYear: 1412,
    followers: 184,
    following: 62,
    topLanguages: [
      { name: "TypeScript", percentage: 48, color: "bg-indigo-500 text-indigo-500" },
      { name: "React / JavaScript", percentage: 32, color: "bg-yellow-500 text-yellow-500" },
      { name: "Python", percentage: 12, color: "bg-sky-500 text-sky-500" },
      { name: "HTML & CSS", percentage: 8, color: "bg-orange-500 text-orange-500" }
    ]
  });

  const [repos, setRepos] = useState<GithubRepo[]>([
    {
      name: "neuroflow-ai-planner",
      description: "Collaborative synthesis workspace backed by the Gemini cognitive models. Stems live graph rendering & Framer animation canvases.",
      language: "TypeScript",
      stars: 84,
      forks: 29,
      url: "https://github.com/alexmorgan-dev/neuroflow-ai-planner",
      updatedAt: "2 hours ago"
    },
    {
      name: "saas-telemetry-engine",
      description: "High-throughput monitoring data pipeline processing up to 15,000 packets per second. Bundled with custom D3 streams.",
      language: "TypeScript",
      stars: 68,
      forks: 21,
      url: "https://github.com/alexmorgan-dev/saas-telemetry-engine",
      updatedAt: "Yesterday"
    },
    {
      name: "glide-trajectory-optimizer",
      description: "Python microservice calculating optimal flight lines of low-altitude gliders; winner of the Stanford CS Hackathon prize.",
      language: "Python",
      stars: 52,
      forks: 18,
      url: "https://github.com/alexmorgan-dev/glide-trajectory-optimizer",
      updatedAt: "4 days ago"
    },
    {
      name: "authshield-jwt-proxy",
      description: "Secure, rate-limited and documented Express auth microservice suited for fast server-side proxy operations.",
      language: "JavaScript",
      stars: 31,
      forks: 14,
      url: "https://github.com/alexmorgan-dev/authshield-jwt-proxy",
      updatedAt: "1 week ago"
    }
  ]);

  // Competitive Programming stats
  const competitiveStats = {
    leetcode: {
      solvedSolved: 442,
      totalCount: 1600,
      ranking: "34,812",
      badge: "Knight of LeetCode",
      easy: 150,
      medium: 220,
      hard: 72,
      streak: "24 Days",
      solvedPercentage: 27
    },
    hackerrank: {
      stars: 6,
      badge: "Problem Solving (Gold Master)",
      score: 1840,
      completedPathways: ["Problem Solving", "Java Language", "React Basics"]
    },
    codechef: {
      rating: "1821",
      starsCount: "4-Star Elite Chef",
      globalRanking: "4,102",
      solvedCount: 118
    },
    geeksforgeeks: {
      solved: 284,
      score: 847,
      instituteRank: "24"
    }
  };

  // Simple contribution coordinates for 2026 (Contribution Grid Calendar)
  const contributionGridDays = Array.from({ length: 112 }, (_, i) => {
    // Generate organic pseudo-random level of push contributions
    const hash = (i * 7 + 13) % 100;
    if (hash < 30) return 0; // No pushes
    if (hash < 65) return 1; // 1-3 pushes
    if (hash < 85) return 2; // 4-6 pushes
    return 3; // 7+ pushes
  });

  const triggerStatsRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Slightly fluctuate contribution count for realistic live dashboard look
      setGithubStats(prev => ({
        ...prev,
        contributionsThisYear: prev.contributionsThisYear + Math.floor(Math.random() * 3) + 1
      }));
    }, 700);
  };

  // Get color for contribution squares
  const getContributionColor = (level: number) => {
    switch (level) {
      case 0:
        return isDarkMode ? "bg-slate-900 border border-slate-850" : "bg-zinc-100 border border-zinc-200/80";
      case 1:
        return "bg-indigo-300 dark:bg-indigo-900/50";
      case 2:
        return "bg-indigo-500 dark:bg-indigo-700/80";
      case 3:
        return "bg-indigo-700 dark:bg-indigo-500";
      default:
        return "bg-zinc-100";
    }
  };

  const languages = ["All", "TypeScript", "JavaScript", "Python"];

  const filteredRepos = repos.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          repo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = filterLanguage === "All" || repo.language === filterLanguage;
    return matchesSearch && matchesLang;
  });

  return (
    <section 
      id="coding-dashboard" 
      className={`py-24 transition-colors duration-300 border-t ${
        isDarkMode 
          ? 'bg-slate-950 text-white border-slate-900' 
          : 'bg-white text-zinc-900 border-zinc-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-teal-400 uppercase inline-block">
              ENGINEERING MATRIX
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
              GitHub Sync & Developer Profiles
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
              Live analytic integration tracking current open-source repository contributions, stars, solved problems, and algorithms rankings.
            </p>
          </div>

          {/* Sub tabs selectors */}
          <div className={`p-1 rounded-xl flex items-center border ${
            isDarkMode ? 'bg-slate-900 border-slate-850' : 'bg-zinc-100 border-zinc-200'
          }`}>
            <button
              onClick={() => setActiveTab('github')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === 'github'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <Github className="w-4 h-4" />
              <span>GitHub Stream</span>
            </button>

            <button
              onClick={() => setActiveTab('competitive')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === 'competitive'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Coding Profiles</span>
            </button>
          </div>
        </div>

        {/* Tab 1: GITHUB CORE PANEL */}
        {activeTab === 'github' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Core statistics top row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850 hover:bg-slate-900/50' : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/50'
              }`}>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Target Handle</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold font-mono">@{githubStats.user}</span>
                    <ExternalLink className="w-3 h-3 text-zinc-400" />
                  </div>
                </div>
                <div className="p-2.5 bg-indigo-500/10 text-indigo-500 rounded-xl">
                  <Github className="w-5 h-5" />
                </div>
              </div>

              <div className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850 hover:bg-slate-900/50' : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/50'
              }`}>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Contributions This Year</span>
                  <p className="text-xl font-extrabold text-indigo-600 dark:text-teal-400 tracking-tight">
                    {githubStats.contributionsThisYear}
                  </p>
                </div>
                <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              <div className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850 hover:bg-slate-900/50' : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/50'
              }`}>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Stars Harvested</span>
                  <p className="text-xl font-extrabold text-amber-500 tracking-tight">
                    ★ {githubStats.totalStars}
                  </p>
                </div>
                <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl">
                  <Star className="w-5 h-5" />
                </div>
              </div>

              <div className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850 hover:bg-slate-900/50' : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100/50'
              }`}>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Public Repositories</span>
                  <p className="text-xl font-extrabold text-indigo-600 dark:text-teal-400 tracking-tight">
                    {githubStats.publicRepos}
                  </p>
                </div>
                <div className="p-2.5 bg-sky-500/10 text-sky-500 rounded-xl">
                  <GitFork className="w-5 h-5" />
                </div>
              </div>

            </div>

            {/* Contribution Calendar Graph Layout */}
            <div className={`p-6 rounded-3xl border transition-all ${
              isDarkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
                <div>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <Network className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span>Active Contribution Activity (Simulated Live Feed)</span>
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1">112 Days grid tracked sequentially</p>
                </div>
                
                <button
                  onClick={triggerStatsRefresh}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-1.5 hover:bg-indigo-50/10 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 border-zinc-200 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh Sandbox Feed</span>
                </button>
              </div>

              {/* Contribution Grid */}
              <div className="overflow-x-auto pb-2">
                <div className="grid grid-flow-col grid-rows-7 gap-1 h-24 min-w-[500px]">
                  {contributionGridDays.map((level, dayId) => (
                    <div
                      key={dayId}
                      className={`w-3.5 h-3.5 rounded-[3px] transition-all duration-350 hover:scale-125 hover:shadow-sm ${getContributionColor(level)}`}
                      title={`${level === 0 ? 'No' : level * 2} commits mapped in day index ${dayId}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono mt-3">
                <span>First Quarter 2026</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 bg-slate-900 border border-slate-800 rounded-xs" />
                  <span className="w-2.5 h-2.5 bg-indigo-900/50 rounded-xs" />
                  <span className="w-2.5 h-2.5 bg-indigo-700/80 rounded-xs" />
                  <span className="w-2.5 h-2.5 bg-indigo-500 rounded-xs" />
                  <span>More Keys</span>
                </div>
              </div>
            </div>

            {/* Repository search and filter list */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search synced repositories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full py-2 pl-9 pr-4 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                      isDarkMode ? 'bg-slate-900 border border-slate-800 text-white' : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
                  <ListFilter className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <div className="flex gap-1.5 flex-wrap">
                    {languages.map((lang, idx) => (
                      <button
                        key={idx}
                        onClick={() => setFilterLanguage(lang)}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                          filterLanguage === lang
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                            : isDarkMode
                            ? 'border-slate-800 hover:border-slate-700 text-zinc-300'
                            : 'border-zinc-200 hover:border-zinc-300 text-zinc-650'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Repositories grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredRepos.map((repo, idx) => (
                    <motion.div
                      layout
                      key={repo.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className={`p-6 rounded-2xl border transition-all relative flex flex-col justify-between group ${
                        isDarkMode 
                          ? 'bg-slate-900/30 border-slate-850 hover:bg-slate-900/50 hover:border-slate-750' 
                          : 'bg-white border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 shadow-xs'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-indigo-600 dark:text-teal-400">Public Repo</span>
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 rounded-lg text-zinc-400 hover:text-indigo-650 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-slate-800 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <h4 className="text-base font-extrabold font-display group-hover:text-indigo-605 dark:group-hover:text-teal-400 transition-colors">
                          {repo.name}
                        </h4>
                        
                        <p className="text-xs text-zinc-500 dark:text-zinc-305 leading-relaxed">
                          {repo.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t dark:border-slate-850/80 border-zinc-100 mt-5 text-[11px] font-mono font-semibold text-zinc-450">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />
                            <span>{repo.language}</span>
                          </span>
                          
                          <span className="flex items-center gap-1 text-amber-500">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            <span>{repo.stars}</span>
                          </span>

                          <span className="flex items-center gap-1 text-teal-500">
                            <GitFork className="w-3 h-3 text-teal-500" />
                            <span>{repo.forks}</span>
                          </span>
                        </div>

                        <span>Update {repo.updatedAt}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: COMPETITIVE CODING PROFILES */}
        {activeTab === 'competitive' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            
            {/* Leetcode Main Card */}
            <div className={`p-6 rounded-3xl border lg:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center ${
              isDarkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-zinc-50 border-zinc-200'
            }`}>
              
              <div className="md:col-span-4 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-3">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl w-fit">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold font-display">LeetCode Elite Solve</h3>
                  <p className="text-xs text-zinc-400 font-semibold uppercase font-mono tracking-wider mt-0.5">{competitiveStats.leetcode.badge}</p>
                </div>
                <div className="p-2 py-1 bg-indigo-550/15 text-indigo-400 rounded-lg text-[10px] font-mono leading-none">
                  Globally Ranked: Top {competitiveStats.leetcode.ranking}
                </div>
              </div>

              {/* Solve Circular Ring Progress Metre */}
              <div className="md:col-span-4 flex flex-col items-center justify-center space-y-2">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  {/* Background Track Circle */}
                  <svg className="absolute w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="48" fill="transparent" stroke={isDarkMode ? "#1e293b" : "#e4e4e7"} strokeWidth="10" />
                    <circle cx="56" cy="56" r="48" fill="transparent" stroke="#f59e0b" strokeWidth="10" strokeDasharray={2 * Math.PI * 48} strokeDashoffset={2 * Math.PI * 48 * (1 - competitiveStats.leetcode.solvedPercentage / 100)} strokeLinecap="round" />
                  </svg>
                  <div className="text-center">
                    <p className="text-2xl font-extrabold leading-none">{competitiveStats.leetcode.solvedSolved}</p>
                    <p className="text-[9px] font-mono text-zinc-400 uppercase mt-1">Solved</p>
                  </div>
                </div>
                <p className="text-[10px] text-zinc-400">Overall Target: {competitiveStats.leetcode.totalCount} Problems</p>
              </div>

              {/* Difficulty breakdown */}
              <div className="md:col-span-4 grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-white dark:bg-slate-850 border dark:border-slate-800 border-zinc-200/80 rounded-2xl">
                  <span className="text-[9px] font-bold text-emerald-500 uppercase block font-mono">Easy</span>
                  <span className="text-lg font-bold mt-1 block">{competitiveStats.leetcode.easy}</span>
                </div>

                <div className="text-center p-3 bg-white dark:bg-slate-850 border dark:border-slate-800 border-zinc-200/80 rounded-2xl">
                  <span className="text-[9px] font-bold text-amber-500 uppercase block font-mono">Medium</span>
                  <span className="text-lg font-bold mt-1 block">{competitiveStats.leetcode.medium}</span>
                </div>

                <div className="text-center p-3 bg-white dark:bg-slate-850 border dark:border-slate-800 border-zinc-200/80 rounded-2xl">
                  <span className="text-[9px] font-bold text-red-500 uppercase block font-mono">Hard</span>
                  <span className="text-lg font-bold mt-1 block">{competitiveStats.leetcode.hard}</span>
                </div>
              </div>

            </div>

            {/* HackerRank & CodeChef Grids */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* HackerRank card */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-extrabold font-display">HackerRank Milestone</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-500">6-Stars Badge</span>
                </div>

                <p className="text-xs text-zinc-650 dark:text-zinc-300">
                  Holds a verified gold master achievement score in Core Problem Solving. Highly proficient in clean logic structures.
                </p>

                <div className="space-y-2 mt-4">
                  <span className="text-[9px] font-bold text-zinc-450 uppercase uppercase font-mono tracking-widest block">Completed Pathways</span>
                  <div className="flex flex-wrap gap-1.5">
                    {competitiveStats.hackerrank.completedPathways.map((path, index) => (
                      <span key={index} className="px-2.5 py-1 text-[10px] font-bold bg-indigo-50 dark:bg-slate-850 text-indigo-605 dark:text-zinc-300 border dark:border-slate-800 border-zinc-200 rounded-lg">
                        ✓ {path}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GeeksforGeeks card */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-extrabold font-display">GeeksforGeeks Profile</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-500">Institute Rank #{competitiveStats.geeksforgeeks.instituteRank}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl border dark:border-slate-800 border-zinc-150">
                    <span className="text-[9px] font-bold text-zinc-400 block font-mono">Coding Score</span>
                    <span className="text-base font-bold text-zinc-800 dark:text-zinc-200 mt-1 block">{competitiveStats.geeksforgeeks.score} pts</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl border dark:border-slate-800 border-zinc-150">
                    <span className="text-[9px] font-bold text-zinc-400 block font-mono">Solved Problems</span>
                    <span className="text-base font-bold text-zinc-800 dark:text-zinc-200 mt-1 block">{competitiveStats.geeksforgeeks.solved}+ Problems</span>
                  </div>
                </div>
              </div>

            </div>

            {/* CodeChef and Overall Achievements Grid columns */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* CodeChef card */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? 'bg-slate-900/30 border-slate-850' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-rose-500/10 text-rose-500 rounded-xl">
                      <Award className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-extrabold font-display">CodeChef Competitive Core</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-rose-500">Peak {competitiveStats.codechef.rating} Rating</span>
                </div>

                <p className="text-xs text-zinc-650 dark:text-zinc-300">
                  Recognized as an active **{competitiveStats.codechef.starsCount}** competing in weekly long challenges and speed run hack sessions.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl border dark:border-slate-800 border-zinc-150">
                    <span className="text-[9px] font-bold text-zinc-400 block font-mono">Global Rank</span>
                    <span className="text-base font-bold text-zinc-850 dark:text-zinc-200 mt-1 block">#{competitiveStats.codechef.globalRanking}</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl border dark:border-slate-800 border-zinc-150">
                    <span className="text-[9px] font-bold text-zinc-400 block font-mono">Problems Cracked</span>
                    <span className="text-base font-bold text-zinc-850 dark:text-zinc-200 mt-1 block">{competitiveStats.codechef.solvedCount}</span>
                  </div>
                </div>
              </div>

              {/* Master Credentials validation badge */}
              <div className="p-6 rounded-3xl bg-gradient-to-tr from-indigo-800 to-indigo-600 text-white relative overflow-hidden shadow-xl shadow-indigo-650/15">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                <div className="relative space-y-3">
                  <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold font-mono">
                    <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
                    <span>ALGORITHMIC ACCELERATOR</span>
                  </div>
                  <h4 className="text-xl font-extrabold font-display leading-tight">Fastest Optimal Logic Delivery</h4>
                  <p className="text-xs text-indigo-100 leading-relaxed">
                    Continuous practice on recursive matrices, graphs paths optimizations, and token filters ensuring high performance code in any production environment under heavy load.
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
