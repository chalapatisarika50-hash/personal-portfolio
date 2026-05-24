import React, { useState, useEffect } from 'react';
import { Project, Certificate, Blog, Message, DashboardStats } from '../types.js';
import { 
  BarChart3, Layout, Award, BookOpen, Mail, Plus, Edit2, Trash2, 
  Check, CheckSquare, RefreshCw, X, Eye, FileText, Image, Code, Link2 
} from 'lucide-react';

interface AdminDashboardProps {
  isDarkMode: boolean;
  adminToken: string;
  onRefreshData: () => void;
  allProjects: Project[];
  allCertificates: Certificate[];
  allBlogs: Blog[];
}

export default function AdminDashboard({
  isDarkMode,
  adminToken,
  onRefreshData,
  allProjects,
  allCertificates,
  allBlogs
}: AdminDashboardProps) {
  // Tabs state
  const [activeTab, setActiveTab] = useState<'stats' | 'projects' | 'blogs' | 'certificates' | 'messages'>('stats');

  // Core stats dynamic state
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingStats, setIsLoadingStats] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Form states (Creating/Editing)
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [formType, setFormType] = useState<'project' | 'blog' | 'certificate'>('project');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Modular Form Fields State
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectTech, setProjectTech] = useState('');
  const [projectImage, setProjectImage] = useState('');
  const [projectGithub, setProjectGithub] = useState('');
  const [projectLive, setProjectLive] = useState('');
  const [projectCategory, setProjectCategory] = useState('Full-Stack');

  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogThumbnail, setBlogThumbnail] = useState('');

  const [certTitle, setCertTitle] = useState('');
  const [certOrg, setCertOrg] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certImage, setCertImage] = useState('');
  const [certLink, setCertLink] = useState('');

  // Status Indicators
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);

  // Load Dashboard statistics and feedback messages
  const loadStatsAndMessages = async () => {
    try {
      setIsLoadingStats(true);
      setIsLoadingMessages(true);

      // 1. Fetch dashboard stats
      const statsRes = await fetch('/api/dashboard/stats', {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }

      // 2. Fetch contact messages
      const msgsRes = await fetch('/api/messages', {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      if (msgsRes.ok) {
        const msgsData = await msgsRes.json();
        // Sort newest first
        setMessages(msgsData.sort((a: Message, b: Message) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
    } catch (err) {
      console.error('Error synchronizing admin dashboard records:', err);
    } finally {
      setIsLoadingStats(false);
      setIsLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (adminToken) {
      loadStatsAndMessages();
    }
  }, [adminToken, allProjects, allCertificates, allBlogs]);

  // Handle Mark Message as Read
  const handleMarkAsRead = async (msgId: string) => {
    try {
      const res = await fetch(`/api/messages/${msgId}/read`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      if (res.ok) {
        // Update local message state list
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, read: true } : m));
        // Soft refresh counts
        loadStatsAndMessages();
      }
    } catch (err) {
      console.error('Failed to update message status:', err);
    }
  };

  // Handle object Deletions
  const handleDeleteItem = async (type: 'projects' | 'blogs' | 'certificates', itemId: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete this ${type.slice(0, -1)} reference?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/${type}/${itemId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      if (res.ok) {
        onRefreshData(); // Re-sync global state
        loadStatsAndMessages(); // Sync local metrics
      } else {
        const errBody = await res.json();
        alert(errBody.error || `Failed to delete item from ${type}.`);
      }
    } catch (err) {
      console.error('Error deleting reference:', err);
    }
  };

  // Open Composition Form Modal
  const openComposeModal = (type: 'project' | 'blog' | 'certificate', existingItem?: any) => {
    setFormType(type);
    setSubmitError(null);
    
    if (existingItem) {
      setIsEditing(true);
      setEditingId(existingItem.id);

      if (type === 'project') {
        setProjectTitle(existingItem.title);
        setProjectDescription(existingItem.description);
        setProjectTech(existingItem.technologies.join(', '));
        setProjectImage(existingItem.image);
        setProjectGithub(existingItem.githubLink);
        setProjectLive(existingItem.liveLink);
        setProjectCategory(existingItem.category);
      } else if (type === 'blog') {
        setBlogTitle(existingItem.title);
        setBlogContent(existingItem.content);
        setBlogThumbnail(existingItem.thumbnail);
      } else if (type === 'certificate') {
        setCertTitle(existingItem.title);
        setCertOrg(existingItem.organization);
        setCertDate(existingItem.issueDate);
        setCertImage(existingItem.image);
        setCertLink(existingItem.certificateLink);
      }
    } else {
      setIsEditing(false);
      setEditingId(null);

      // Pre-populate empty forms
      setProjectTitle('');
      setProjectDescription('');
      setProjectTech('');
      setProjectImage('');
      setProjectGithub('');
      setProjectLive('');
      setProjectCategory('Full-Stack');

      setBlogTitle('');
      setBlogContent('');
      setBlogThumbnail('');

      setCertTitle('');
      setCertOrg('');
      setCertDate(new Date().toISOString().split('T')[0]);
      setCertImage('');
      setCertLink('');
    }

    setIsFormModalOpen(true);
  };

  // Close Form Modal
  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setSubmitError(null);
  };

  // Submit Form changes
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmittingForm(true);

    let endpoint = '';
    let method = 'POST';
    let payload: any = {};

    // Build model paths & records
    if (formType === 'project') {
      endpoint = isEditing ? `/api/projects/${editingId}` : '/api/projects';
      method = isEditing ? 'PUT' : 'POST';
      payload = {
        title: projectTitle.trim(),
        description: projectDescription.trim(),
        image: projectImage.trim(),
        githubLink: projectGithub.trim(),
        liveLink: projectLive.trim(),
        category: projectCategory,
        technologies: projectTech.split(',').map(t => t.trim()).filter(Boolean)
      };

      if (!payload.title || !payload.description) {
        setSubmitError('Project Title and Description description are required.');
        setIsSubmittingForm(false);
        return;
      }
    } else if (formType === 'blog') {
      endpoint = isEditing ? `/api/blogs/${editingId}` : '/api/blogs';
      method = isEditing ? 'PUT' : 'POST';
      payload = {
        title: blogTitle.trim(),
        content: blogContent.trim(),
        thumbnail: blogThumbnail.trim()
      };

      if (!payload.title || !payload.content) {
        setSubmitError('Blog Title and Content description are required.');
        setIsSubmittingForm(false);
        return;
      }
    } else if (formType === 'certificate') {
      endpoint = isEditing ? `/api/certificates/${editingId}` : '/api/certificates';
      method = isEditing ? 'PUT' : 'POST';
      payload = {
        title: certTitle.trim(),
        organization: certOrg.trim(),
        issueDate: certDate,
        image: certImage.trim(),
        certificateLink: certLink.trim()
      };

      if (!payload.title || !payload.organization) {
        setSubmitError('Certificate Title and Issuing Organization are required.');
        setIsSubmittingForm(false);
        return;
      }
    }

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        onRefreshData(); // Re-sync frontend catalog
        setIsFormModalOpen(false); // Close Modal
        loadStatsAndMessages(); // Sync dashboard counts
      } else {
        const bodyError = await response.json();
        setSubmitError(bodyError.error || 'Failed to persist document.');
      }
    } catch (err: any) {
      setSubmitError(err.message || 'Connecting to database server failed.');
    } finally {
      setIsSubmittingForm(false);
    }
  };

  return (
    <div className={`min-h-[85vh] p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`}>
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight font-display flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-indigo-650" />
            <span>Secure Admin Workspace</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Publish custom full-stack solutions, write developer logs, and read structured inquiries.
          </p>
        </div>

        <button
          onClick={loadStatsAndMessages}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all ${
            isDarkMode 
              ? 'bg-slate-900 border-slate-800 text-zinc-300 hover:bg-slate-800' 
              : 'bg-white border-zinc-250 text-zinc-70s hover:bg-zinc-100 shadow-xs'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Synchronize Ledger</span>
        </button>
      </div>

      {/* Primary Analytics Tab controllers */}
      <div className="flex items-center gap-1 overflow-x-auto pb-3 mb-8 border-b border-zinc-200 dark:border-slate-850 scrollbar-none">
        {[
          { tab: 'stats', name: 'Overview Stats', icon: <BarChart3 className="w-4 h-4" /> },
          { tab: 'projects', name: 'Projects Ledgers', icon: <Layout className="w-4 h-4" /> },
          { tab: 'blogs', name: 'Dev Journals', icon: <BookOpen className="w-4 h-4" /> },
          { tab: 'certificates', name: 'Authorizations', icon: <Award className="w-4 h-4" /> },
          { tab: 'messages', name: 'Feedback Feed', icon: <Mail className="w-4 h-4" /> }
        ].map((item) => (
          <button
            key={item.tab}
            onClick={() => setActiveTab(item.tab as any)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === item.tab
                ? 'bg-indigo-655 text-white bg-indigo-600 shadow-md'
                : isDarkMode
                  ? 'text-zinc-450 hover:text-white hover:bg-slate-900'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      {/* CORE TAB CONTENTS */}

      {/* 1. OVERVIEW STATS TAB */}
      {activeTab === 'stats' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Diagnostic Metrics counts */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Registered Projects', count: stats?.projectsCount ?? '0', color: 'text-indigo-600 dark:text-indigo-400', icon: <Layout className="w-5 h-5 text-indigo-500" /> },
              { title: 'Certificates Audited', count: stats?.certificatesCount ?? '0', color: 'text-emerald-600 dark:text-emerald-400', icon: <Award className="w-5 h-5 text-emerald-500" /> },
              { title: 'Composer Logs', count: stats?.blogsCount ?? '0', color: 'text-sky-600 dark:text-sky-400', icon: <BookOpen className="w-5 h-5 text-sky-500" /> },
              { title: 'Contact messages', count: stats?.unreadMessagesCount !== undefined ? `${stats.unreadMessagesCount} unread` : '0', color: 'text-rose-600 dark:text-rose-400', icon: <Mail className="w-5 h-5 text-rose-500" /> }
            ].map((metric, i) => (
              <div key={i} className={`p-5 rounded-2xl border flex items-center justify-between ${
                isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-zinc-200/80 shadow-xs'
              }`}>
                <div>
                  <span className="text-[10px] sm:text-xs font-semibold text-zinc-400 uppercase tracking-wider">{metric.title}</span>
                  <p className={`text-xl sm:text-2xl font-extrabold font-display mt-2 ${metric.color}`}>
                    {metric.count}
                  </p>
                </div>
                <div className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-slate-800' : 'bg-zinc-50'}`}>
                  {metric.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Direct creation buttons */}
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-zinc-200 shadow-xs'
            }`}>
              <h3 className="text-sm font-extrabold tracking-tight font-display mb-4">Direct Compilation Actions</h3>
              <div className="space-y-4">
                <button
                  onClick={() => openComposeModal('project')}
                  className="w-full p-4 hover:bg-zinc-100 dark:hover:bg-slate-800 border-2 border-dashed border-zinc-200 dark:border-slate-800 rounded-xl flex items-center justify-between text-xs font-bold transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <Layout className="w-4.5 h-4.5 text-indigo-500" />
                    <span>Compile New Project Card</span>
                  </span>
                  <Plus className="w-4 h-4" />
                </button>

                <button
                  onClick={() => openComposeModal('blog')}
                  className="w-full p-4 hover:bg-zinc-100 dark:hover:bg-slate-800 border-2 border-dashed border-zinc-200 dark:border-slate-800 rounded-xl flex items-center justify-between text-xs font-bold transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpen className="w-4.5 h-4.5 text-sky-505" />
                    <span>Compose New Tech Journal</span>
                  </span>
                  <Plus className="w-4 h-4" />
                </button>

                <button
                  onClick={() => openComposeModal('certificate')}
                  className="w-full p-4 hover:bg-zinc-100 dark:hover:bg-slate-800 border-2 border-dashed border-zinc-200 dark:border-slate-800 rounded-xl flex items-center justify-between text-xs font-bold transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <Award className="w-4.5 h-4.5 text-emerald-500" />
                    <span>Audit New Certificate Record</span>
                  </span>
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Messages block */}
            <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-zinc-200 shadow-xs'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-extrabold tracking-tight font-display">Recent Inquiries</h3>
                  <button onClick={() => setActiveTab('messages')} className="text-indigo-605 text-xs font-bold hover:underline">
                    View all
                  </button>
                </div>

                <div className="space-y-3">
                  {messages.slice(0, 3).map((m) => (
                    <div 
                      key={m.id} 
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 text-xs ${
                        m.read 
                          ? 'border-zinc-200/40 bg-zinc-50/20' 
                          : 'bg-indigo-500/5 border-indigo-500/10'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold truncate">{m.name}</span>
                          {!m.read && (
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0"></span>
                          )}
                        </div>
                        <p className="text-zinc-400 mt-1 truncate leading-none">{m.subject}</p>
                      </div>

                      {!m.read && (
                        <button
                          onClick={() => handleMarkAsRead(m.id)}
                          className="px-2.5 py-1 bg-indigo-650 hover:bg-indigo-750 text-white rounded-md text-[10px] font-bold"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <p className="text-xs text-zinc-455 py-6 text-center">No stored feedback invoices.</p>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* 2. PROJECTS LEDGERS TAB */}
      {activeTab === 'projects' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold font-display">Manage App Project Records ({allProjects.length})</h3>
            <button
              onClick={() => openComposeModal('project')}
              className="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Compile Project</span>
            </button>
          </div>

          {/* Simple Tabular list for Projects CRUD */}
          <div className={`border rounded-2xl overflow-hidden ${
            isDarkMode ? 'border-slate-800 bg-slate-900/20' : 'border-zinc-200 bg-white'
          }`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                
                <thead>
                  <tr className={`border-b ${isDarkMode ? 'border-slate-850 bg-slate-900' : 'border-zinc-150 bg-zinc-50'}`}>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Cover</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Title & Category</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Technologies</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {allProjects.map((proj) => (
                    <tr key={proj.id} className="border-b border-zinc-100 dark:border-slate-850 hover:bg-zinc-50/50 dark:hover:bg-slate-950/20">
                      
                      <td className="p-4 whitespace-nowrap">
                        <img 
                          src={proj.image} 
                          alt="" 
                          className="w-12 h-10 object-cover rounded-lg border dark:border-slate-800" 
                        />
                      </td>

                      <td className="p-4">
                        <div className="font-extrabold text-zinc-90 w-48 truncate">{proj.title}</div>
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-teal-400 uppercase mt-0.5 inline-block">{proj.category}</span>
                      </td>

                      <td className="p-4">
                        <div className="flex flex-wrap gap-1 max-w-xs sm:max-w-md">
                          {proj.technologies.slice(0, 4).map((tech, idx) => (
                            <span key={idx} className="bg-zinc-100 dark:bg-slate-800 text-[10px] px-1.5 py-0.5 rounded text-zinc-500 font-semibold">{tech}</span>
                          ))}
                        </div>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openComposeModal('project', proj)}
                            className="p-1.5 hover:text-indigo-600 rounded-lg border dark:border-slate-800 hover:bg-zinc-50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                            title="Edit Project"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteItem('projects', proj.id)}
                            className="p-1.5 hover:text-red-500 rounded-lg border dark:border-slate-800 hover:bg-zinc-50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                            title="Delete Project"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

        </div>
      )}

      {/* 3. DEV JOURNALS composition TAB */}
      {activeTab === 'blogs' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold font-display">Manage Developer Logs compositions ({allBlogs.length})</h3>
            <button
              onClick={() => openComposeModal('blog')}
              className="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Compose Log</span>
            </button>
          </div>

          {/* Catalog Tabular view */}
          <div className={`border rounded-2xl overflow-hidden ${
            isDarkMode ? 'border-slate-800 bg-slate-900/20' : 'border-zinc-200 bg-white'
          }`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                
                <thead>
                  <tr className={`border-b ${isDarkMode ? 'border-slate-850 bg-slate-900' : 'border-zinc-150 bg-zinc-50'}`}>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Cover</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Title & Date</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase">Excerpt Details</th>
                    <th className="p-4 font-bold text-zinc-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {allBlogs.map((b) => (
                    <tr key={b.id} className="border-b border-zinc-100 dark:border-slate-850 hover:bg-zinc-50/50 dark:hover:bg-slate-950/20">
                      
                      <td className="p-4 whitespace-nowrap">
                        <img 
                          src={b.thumbnail} 
                          alt="" 
                          className="w-12 h-10 object-cover rounded-lg border dark:border-slate-800 animate-pulse" 
                        />
                      </td>

                      <td className="p-4">
                        <div className="font-extrabold text-zinc-90 w-48 truncate">{b.title}</div>
                        <span className="text-[10px] text-zinc-405 mt-0.5 block">{new Date(b.createdAt).toLocaleDateString()}</span>
                      </td>

                      <td className="p-4">
                        <p className="text-zinc-500 max-w-xs truncate leading-relaxed">{b.content}</p>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openComposeModal('blog', b)}
                            className="p-1.5 hover:text-indigo-600 rounded-lg border dark:border-slate-800 hover:bg-zinc-50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                            title="Edit Blog"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteItem('blogs', b.id)}
                            className="p-1.5 hover:text-red-500 rounded-lg border dark:border-slate-800 hover:bg-zinc-50 dark:hover:bg-slate-850 transition-all cursor-pointer"
                            title="Delete Blog"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

        </div>
      )}

      {/* 4. CERTIFICATES TAB */}
      {activeTab === 'certificates' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold font-display">Manage Audited Credentials reference ({allCertificates.length})</h3>
            <button
              onClick={() => openComposeModal('certificate')}
              className="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Audit Certificate</span>
            </button>
          </div>

          {/* Simple Grid for Certifications CRUD */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCertificates.map((cert) => (
              <div 
                key={cert.id} 
                className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-zinc-200 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img src={cert.image} alt="" className="w-12 h-12 object-cover rounded-xl border dark:border-slate-800" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-extrabold truncate text-zinc-90 text-sm leading-tight">{cert.title}</h4>
                    <span className="text-[11px] text-zinc-400 mt-1 block truncate font-semibold">{cert.organization}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-slate-850">
                  <span className="text-[10px] font-mono font-bold text-zinc-450 uppercase">{cert.issueDate}</span>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openComposeModal('certificate', cert)}
                      className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-zinc-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDeleteItem('certificates', cert.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-zinc-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* 5. MESSAGES ARCHIVES TAB */}
      {activeTab === 'messages' && (
        <div className="space-y-6 animate-fadeIn">
          
          <h3 className="text-sm font-extrabold font-display">Inbox - Dynamic client submissions ({messages.length})</h3>

          <div className={`border rounded-2xl overflow-hidden ${
            isDarkMode ? 'border-slate-800 bg-slate-900/20' : 'border-zinc-200 bg-white'
          }`}>
            {isLoadingMessages ? (
              <p className="text-xs text-center py-12 text-zinc-400">Syncing feedback logs...</p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-center py-12 text-zinc-450">Inbox empty! No client messaging recorded yet.</p>
            ) : (
              <div className="divide-y divide-zinc-100 dark:divide-slate-850">
                {messages.map((m) => {
                  
                  const messageTime = new Date(m.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  });

                  return (
                    <div key={m.id} className={`p-5 transition-colors ${
                      m.read ? '' : 'bg-indigo-505/5 bg-indigo-50/20 dark:bg-indigo-950/10'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                        <div className="space-y-1">
                          
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-xs sm:text-sm text-zinc-900 dark:text-white capitalize">{m.name}</span>
                            <span className="text-[10px] font-mono text-zinc-405 leading-none">&lt;{m.email}&gt;</span>
                            
                            {!m.read && (
                              <span className="px-2 py-0.5 rounded-full text-[8px] font-extrabold bg-indigo-600 text-white uppercase">New</span>
                            )}
                          </div>

                          <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-200 mt-1">{m.subject}</h4>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-zinc-400 font-semibold">{messageTime}</span>
                          
                          {!m.read && (
                            <button
                              onClick={() => handleMarkAsRead(m.id)}
                              className="p-1.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-lg hover:scale-105 transition-all text-2xs font-extrabold uppercase tracking-wider flex items-center gap-1"
                              title="Mark as Read"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Clarify read</span>
                            </button>
                          )}
                        </div>

                      </div>

                      <p className="text-xs text-zinc-650 dark:text-zinc-300 mt-4 leading-relaxed max-w-4xl p-3 bg-zinc-50 dark:bg-slate-900 border border-zinc-100 dark:border-slate-850/60 rounded-xl font-mono">
                        {m.message}
                      </p>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}


      {/* COMPLEX ADAPTIVE MODAL FORM FOR ALL OBJECTS */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border flex flex-col max-h-[88vh] ${
            isDarkMode ? 'bg-slate-900 border-slate-750 text-white' : 'bg-white border-zinc-250 text-zinc-900'
          }`}>
            
            {/* Modal Head */}
            <div className={`p-4 border-b flex items-center justify-between shrink-0 ${
              isDarkMode ? 'bg-slate-950 border-slate-750' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <h4 className="text-sm font-extrabold uppercase font-mono tracking-wider flex items-center gap-2">
                {isEditing ? <Edit2 className="w-4 h-4 text-indigo-505" /> : <Plus className="w-4 h-4 text-emerald-550" />}
                <span>{isEditing ? 'Modify' : 'Compile New'} {formType} reference</span>
              </h4>

              <button onClick={closeFormModal} className="p-1.5 hover:bg-zinc-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body with internal scrolling */}
            <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
              
              {submitError && (
                <div className="p-3.5 rounded-xl text-xs bg-red-500/10 text-red-600 border border-red-500/20">
                  {submitError}
                </div>
              )}

              {/* Dynamic Inputs selection */}

              {/* A. PROJECT FIELDS MODULE */}
              {formType === 'project' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400">Project Title</label>
                    <input 
                      type="text" required placeholder="SaaS Monitor Console" 
                      value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400">Class/Category</label>
                      <select 
                        value={projectCategory} onChange={(e) => setProjectCategory(e.target.value)}
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-705' : 'bg-zinc-50 border border-zinc-200 bg-white'}`}
                      >
                        <option value="Full-Stack">Full-Stack</option>
                        <option value="AI / ML">AI / ML</option>
                        <option value="Systems / Go">Systems / Go</option>
                        <option value="Blockchain">Blockchain</option>
                        <option value="General">General</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-zinc-400" />
                        <span>GitHub Link</span>
                      </label>
                      <input 
                        type="url" placeholder="https://github.com/..." 
                        value={projectGithub} onChange={(e) => setProjectGithub(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                        <Image className="w-3 h-3 text-zinc-400" />
                        <span>Featured Image Url</span>
                      </label>
                      <input 
                        type="url" placeholder="https://images.unsplash.com/..." 
                        value={projectImage} onChange={(e) => setProjectImage(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-zinc-400" />
                        <span>Launch Live URL</span>
                      </label>
                      <input 
                        type="url" placeholder="https://example.com/demo" 
                        value={projectLive} onChange={(e) => setProjectLive(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                      <Code className="w-3.5 h-3.5 text-zinc-400 animate-pulse" />
                      <span>Technologies (comma separated list)</span>
                    </label>
                    <input 
                      type="text" required placeholder="React, Express.js, TypeScript, Docker" 
                      value={projectTech} onChange={(e) => setProjectTech(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400">Architect Specs & Description</label>
                    <textarea 
                      required rows={3} placeholder="Describe components, SLAs, database strategies..." 
                      value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-505 resize-none ${isDarkMode ? 'bg-slate-800 border border-slate-705' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>
                </div>
              )}

              {/* B. BLOG FIELDS MODULE */}
              {formType === 'blog' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400">Journal Title</label>
                    <input 
                      type="text" required placeholder="Managing State Loops cleanly in React 19" 
                      value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                      <Image className="w-3 h-3 text-zinc-400" />
                      <span>Post Thumbnail Image Link</span>
                    </label>
                    <input 
                      type="url" placeholder="https://images.unsplash.com/..." 
                      value={blogThumbnail} onChange={(e) => setBlogThumbnail(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border-zinc-200'}`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Journal Contents (Markdown supportive string)</span>
                    </label>
                    <textarea 
                      required rows={8} placeholder="Enter blog logs paragraphs..." 
                      value={blogContent} onChange={(e) => setBlogContent(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-505 resize-none ${isDarkMode ? 'bg-slate-800 border border-slate-705' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>
                </div>
              )}

              {/* C. CERTIFICATE FIELDS MODULE */}
              {formType === 'certificate' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-zinc-400">Certificate Title</label>
                    <input 
                      type="text" required placeholder="AWS Solutions Architect Professional" 
                      value={certTitle} onChange={(e) => setCertTitle(e.target.value)} 
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-550 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400">Issuing Organization</label>
                      <input 
                        type="text" required placeholder="Amazon Web Services" 
                        value={certOrg} onChange={(e) => setCertOrg(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-550 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400">Issue Date</label>
                      <input 
                        type="date" required 
                        value={certDate} onChange={(e) => setCertDate(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-505 ${isDarkMode ? 'bg-slate-800 border border-slate-705' : 'bg-zinc-50 border border-zinc-200 bg-white'}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                        <Image className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Institution logo / image Url</span>
                      </label>
                      <input 
                        type="url" placeholder="https://images.unsplash.com/..." 
                        value={certImage} onChange={(e) => setCertImage(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-550 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-zinc-400 flex items-center gap-1">
                        <Link2 className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Credential verification index link</span>
                      </label>
                      <input 
                        type="url" placeholder="https://aws.amazon.com/..." 
                        value={certLink} onChange={(e) => setCertLink(e.target.value)} 
                        className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-550 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-zinc-50 border border-zinc-200'}`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Footer Controls */}
              <div className={`p-4 border-t flex items-center justify-end gap-3 shrink-0 ${isDarkMode ? 'border-slate-850' : 'border-zinc-150'}`}>
                <button
                  type="button" onClick={closeFormModal}
                  className={`px-4 py-2.5 border rounded-xl text-xs font-bold transition-colors ${isDarkMode ? 'border-slate-700 text-zinc-400 hover:text-white' : 'border-zinc-250 text-zinc-700 hover:bg-zinc-50 shadow-xs'}`}
                >
                  Discard Changes
                </button>

                <button
                  type="submit" disabled={isSubmittingForm}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all disabled:opacity-40 cursor-pointer"
                >
                  {isSubmittingForm && (
                     <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                  )}
                  <span>{isEditing ? 'Overwrite Record' : 'Publish Document'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
