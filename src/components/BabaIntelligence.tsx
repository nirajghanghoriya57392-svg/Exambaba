import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, HelpCircle, Trophy, RefreshCcw, Command, Zap } from 'lucide-react';
import { useIntelligence } from '../hooks/useIntelligence';
import { useTranslation } from 'react-i18next';
import { DOUBT_LIBRARY } from '../data/doubtLibrary';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PageContext } from '../types';
import { safeRender, cn } from '../lib/utils';


// Global instance tracking to prevent duplication - using window as reliable shared state
const getDedicatedCount = () => (window as any).__EXAMSBABA_DEDICATED_COUNT__ || 0;
const setDedicatedCountGlobal = (val: number) => { (window as any).__EXAMSBABA_DEDICATED_COUNT__ = val; };

const subscribers = new Set<(count: number) => void>();

function notifyDedicatedCount() {
  subscribers.forEach(cb => cb(getDedicatedCount()));
}

interface BabaIntelligenceProps {
  context?: PageContext;
  dedicated?: boolean; // If true, render inline as a page block
}

export default function BabaIntelligence({ context, dedicated = false }: BabaIntelligenceProps) {
  const [isOpen, setIsOpen] = useState(dedicated);
  const [input, setInput] = useState('');
  const [hasGreeted, setHasGreeted] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [isCollectingProfile, setIsCollectingProfile] = useState(false);
  const [profile, setProfile] = useState({ age: '', qualification: '', category: 'UR', domicile: '' });
  const [suppressGlobal, setSuppressGlobal] = useState(getDedicatedCount() > 0);
  const { i18n, t } = useTranslation();
  const { messages, askBaba, isThinking, clearChat, suggestedQuestions, checkEligibility } = useIntelligence(context, i18n.language);

  // MANAGE INSTANCE SUPPRESSION
  useEffect(() => {
    const handleCountChange = (count: number) => {
      setSuppressGlobal(count > 0);
    };
    
    subscribers.add(handleCountChange);
    
    // Check initial state
    if (getDedicatedCount() > 0) {
      setSuppressGlobal(true);
    }
    
    if (dedicated) {
      setDedicatedCountGlobal(getDedicatedCount() + 1);
      notifyDedicatedCount();
    }
    
    return () => {
      subscribers.delete(handleCountChange);
      if (dedicated) {
        setDedicatedCountGlobal(Math.max(0, getDedicatedCount() - 1));
        notifyDedicatedCount();
      }
    };
  }, [dedicated]);

  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const isFirstMount = useRef(true);

  useEffect(() => {
    // Only scroll if there's actual chat activity or if the user just opened the floating chat.
    // We avoid scrolling on the very first mount to prevent the whole page from jumping to the bottom.
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (isOpen && messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, isThinking, isOpen, scrollToBottom]);

  // PROACTIVE NUDGE TIMER
  useEffect(() => {
    if (!isOpen && !showNudge) {
      const timer = setTimeout(() => setShowNudge(true), 15000); // Nudge after 15s
      return () => clearTimeout(timer);
    }
  }, [isOpen, showNudge]);

  // AUTO-ENGAGEMENT GREETING
  useEffect(() => {
    if (isOpen && !hasGreeted && context) {
      const timer = setTimeout(() => {
        let greeting = i18n.language === 'hi' 
          ? "नमस्ते! मैं बाबा इंटेलिजेंस हूँ। क्या आप जानते हैं कि **EXAMSBABA.COM** पर आप अपना एडमिट कार्ड, रिजल्ट और जॉब नोटिफिकेशन एक ही क्लिक में पा सकते हैं? " 
          : "Namaste! I am BABA INTELLIGENCE. Did you know on **EXAMSBABA.COM**, you can track your Admit Cards, Results, and Job Notifications in one click? ";
        
        if (context.type === 'home') {
          greeting += i18n.language === 'hi' 
            ? "\n\n🔥 **नए फीचर्स:**\n1. **Engagement Grid:** हर जॉब के लिए इंपॉर्टेंट डेट्स और लिंक्स।\n2. **Mission Pulse:** 'Tinder' जैसा स्वाइप अनुभव जॉब्स ढूंढने के लिए।\n3. **Telegram & WhatsApp Sync:** सीधे अपने फोन पर अपडेट्स पाएं।\n\nमैं आपकी कैसे मदद कर सकता हूँ?" 
            : "\n\n🔥 **New Features:**\n1. **Engagement Grid:** Live tracking of important dates/links.\n2. **Mission Pulse:** 'Tinder-style' swipe for job discovery.\n3. **Telegram & WhatsApp Sync:** Get alerts directly on your phone.\n\nHow can I help you today?";
        } else if (context.type === 'admit-card') {
          greeting += i18n.language === 'hi' 
            ? `\n\nआप **${context.title}** का एडमिट कार्ड देख रहे हैं। हमारे **Engagement Box** में एग्जाम सिटी और डाउनलोड लिंक चेक करें। क्या आपने हमारा टेलीग्राम चैनल ज्वाइन किया है?`
            : `\n\nViewing **${context.title}** Admit Card. Check the **Engagement Box** above for Exam City & Download links. Have you joined our Telegram yet?`;
        } else if (context.type === 'result') {
          greeting += i18n.language === 'hi'
            ? `\n\n**${context.title}** का रिजल्ट आ गया है! ऊपर दिए गए **Engagement Grid** में कट-ऑफ और मेरिट लिस्ट देखें। सिलेक्शन मुबारक!`
            : `\n\n**${context.title}** Results are LIVE! Check the **Engagement Grid** above for Cut-offs and Merit Lists. Success awaits!`;
        } else if (context.type === 'job') {
          greeting += i18n.language === 'hi'
            ? `\n\n**${context.title}** के लिए अप्लाई करने से पहले, मेरा **Eligibility Vault** यूज़ करें। इसमें आपको आयु, योग्यता और सीटों की पूरी जानकारी मिलेगी।`
            : `\n\nBefore applying for **${context.title}**, use my **Eligibility Vault**. Get exact details on Age, Qualification, and Vacancy Matrix.`;
        } else if (context.type === 'board') {
          greeting += i18n.language === 'hi'
            ? `\n\nबोर्ड एग्जाम्स के बाद सही करियर चुनना चाहते हैं? **EXAMSBABA.COM** का 'Board Hub' आपको बेस्ट ऑप्शंस दिखाएगा।`
            : `\n\nPlanning your career after Board Exams? **EXAMSBABA.COM's** 'Board Hub' shows you the best post-schooling pathways.`;
        }

        askBaba(greeting, true); 
        setHasGreeted(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isOpen, hasGreeted, context, askBaba, i18n.language]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isThinking) return;
    askBaba(input);
    setInput('');
  };

  const handleSuggestedDoubt = (question: string) => {
    if (isThinking) return;
    askBaba(question);
    if (!isOpen) setIsOpen(true);
  };

  const startEligibilityCheck = () => {
    setIsCollectingProfile(true);
    if (!isOpen) setIsOpen(true);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCollectingProfile(false);
    checkEligibility(profile);
  };

  if (dedicated) {
    return (
      <div className="my-12 px-6">
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[600px] max-w-4xl mx-auto">
          {/* HEADER */}
          <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-saffron rounded-2xl flex items-center justify-center text-navy shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase tracking-tight">BABA INTELLIGENCE</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active Selection Support • v2.5</p>
              </div>
            </div>
            <button onClick={clearChat} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
              <RefreshCcw className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* CHAT BODY */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50/50 custom-scrollbar">
            {messages.length === 0 && !isCollectingProfile && (
              <div className="text-center py-12 flex flex-col items-center justify-center min-h-[300px]">
                 <div className="w-24 h-24 bg-blue-600/10 rounded-[40px] flex items-center justify-center mb-6 text-blue-600 animate-pulse">
                    <MessageSquare className="w-10 h-10" />
                 </div>
                 <h4 className="text-2xl font-black text-navy mb-2 uppercase tracking-tighter">Your AI Selection Mentor</h4>
                 <p className="text-slate-500 max-w-xs mx-auto text-sm font-medium mb-8">Ask anything about this page or your general preparation strategy.</p>
                 
                 {context?.type === 'job' && (
                   <button 
                    onClick={startEligibilityCheck}
                    className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                   >
                     <Zap className="w-4 h-4" /> Check My Eligibility
                   </button>
                 )}
              </div>
            )}

            {isCollectingProfile && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border-2 border-emerald-100 p-8 rounded-[2rem] shadow-xl max-w-md mx-auto">
                <h4 className="text-lg font-black text-navy uppercase tracking-tight mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-500" /> Eligibility Details
                </h4>
                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Age</label>
                      <input required type="number" value={profile.age} onChange={e => setProfile({...profile, age: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-bold" placeholder="e.g. 24" />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
                      <select value={profile.category} onChange={e => setProfile({...profile, category: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-bold">
                        <option>UR</option>
                        <option>OBC</option>
                        <option>SC</option>
                        <option>ST</option>
                        <option>EWS</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Highest Qualification</label>
                    <input required value={profile.qualification} onChange={e => setProfile({...profile, qualification: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-bold" placeholder="e.g. Graduate (B.Sc)" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Domicile State</label>
                    <input required value={profile.domicile} onChange={e => setProfile({...profile, domicile: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-bold" placeholder="e.g. Rajasthan" />
                  </div>
                  <button type="submit" className="w-full py-4 bg-navy text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[0.65rem] shadow-xl hover:bg-black transition-all">
                    Verify Eligibility Now
                  </button>
                </form>
              </motion.div>
            )}

            {messages.map(m => (
               <div key={m.id} className={cn("flex flex-col max-w-[85%]", m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start")}>
                  <div className={cn("p-5 rounded-3xl text-sm leading-relaxed shadow-sm", m.role === 'user' ? "bg-blue-600 text-white rounded-tr-none" : "bg-white border border-slate-100 text-slate-800 rounded-tl-none")}>
                    <div className="markdown-content prose prose-slate prose-sm max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{safeRender(m.content)}</ReactMarkdown>
                    </div>
                  </div>
               </div>
            ))}
            {isThinking && (
              <div className="flex gap-2 p-4 bg-white border border-slate-100 rounded-2xl w-fit animate-pulse">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200" />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* INPUT */}
          <div className="p-6 border-t border-slate-100 bg-white">
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar min-h-[52px]">
              {suggestedQuestions.map((q, idx) => (
                <button key={idx} onClick={() => handleSuggestedDoubt(q)} className="px-4 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 whitespace-nowrap transition-colors">
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your selection doubt..." className="flex-1 px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-blue-600 font-bold" />
              <button type="submit" disabled={!input.trim() || isThinking} className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:opacity-50">
                <Send className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (!dedicated && suppressGlobal) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      <AnimatePresence>
        {isOpen ? (
          <IntelligenceErrorBoundary>
            <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
            className="w-[calc(100vw-32px)] sm:w-[380px] h-[75vh] sm:h-[580px] max-h-[calc(100vh-100px)] bg-white/95 backdrop-blur-3xl border border-white shadow-[0_32px_128px_-16px_rgba(0,0,0,0.3)] rounded-[32px] overflow-hidden flex flex-col mb-4 ring-1 ring-black/5"
          >
            {/* TACTICAL HEADER */}
            <div className="p-4 flex items-center justify-between bg-navy text-white shadow-lg z-20 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-saffron to-orange-400 flex items-center justify-center text-navy shadow-lg shadow-saffron/20 transform rotate-3">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-white flex items-center gap-1.5 uppercase text-[10px] tracking-widest leading-none">
                    {context?.type && context.type !== 'home' ? `${context.type.replace('-', ' ')} Hub` : 'BABA B.I.'}
                    <span className="text-[8px] bg-white/20 text-saffron px-1.5 py-0.5 rounded-full">PRO</span>
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="flex gap-0.5">
                      <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse delay-75" />
                    </div>
                    <span className="text-[8px] text-white/50 font-bold tracking-tight truncate max-w-[140px] uppercase">
                      {safeRender(context?.title) || 'System Operational'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={clearChat}
                  className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                  title="Clear Console"
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="ml-1 p-2 bg-red-500/20 text-red-200 hover:bg-red-500 hover:text-white rounded-xl transition-all group flex items-center gap-2 border border-red-500/30"
                  title="Terminate Session"
                >
                  <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Terminate</span>
                </button>
              </div>
            </div>

            {/* CHAT MISSION AREA */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-slate-50/30">
              {messages.length === 0 && !isCollectingProfile && (
                <div className="space-y-6 pt-4 text-center">
                  <div className="w-20 h-20 bg-blue-600 rounded-[32px] flex items-center justify-center mx-auto mb-4 shadow-xl shadow-blue-200 rotate-3 animate-pulse">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-xl font-black text-slate-900 leading-tight">Expert Selection<br/>Guidance System</h4>
                  <p className="text-sm text-slate-500 font-medium px-8 mb-4">
                    100% Factual answers from the **Baba Vault**. Type your doubt or pick a topic below.
                  </p>
                  
                  {context?.type === 'job' && (
                    <button 
                      onClick={startEligibilityCheck}
                      className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                    >
                      <Zap className="w-3 h-3" /> Check Eligibility
                    </button>
                  )}
                </div>
              )}

              {isCollectingProfile && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border-2 border-emerald-100 p-6 rounded-3xl shadow-xl">
                  <h4 className="text-sm font-black text-navy uppercase tracking-tight mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-500" /> Your Details
                  </h4>
                  <form onSubmit={handleProfileSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Age</label>
                        <input required type="number" value={profile.age} onChange={e => setProfile({...profile, age: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-emerald-500 outline-none font-bold text-sm" placeholder="24" />
                      </div>
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
                        <select value={profile.category} onChange={e => setProfile({...profile, category: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-emerald-500 outline-none font-bold text-sm">
                          <option>UR</option>
                          <option>OBC</option>
                          <option>SC</option>
                          <option>ST</option>
                          <option>EWS</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Qualification</label>
                      <input required value={profile.qualification} onChange={e => setProfile({...profile, qualification: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-emerald-500 outline-none font-bold text-sm" placeholder="e.g. 12th Pass" />
                    </div>
                    <div>
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Domicile State</label>
                      <input required value={profile.domicile} onChange={e => setProfile({...profile, domicile: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:border-emerald-500 outline-none font-bold text-sm" placeholder="e.g. UP" />
                    </div>
                    <button type="submit" className="w-full py-3 bg-navy text-white rounded-xl font-black uppercase tracking-[0.1em] text-[10px] shadow-lg hover:bg-black transition-all">
                      Check Eligibility
                    </button>
                    <button type="button" onClick={() => setIsCollectingProfile(false)} className="w-full py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">Cancel</button>
                  </form>
                </motion.div>
              )}

              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "flex flex-col max-w-[88%]",
                    m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    m.role === 'user' 
                      ? "bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-100" 
                      : "bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm"
                  )}>
                    <div className="markdown-content prose prose-slate max-w-none prose-sm">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {safeRender(m.content)}
                      </ReactMarkdown>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-widest px-1">
                    {m.role === 'user' ? 'Candidate' : 'B.I. Mentor'} • {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </motion.div>
              ))}

              {isThinking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-start mr-auto max-w-[85%]"
                >
                  <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-blue-600 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-blue-600 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-blue-600 rounded-full" />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consulting Mission Vault...</span>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* TARGETED FAQ AREA (Scrollable) */}
            <div className="bg-slate-50/50 border-t border-black/5 p-3 min-h-[70px] shrink-0">
              <div className="flex items-center gap-2 mb-2 px-2">
                <Sparkles className="w-3 h-3 text-blue-600" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suggested Queries</p>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar px-1 h-[36px]">
                {(suggestedQuestions.length > 0 ? suggestedQuestions : DOUBT_LIBRARY.slice(0, 10).map(d => d.question)).map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedDoubt(q)}
                    className="flex-shrink-0 px-4 py-1.5 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl text-[11px] font-bold text-slate-700 transition-all shadow-sm whitespace-nowrap h-full flex items-center"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* INTEL INPUT BRIDGE */}
            <div className="p-5 border-t border-black/5 bg-white">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your doubt here..."
                  className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-[20px] text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-bold placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  className="absolute right-2 w-11 h-11 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-xl flex items-center justify-center transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
              <div className="text-[10px] text-center text-slate-400 mt-4 leading-none flex items-center justify-center gap-1.5 font-black uppercase tracking-tighter opacity-60">
                <Trophy className="w-3 h-3 flex-shrink-0" />
                EXAMSBABA.COM • AI SELECTION MENTOR
              </div>
            </div>
          </motion.div>
          </IntelligenceErrorBoundary>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center"
          >
            {/* TACTICAL PULSE RING */}
            <div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-500 rounded-[22px] blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
            
            <div className="relative w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-[24px] flex items-center justify-center text-white shadow-2xl shadow-blue-500/30">
              <MessageSquare className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              </div>
            </div>
            
            {/* TOOLTIP NUDGE */}
            <AnimatePresence>
              {showNudge && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="absolute right-20 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shadow-xl"
                >
                  Any doubt? Ask Baba!
                  <button onClick={(e) => { e.stopPropagation(); setShowNudge(false); }} className="ml-2 hover:text-red-400"><X className="w-3 h-3 inline" /></button>
                  <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// PREMIUM ERROR BOUNDARY FOR INTELLIGENCE MODULE
import React from 'react';

export class IntelligenceErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 text-center bg-white rounded-[32px] shadow-2xl border border-red-100 w-[420px]">
          <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8 text-red-600" />
          </div>
          <h4 className="text-lg font-bold text-slate-800">Intelligence Link Fatal Error</h4>
          <p className="text-sm text-slate-500 mt-2">The RAG engine encountered a rendering anomaly. Mission data is safe.</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-bold shadow-lg"
          >
            Re-initialize Link
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
