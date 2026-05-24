import React, { useState } from 'react';
import { Mail, User, BookOpen, Send, CheckCircle2, AlertCircle, MapPin, Calendar, Clock, Sparkles } from 'lucide-react';

interface ContactProps {
  isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
  // Input fields state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Status triggers
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);
  const [errorInfo, setErrorInfo] = useState<string | null>(null);

  // Simple front-end validation check
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessInfo(null);
    setErrorInfo(null);

    // Guard matches
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorInfo('All required fields (Name, Email, Message) must be filled.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorInfo('A valid email format is required.');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'General Portfolio Inquiry',
          message: message.trim()
        })
      });

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || 'Failed to submit contact message.');
      }

      setSuccessInfo('Inquiry successfully recorded in secure ledger! Alex will reach out shortly.');
      // Clear values
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      console.error(err);
      setErrorInfo(err.message || 'Connecting server failed. Please try again!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      className={`py-24 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-950 text-white' 
          : 'bg-white text-zinc-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-650 dark:text-teal-400 uppercase inline-block font-mono">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Initiate a Secure Inquiry
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-450 max-w-lg mx-auto">
            Submit contract parameters, enterprise questions, or simple general greetings straight to the ledger.
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-6 rounded-2xl border transition-all ${
              isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-zinc-50 border-zinc-200'
            }`}>
              <h3 className="text-lg font-bold font-display mb-2 text-zinc-900 dark:text-white">Alex Morgan</h3>
              <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed mb-6">
                Based in San Francisco, working on remote telemetry, scalable cloud architectures, and interactive responsive interfaces.
              </p>

              {/* Coordinates entries list */}
              <div className="space-y-4">
                
                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl border ${
                    isDarkMode ? 'bg-slate-850 border-slate-800 text-teal-400' : 'bg-white border-zinc-200 text-indigo-600'
                  }`}>
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-none">PRIMARY BASE</p>
                    <p className="text-xs font-bold mt-1 text-zinc-700 dark:text-zinc-200">San Francisco, California</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl border ${
                    isDarkMode ? 'bg-slate-850 border-slate-800 text-teal-400' : 'bg-white border-zinc-200 text-indigo-600'
                  }`}>
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-none">WORK OPERATIONS</p>
                    <p className="text-xs font-bold mt-1 text-zinc-700 dark:text-zinc-200">Monday - Friday (Full Availability)</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl border ${
                    isDarkMode ? 'bg-slate-850 border-slate-800 text-teal-400' : 'bg-white border-zinc-200 text-indigo-600'
                  }`}>
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider leading-none">TYPICAL RESPONSE LATENCY</p>
                    <p className="text-xs font-bold mt-1 text-zinc-700 dark:text-zinc-200">Under 6 Hours Verified</p>
                  </div>
                </div>

              </div>

              {/* Security signature block */}
              <div className={`p-4 rounded-xl border mt-8 flex items-center gap-3 ${
                isDarkMode 
                  ? 'bg-slate-950/40 border-slate-850/60 text-slate-400' 
                  : 'bg-indigo-50/50 border-indigo-100/50 text-indigo-650'
              }`}>
                <Sparkles className="w-4.5 h-4.5 text-indigo-505 animate-pulse" />
                <span className="text-[10px] font-mono leading-relaxed">
                  All transmissions are parsed, validated, and stored permanently in our server-side JSON ledger.
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form panel */}
          <div className="lg:col-span-7">
            
            <form onSubmit={handleSubmit} className={`p-6 md:p-8 rounded-2xl border space-y-5 flex flex-col ${
              isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-zinc-50 border-zinc-200/90'
            }`}>
              
              <h3 className="text-lg font-bold font-display text-zinc-900 dark:text-white">Inquiry Form</h3>
              
              {/* Alert Feedback Messages */}
              {successInfo && (
                <div className="p-4 rounded-xl border bg-emerald-500/10 text-emerald-600 border-emerald-500/25 flex items-start gap-2.5 text-xs">
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                  <span>{successInfo}</span>
                </div>
              )}

              {errorInfo && (
                <div className="p-4 rounded-xl border bg-red-500/10 text-red-650 border-red-500/25 flex items-start gap-2.5 text-xs">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{errorInfo}</span>
                </div>
              )}

              {/* Inputs Core Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Developer Name Field */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 dark:text-zinc-400 uppercase tracking-widest block leading-none">
                    Name <span className="text-red-550">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-405">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full pl-9 pr-3 py-2.5 rounded-xl text-xs sm:text-xs tracking-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        isDarkMode 
                          ? 'bg-slate-850 border border-slate-750 text-white placeholder:text-zinc-500' 
                          : 'bg-white border border-zinc-250 text-zinc-800 placeholder:text-zinc-400 shadow-2xs'
                      }`}
                    />
                  </div>
                </div>

                {/* Developer Email Field */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-405 dark:text-zinc-400 uppercase tracking-widest block leading-none">
                    Email address <span className="text-red-550">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-405">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="amercer@enterprise.io"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-9 pr-3 py-2.5 rounded-xl text-xs sm:text-xs tracking-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        isDarkMode 
                          ? 'bg-slate-850 border border-slate-755 text-white placeholder:text-zinc-500' 
                          : 'bg-white border border-zinc-250 text-zinc-805 placeholder:text-zinc-405 shadow-2xs'
                      }`}
                    />
                  </div>
                </div>

              </div>

              {/* Subject Title Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-405 dark:text-zinc-400 uppercase tracking-widest block leading-none">
                  Subject Topic
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-405">
                    <BookOpen className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="E.g. Q3 Scalability Engagement Project details"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-505 transition-all ${
                      isDarkMode 
                        ? 'bg-slate-850 border border-slate-755 text-white placeholder:text-zinc-500' 
                        : 'bg-white border border-zinc-250 text-zinc-805 placeholder:text-zinc-405 shadow-2xs'
                    }`}
                  />
                </div>
              </div>

              {/* Message Content Area */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-405 dark:text-zinc-400 uppercase tracking-widest block leading-none">
                  Message Content <span className="text-red-550">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Summarize your architecture requirements or greeting..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`w-full p-3.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-505 transition-all resize-none ${
                    isDarkMode 
                       ? 'bg-slate-850 border border-slate-755 text-white placeholder:text-zinc-505' 
                       : 'bg-white border border-zinc-250 text-zinc-805 placeholder:text-zinc-405 shadow-2xs'
                  }`}
                />
              </div>

              {/* Submit Trigger Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto self-end px-6 py-3 bg-indigo-650 hover:bg-indigo-755 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/15 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{isSubmitting ? 'Transmitting Inquiries...' : 'Transmit Message'}</span>
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
