import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, Send, X, Sparkles, MessageSquare, AlertCircle, Calendar, ShieldCheck, Mail } from 'lucide-react';

interface AIAssistantWidgetProps {
  isDarkMode: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAssistantWidget({ isDarkMode }: AIAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Default introductory messages
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('assistant_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }));
      } catch (e) {
        // Fallback
      }
    }
    return [
      {
        id: 'welcome',
        role: 'assistant',
        content: `Welcome! I'm Alex's AI portfolio assistant. Ask me anything about his projects, skills, certifications, work accomplishments, or how to get in touch!`,
        timestamp: new Date()
      }
    ];
  });

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Sync history to local storage
  useEffect(() => {
    localStorage.setItem('assistant_chat_history', JSON.stringify(messages));
  }, [messages]);

  // Scroll messages log to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  // Quick prompt suggestion items
  const promptSuggestions = [
    { label: "⚡ Key Tech Stack", text: "What is Alex's core technological stack and skills?" },
    { label: "🎓 Stanford CS Degree", text: "Tell me about his Stanford Computer Science degree." },
    { label: "🚀 High-Value Projects", text: "Show me his top professional portfolio projects." },
    { label: "🏆 Stanford Hackathon", text: "What is his Autonomous Glider Trajectory hackathon win?" },
    { label: "📞 Connect / Interview", text: "How can I contact Alex to schedule an interview?" }
  ];

  const handleSendMessage = async (rawText: string) => {
    const query = rawText.trim();
    if (!query) return;

    setInputText('');
    setErrorStatus(null);

    // Create unique message objects
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Map current messages to format for history
      const formattedHistory = messages.map(m => ({
        role: m.role,
        message: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: query,
          history: formattedHistory
        })
      });

      if (!res.ok) {
        throw new Error('Connection error. Failed to reach the assistant agent.');
      }

      const body = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: body.text || 'I could not synthesize a clear response. Please try again.',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat Assistant Fetch Failure:', err);
      setErrorStatus(err.message || 'Connecting to assistant endpoint failed.');
      
      // Auto reply indicating error
      const errReply: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `Sorry, I'm experiencing temporary trouble accessing the AI gateway. Here is a quick summary of Alex's profile instead: B.S. in CS from Stanford University (Honors), Senior Full-Stack Cloud Architect specializing in low-latency React & Express setups. Contact him at admin@portfolio.pro.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChatHistory = () => {
    localStorage.removeItem('assistant_chat_history');
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: `Welcome! I'm Alex's AI portfolio assistant. Ask me anything about his projects, skills, certifications, work accomplishments, or how to get in touch!`,
        timestamp: new Date()
      }
    ]);
  };

  return (
    <>
      {/* Floating Action Button with pulse action */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="btn_floating_ai_assistant"
          className={`relative p-4 rounded-full shadow-2xl transition-all duration-300 group cursor-pointer focus:ring-4 focus:ring-indigo-500/20 active:scale-95 ${
            isOpen
              ? 'bg-red-500 text-white rotate-90 scale-90'
              : 'bg-gradient-to-tr from-indigo-600 via-indigo-600 to-indigo-550 text-white hover:scale-105 hover:shadow-indigo-500/25 hover:shadow-lg'
          }`}
          title="AI Assistant Gateway"
        >
          {/* Subtle surrounding glow ring */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full border-2 border-indigo-400 opacity-60 animate-ping" />
          )}

          {isOpen ? (
            <X className="w-5 h-5 shrink-0" />
          ) : (
            <div className="relative flex items-center gap-1.5 leading-none">
              <Bot className="w-5.5 h-5.5" />
              <div className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </div>
            </div>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            id="panel_ai_assistant"
            className={`fixed bottom-24 right-4 sm:right-6 lg:right-8 z-50 w-[calc(100vw-32px)] sm:w-96 h-[500px] sm:h-[550px] rounded-3xl overflow-hidden shadow-2xl border flex flex-col transition-colors duration-300 md:max-w-md ${
              isDarkMode
                ? 'bg-slate-900/95 backdrop-blur-xl border-slate-800 text-white'
                : 'bg-white/95 backdrop-blur-xl border-zinc-200 text-zinc-900'
            }`}
          >
            {/* Header section with gradient */}
            <div className="p-4 bg-gradient-to-r from-indigo-700 via-indigo-650 to-violet-750 text-white relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-white/10 rounded-xl">
                    <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-display tracking-tight flex items-center gap-1.5">
                      <span>Alex's AI Assistant</span>
                    </h3>
                    <p className="text-[10px] text-indigo-200 font-mono">
                      ● Active Companion (Gemini Core)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={clearChatHistory}
                    className="p-1.5 hover:bg-white/10 text-indigo-200 hover:text-white rounded-lg transition-colors cursor-pointer text-[10px] font-semibold"
                    title="Clear history chat logs"
                  >
                    Clear History
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-indigo-100 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Warning if offline */}
            {errorStatus && (
              <div className="bg-red-500/10 border-b border-red-500/15 p-2 text-[10px] text-red-600 dark:text-red-400 flex items-center gap-1.5 shrink-0">
                <AlertCircle className="w-3.5 h-3.5" />
                <span className="truncate">{errorStatus}</span>
              </div>
            )}

            {/* Conversation Log Body */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 divide-y-0 scrollbar-thin"
              style={{ scrollBehavior: 'smooth' }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div className="flex items-start gap-2 max-w-[85%]">
                    {msg.role === 'assistant' && (
                      <div className="w-6.5 h-6.5 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0 mt-0.5 border border-indigo-500/15">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    
                    <div className="space-y-1">
                      <div
                        className={`p-3 text-xs leading-relaxed rounded-2xl ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-tr from-indigo-600 to-indigo-550 text-white rounded-tr-none'
                            : isDarkMode
                            ? 'bg-slate-850 border border-slate-800 text-zinc-100 rounded-tl-none markdown-body'
                            : 'bg-zinc-100/90 text-zinc-800 border border-zinc-150 rounded-tl-none markdown-body'
                        }`}
                        style={{ whiteSpace: 'pre-line' }}
                      >
                        {msg.content}
                      </div>
                      
                      <span className="text-[9px] text-zinc-400 block px-1 text-right font-mono">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {msg.role === 'user' && (
                      <div className="w-6.5 h-6.5 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5 border border-emerald-500/15">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Loader Typing indicator */}
              {isLoading && (
                <div className="flex justify-start items-center gap-2 animate-pulse mt-2">
                  <div className="w-6.5 h-6.5 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="px-3.5 py-2.5 bg-zinc-100 dark:bg-slate-850 rounded-2xl rounded-tl-none text-[11px] text-zinc-400 flex items-center gap-1.5 border dark:border-slate-800 border-zinc-150">
                    <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Suggestion Chips Container */}
            {messages.length === 1 && !isLoading && (
              <div className="px-4 py-2 border-t border-zinc-150 dark:border-slate-800 bg-zinc-50/50 dark:bg-slate-900/30">
                <p className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest pb-1.5">
                  Quick Topics
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                  {promptSuggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(sug.text)}
                      className="px-2 py-1 text-[10px] font-medium border rounded-xl cursor-pointer hover:border-indigo-500 hover:text-indigo-600 transition-colors bg-white dark:bg-slate-850 border-zinc-200 dark:border-slate-800 hover:bg-indigo-50/10 select-none shrink-0"
                    >
                      {sug.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t dark:border-slate-800 border-zinc-200 flex items-center gap-1.5 bg-white dark:bg-slate-900 shrink-0"
            >
              <input
                type="text"
                placeholder="Ask about skills, certificates, projects..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                className={`flex-1 text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-xl ${
                  isDarkMode
                    ? 'bg-slate-850 text-white border border-slate-755'
                    : 'bg-zinc-50 text-zinc-800 border border-zinc-200'
                }`}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="p-2 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:hover:bg-indigo-600 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center text-xs"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
