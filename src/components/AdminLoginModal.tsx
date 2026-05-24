import React, { useState } from 'react';
import { Mail, Lock, ShieldCheck, X, AlertCircle } from 'lucide-react';

interface AdminLoginModalProps {
  isDarkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (token: string, userData: any) => void;
}

export default function AdminLoginModal({
  isDarkMode,
  isOpen,
  onClose,
  onLoginSuccess
}: AdminLoginModalProps) {
  // Credentials state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    
    if (!email.trim() || !password) {
      setErrorMessage('Please fill in all requested fields.');
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error || 'Invalid credentials or login mismatch.');
      }

      onLoginSuccess(body.token, body.user);
      onClose();
    } catch (err: any) {
      console.error('Authentication failure:', err);
      setErrorMessage(err.message || 'Connecting to authentication module failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      
      <div className={`w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border transition-colors ${
        isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
      }`}>
        
        {/* Head Bar */}
        <div className="p-4 border-b flex items-center justify-between dark:border-slate-800 border-zinc-150">
          <span className="text-[10px] sm:text-xs font-bold font-mono tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-indigo-505" />
            <span>Secure System Gateway</span>
          </span>
          
          <button onClick={onClose} className="p-1 hover:bg-zinc-150 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Login Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="text-center space-y-1 pb-2">
            <h3 className="text-lg font-extrabold font-display leading-tight">Admin Authentication</h3>
            <p className="text-[11px] text-zinc-400">
              Access credentials: <strong className="text-zinc-650 dark:text-zinc-300 select-all font-semibold font-mono">admin@portfolio.pro</strong> / <strong className="text-zinc-655 dark:text-zinc-300 font-semibold font-mono">admin123</strong>
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 bg-red-500/10 text-red-600 border border-red-500/20 rounded-xl text-xs flex items-start gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Email field */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-zinc-405 dark:text-zinc-400 uppercase tracking-wider block">
              Identity Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <input
                type="email"
                required
                placeholder="admin@portfolio.pro"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500 outline-none rounded-xl ${
                  isDarkMode ? 'bg-slate-850 border border-slate-750 text-white' : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                }`}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-zinc-405 dark:text-zinc-400 uppercase tracking-wider block">
              Access Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500 outline-none rounded-xl ${
                  isDarkMode ? 'bg-slate-850 border border-slate-755 text-white' : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                }`}
              />
            </div>
          </div>

          {/* Login confirm button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
          >
            {isLoading && (
              <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
            )}
            <span>{isLoading ? 'Verifying Gateway...' : 'Instate Administrator'}</span>
          </button>

        </form>

      </div>

    </div>
  );
}
