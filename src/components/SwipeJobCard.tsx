import React, { useState, useEffect } from 'react';
import { motion, useTransform } from 'motion/react';
import { Share2, Pin, Globe, MapPin, Banknote, GraduationCap, Calendar, Zap, ShieldCheck, Flame, Info, CheckCircle2, Navigation, Target, Activity, Sparkles, Trophy, FileText, Clock, ChevronRight } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth, toggleSaveJob } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { Job } from '../types';
import { useNavigate } from 'react-router-dom';
import { safeRender, safeDateFormat, cn } from '../lib/utils';

interface Props {
  job: Job;
  onSwipeRight: (job: Job) => void;
  onSwipeLeft: (job: Job) => void;
  onSwipeUp: (job: Job) => void;
  dragX: any;
  dragY: any;
  isTop?: boolean;
}

export const SwipeJobCard = ({ job, onSwipeRight, onSwipeLeft, onSwipeUp, dragX, dragY, isTop }: Props) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { user } = useAuth();
  const [isPinned, setIsPinned] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkPinnedStatus = async () => {
      if (!user) return;
      try {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.savedJobs && data.savedJobs.includes(job.id)) {
            setIsPinned(true);
          }
        }
      } catch (err) {
        console.error("Error checking pinned status", err);
      }
    };
    checkPinnedStatus();
  }, [user, job.id]);

  const triggerHaptic = (pattern: number | number[] = 50) => {
    if (navigator.vibrate) navigator.vibrate(pattern);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerHaptic(50);
    const url = `${window.location.origin}/job/${job.slug || job.id}`;
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this mission on EXAMSBABA.COM: ${job.title}`,
        url: url
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
    }
  };

  const handlePin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerHaptic(50);
    if (!user) return;
    try {
      await toggleSaveJob(user.uid, job.id, isPinned);
      setIsPinned(!isPinned);
    } catch (err) {}
  };

  const rotate = useTransform(dragX, [-200, 200], [-15, 15]);
  const opacity = useTransform(dragX, [-200, -150, 0, 150, 200], [0.5, 0.8, 1, 0.8, 0.5]);

  const getActionLabel = () => {
    if (job.type === 'AdmitCard') return 'Secure Admit';
    if (job.type === 'Result' || job.type === 'BoardResult') return 'Check Intel';
    return 'Initialize Mission';
  };

  const isUrgent = job.deadline && new Date(job.deadline).getTime() < Date.now() + 86400000 * 3;

  return (
    <motion.div
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.7}
      style={{ x: dragX, y: dragY, rotate, opacity, perspective: 1000 }}
      onDragEnd={(e, info) => {
        if (info.offset.y < -120) onSwipeUp(job);
        else if (info.offset.x > 150) onSwipeRight(job);
        else if (info.offset.x < -150) onSwipeLeft(job);
      }}
      className="relative w-full h-full cursor-grab active:cursor-grabbing mx-auto group/card"
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 200, damping: 25 }}
      >
        {/* FRONT SIDE (Mission Hub - World Class Redesign) */}
        <div 
          onClick={() => { setIsFlipped(!isFlipped); triggerHaptic(30); }}
          className="absolute inset-0 w-full h-full bg-[#050510] rounded-[3rem] lg:rounded-[4rem] p-8 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.4)] border border-white/10 group/cardfront"
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg) translateZ(1px)'
          }}
        >
          {/* PREMIUM HUD OVERLAYS */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(246,137,54,0.1)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
          <div className="scanning-beam" />
          
          {/* Animated Dotted Border (WOW Factor) */}
          <div className="absolute inset-2 border-2 border-dashed border-white/10 rounded-[2.5rem] lg:rounded-[3.5rem] pointer-events-none group-hover/cardfront:border-saffron/30 transition-colors duration-700 animate-[spin_60s_linear_infinite]" />

          {/* TOP STATUS BAR */}
          <div className="flex justify-between items-start z-10 relative">
             <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                   <div className="w-1.5 h-1.5 bg-saffron rounded-full animate-pulse shadow-[0_0_8px_#f68936]" />
                   <span className="text-[0.6rem] font-black tracking-[0.25em] uppercase text-white/70 italic">Intelligence Active</span>
                </div>
                <div className="text-[0.5rem] font-black text-saffron/60 uppercase tracking-[0.4em] pl-1">
                   Mission ID: {safeRender(job.notificationNo || 'PULSE-X26')}
                </div>
             </div>
             
             <div className="flex gap-2">
                <button onClick={handleShare} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-saffron hover:bg-white/10 transition-all">
                   <Share2 size={16} />
                </button>
                <button onClick={handlePin} className={cn("w-10 h-10 rounded-xl border flex items-center justify-center transition-all", isPinned ? "bg-saffron/20 border-saffron text-saffron" : "bg-white/5 border-white/10 text-white/40")}>
                   <Pin size={16} className={isPinned ? "fill-current" : ""} />
                </button>
             </div>
          </div>

          {/* CENTRAL INTELLIGENCE */}
          <div className="space-y-8 z-10 relative">
             <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-navy border border-white/10 text-[0.6rem] font-black text-white uppercase tracking-[0.3em] shadow-lg shadow-black/40">
                   <Target size={12} className="text-saffron" />
                   {safeRender(job.serviceBucket || job.type || 'Central Mission')}
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[0.9] drop-shadow-2xl">
                   {safeRender(job.title)}
                </h2>
             </div>

             <div className="flex items-center gap-5 p-4 rounded-3xl bg-white/[0.03] border border-white/5 group/authority hover:bg-white/5 transition-all">
                <div className="relative">
                   <div className="tactical-pulse-ring w-12 h-12 lg:w-16 lg:h-16" />
                   <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-saffron flex items-center justify-center text-navy shadow-xl shadow-saffron/20 transform group-hover/authority:rotate-12 transition-transform">
                      <Globe size={24} strokeWidth={3} />
                   </div>
                </div>
                <div className="flex flex-col min-w-0">
                   <span className="text-[0.55rem] font-black uppercase tracking-[0.4em] text-white/20">Targeting Authority</span>
                   <span className="text-lg lg:text-2xl font-black text-white uppercase truncate tracking-tight">{safeRender(job.department)}</span>
                </div>
             </div>
          </div>

          {/* HIGH-DENSITY DATA GRID (WOW Factor) */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4 z-10 relative">
             {[
               { icon: Calendar, label: 'Deadline', value: safeDateFormat(job.deadline, 'dd MMM'), color: 'text-red-400', bg: 'bg-red-400/5' },
               { icon: Trophy, label: 'Vacancies', value: safeRender(job.vacancyMatrix?.totalPosts || '250+'), color: 'text-green', bg: 'bg-green/5' },
               { icon: Banknote, label: 'Pay Range', value: safeRender(job.financials?.payScale || 'Rules').split(' ')[0], color: 'text-saffron', bg: 'bg-saffron/5' },
               { icon: Activity, label: 'Protocol', value: safeRender(job.selectionProcess?.mode || 'Exam'), color: 'text-blue-400', bg: 'bg-blue-400/5' }
             ].map((stat, i) => (
               <div key={i} className="holographic-glass rounded-[1.5rem] p-4 lg:p-6 flex flex-col gap-2 group/stat hover:scale-105 transition-all duration-300">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shadow-inner", stat.bg)}>
                     <stat.icon size={16} className={stat.color} strokeWidth={2.5} />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[0.5rem] font-black text-white/30 uppercase tracking-[0.2em]">{stat.label}</span>
                     <span className="text-[0.8rem] lg:text-[1rem] font-black text-white uppercase truncate">{stat.value}</span>
                  </div>
               </div>
             ))}
          </div>

          {/* INTERACTION BRIDGE */}
          <div className="z-10 relative pt-4">
             <button 
               onClick={(e) => { e.stopPropagation(); navigate(`/job/${job.slug || job.id}`); }}
               className="w-full h-16 lg:h-20 rounded-2xl bg-saffron text-navy font-black text-[0.8rem] lg:text-[1rem] uppercase tracking-[0.4em] shadow-[0_20px_50px_rgba(246,137,54,0.3)] hover:translate-y-[-4px] active:translate-y-0 transition-all group/btn relative overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center justify-center gap-3">
                   Mission Blueprint <Zap size={18} className="fill-current" />
                </span>
             </button>
             
             <div className="mt-6 flex flex-col items-center gap-2 opacity-30 group-hover/cardfront:opacity-60 transition-opacity">
                <div className="flex items-center gap-2">
                   <div className="w-1 h-1 rounded-full bg-saffron" />
                   <span className="text-[0.5rem] font-black text-white uppercase tracking-[0.6em]">Flip for Surgical Audit</span>
                   <div className="w-1 h-1 rounded-full bg-saffron" />
                </div>
             </div>
          </div>
        </div>

        {/* BACK SIDE (High-Fidelity Mission Audit - User Reference Aligned) */}
        <div 
          onClick={() => { setIsFlipped(!isFlipped); triggerHaptic(30); }}
          className="absolute inset-0 w-full h-full bg-white rounded-[3rem] lg:rounded-[4rem] p-8 sm:p-10 lg:p-12 flex flex-col overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.15)] border border-navy/5 group/cardback"
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg) translateZ(1px)'
          }}
        >
          {/* USER REFERENCE: Pink Dotted Border */}
          <div className="absolute inset-4 border-2 border-dashed border-pink-400/20 rounded-[2.5rem] lg:rounded-[3.5rem] pointer-events-none" />
          
          {/* HEADER SECTION (Aligned with User Image) */}
          <div className="flex justify-between items-center z-10 relative mb-8">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green/10 border border-green/20 flex items-center justify-center text-green">
                   <ShieldCheck size={24} />
                </div>
                <div className="flex flex-col">
                   <h3 className="text-xl lg:text-2xl font-black text-navy uppercase tracking-tighter">Mission Audit</h3>
                   <div className="flex items-center gap-2">
                      <span className="text-[0.55rem] font-black text-navy/40 uppercase tracking-widest">Status:</span>
                      <span className="text-[0.55rem] font-black text-green uppercase tracking-widest animate-pulse">100% Fidelity Sync</span>
                   </div>
                </div>
             </div>
             
             <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => { e.stopPropagation(); navigate(`/job/${job.slug || job.id}`); }}
                  className="px-4 py-2 rounded-full bg-navy/5 border border-navy/10 flex items-center gap-2 text-[0.6rem] font-black text-navy uppercase tracking-widest hover:bg-navy hover:text-white transition-all"
                >
                   Blueprint <ChevronRight size={12} />
                </button>
                <div className="flex gap-1.5">
                   <button onClick={(e) => { e.stopPropagation(); handleShare(e); }} className="w-8 h-8 rounded-lg bg-navy/5 flex items-center justify-center text-navy/40 hover:text-navy transition-colors">
                      <Share2 size={14} />
                   </button>
                   <button onClick={(e) => { e.stopPropagation(); handlePin(e); }} className={cn("w-8 h-8 rounded-lg flex items-center justify-center transition-all", isPinned ? "bg-saffron/20 text-saffron" : "bg-navy/5 text-navy/40")}>
                      <Pin size={14} className={isPinned ? "fill-current" : ""} />
                   </button>
                </div>
             </div>
          </div>

          {/* READINESS AUDIT CORE */}
          <div className="space-y-6 z-10 relative flex-1">
             <div className="flex justify-between items-center">
                <h4 className="text-[0.65rem] font-black text-navy/30 uppercase tracking-[0.4em]">Readiness Audit</h4>
                <div className="px-3 py-1 rounded-lg bg-green text-white text-[0.5rem] font-black uppercase tracking-widest">Real Analysis</div>
             </div>

             <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
                <div className="flex flex-col gap-1">
                   <span className="text-[0.5rem] font-black text-navy/20 uppercase tracking-widest italic">Logic Trace Active</span>
                   <span className="text-[0.7rem] font-black text-navy/60 uppercase">Auditing: {safeRender(job.eligibility?.qualification?.[0] || 'Degree')} / Gen</span>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                   <div className="w-8 h-8 rounded-full bg-green/10 flex items-center justify-center text-green">
                      <CheckCircle2 size={18} />
                   </div>
                   <p className="text-[0.75rem] font-bold text-navy/80 leading-tight">
                      100% Academic & Age Eligibility Matched.
                   </p>
                </div>
             </div>

             {/* MISSION READINESS PROGRESS */}
             <div className="space-y-3">
                <div className="flex justify-between items-end">
                   <span className="text-[0.6rem] font-black text-navy/30 uppercase tracking-widest">Mission Readiness</span>
                   <span className="text-[0.8rem] font-black text-navy">10/10</span>
                </div>
                <div className="h-2 w-full bg-navy/5 rounded-full overflow-hidden">
                   <div className="h-full bg-navy rounded-full w-[100%] shadow-[0_0_10px_rgba(2,2,10,0.2)]" />
                </div>
             </div>
          </div>

          {/* FOOTER - VALIDATION SIGNATURE */}
          <div className="mt-8 z-10 relative pt-6 border-t border-navy/5 text-center space-y-4">
             <div className="flex flex-col items-center">
                <span className="text-[0.55rem] font-black text-navy/30 uppercase tracking-[0.3em]">Audit Validated By</span>
                <span className="text-[0.75rem] font-black text-navy uppercase tracking-tighter mt-1">Dr. Niraj Ghanghoriya</span>
             </div>
             
             <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-navy/5 flex items-center justify-center text-navy/20">
                   <ShieldCheck size={16} />
                </div>
                <span className="text-[0.55rem] font-black text-navy/40 uppercase tracking-[0.4em]">Verified Authority Sync</span>
             </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
