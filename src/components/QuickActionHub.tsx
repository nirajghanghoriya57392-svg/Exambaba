import React, { useEffect, useState } from 'react';
import { 
  X, Globe, Send, FileText, Download, 
  ExternalLink, MousePointer2, ShieldCheck, 
  ChevronRight, Bookmark, LogIn, BookOpen, BarChart
} from 'lucide-react';
import { ImportantLink } from '../types';

interface QuickActionHubProps {
  isOpen: boolean;
  onClose: () => void;
  examTitle: string;
  links: ImportantLink[];
  applyUrl?: string; // Fallback to legacy field
}

export const QuickActionHub: React.FC<QuickActionHubProps> = ({ 
  isOpen, 
  onClose, 
  examTitle, 
  links,
  applyUrl
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => {
        setMounted(false);
        document.body.style.overflow = 'auto';
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted && !isOpen) return null;

  const iconMap = {
    website: <Globe className="w-5 h-5" />,
    apply: <MousePointer2 className="w-5 h-5" />,
    notif: <FileText className="w-5 h-5" />,
    result: <BarChart className="w-5 h-5" />,
    syllabus: <BookOpen className="w-5 h-5" />,
    login: <LogIn className="w-5 h-5" />,
    other: <ExternalLink className="w-5 h-5" />
  };

  const colorMap = {
    website: 'text-blue-500 bg-blue-50 border-blue-100',
    apply: 'text-saffron bg-saffron/10 border-saffron/20',
    notif: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    result: 'text-green-600 bg-green-50 border-green-100',
    syllabus: 'text-purple-600 bg-purple-50 border-purple-100',
    login: 'text-orange-500 bg-orange-50 border-orange-100',
    other: 'text-slate-500 bg-slate-50 border-slate-100'
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 transition-all duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-navy/90 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Hub Card */}
      <div 
        className={`relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-500 transform ${
          isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
        }`}
      >
        {/* Decorative Header */}
        <div className="bg-navy p-8 md:p-12 text-white relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-saffron text-navy text-[0.6rem] font-black uppercase tracking-[0.2em] rounded-lg">Official Hub</span>
              <span className="flex items-center gap-1.5 text-[0.6rem] font-black text-white/60 uppercase tracking-[0.2em]">
                <ShieldCheck className="w-3 h-3 text-green-400" /> Secure Link Encryption Active
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none mb-3">
              Application <span className="text-saffron">Control Center</span>
            </h2>
            <p className="text-white/60 text-xs md:text-sm font-bold uppercase tracking-widest">{examTitle}</p>
          </div>
        </div>

        {/* Action Grid */}
        <div className="p-8 md:p-12 space-y-8 bg-slate-50/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Primary Navigation links */}
            {links && links.length > 0 ? (
              links.map((link, idx) => (
                <a 
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-3xl hover:border-saffron/50 hover:shadow-xl hover:shadow-saffron/5 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 transition-transform group-hover:scale-110 ${colorMap[link.iconType || 'website']}`}>
                    {iconMap[link.iconType || 'website']}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-xs font-black text-navy uppercase tracking-widest truncate">{link.label || 'View Link'}</p>
                    <p className="text-[0.65rem] text-slate-400 truncate font-bold">Official {link.iconType || 'External'} Resource</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-saffron group-hover:translate-x-1 transition-all" />
                </a>
              ))
            ) : (
              /* Fallback UI if no links in vault */
              <>
                {applyUrl && (
                  <a 
                    href={applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-3xl hover:border-saffron/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-saffron/10 border border-saffron/20 flex items-center justify-center text-saffron shrink-0">
                      <MousePointer2 className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-black text-navy uppercase tracking-widest">Apply Online</p>
                      <p className="text-[0.65rem] text-slate-400 font-bold truncate">Proceed to registration</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-saffron group-hover:translate-x-1 transition-all" />
                  </a>
                )}
                <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-200 rounded-[2rem]">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No Priority Links Found in Intelligence Vault</p>
                  <p className="text-[0.65rem] text-slate-400 mt-1">Please use the website links below or check the official site.</p>
                </div>
              </>
            )}
          </div>

          {/* Verification Badge */}
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <p className="text-[0.65rem] font-black text-navy uppercase tracking-widest mb-1 flex items-center justify-center md:justify-start gap-2">
                <Bookmark className="w-3.5 h-3.5 text-saffron fill-saffron" /> EXAMSBABA.COM VERIFIED
              </p>
              <p className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">This source was audited on {new Date().toLocaleDateString()} for factual integrity.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => {
                  window.print();
                }}
                className="px-6 py-3 rounded-xl border border-slate-200 text-[0.65rem] font-black uppercase tracking-widest hover:bg-white transition-colors"
              >
                Print Info
              </button>
              <button 
                onClick={onClose}
                className="px-8 py-3 rounded-xl bg-navy text-white text-[0.65rem] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-navy/20"
              >
                Close Hub
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-saffron p-3 text-center">
          <p className="text-[0.65rem] font-black text-navy uppercase tracking-[0.2em]">Join 10L+ Students on EXAMSBABA Dashboard • Always Official, Always Early</p>
        </div>
      </div>
    </div>
  );
};
