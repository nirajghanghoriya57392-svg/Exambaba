import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove, collection, query, where, getDocs } from 'firebase/firestore';
import { Job } from '../types';
import { ShieldCheck, Building2, Clock, Users, Zap, IndianRupee, Share2, MoveRight, ReceiptText, Trophy, Heart, ClipboardCheck, Globe } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { safeRender, safeDateFormat } from '../lib/utils';

interface Props {
  job: Job;
  type: 'vacancy' | 'result' | 'admit' | 'board-result';
  onAction: () => void;
}

export const UnifiedPremiumCard = ({ job, type, onAction }: Props) => {
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [appStatus, setAppStatus] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setIsSaved(data.savedJobs?.includes(job.id) || false);
        }

        const q = query(
          collection(db, 'applications'), 
          where('userId', '==', user.uid), 
          where('jobId', '==', job.id)
        );
        const appSnap = await getDocs(q);
        if (!appSnap.empty) {
          setAppStatus(appSnap.docs[0].data().status);
        }
      } catch (err) {
        console.error("Error fetching card data", err);
      }
    };
    fetchData();
  }, [user, job.id]);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (navigator.share) {
        await navigator.share({
          title: job.title,
          text: `Check out this mission: ${job.title}`,
          url: `${window.location.origin}/job/${job.slug || job.id}`
        });
      } else {
        await navigator.clipboard.writeText(`${window.location.origin}/job/${job.slug || job.id}`);
        alert('Link copied to clipboard!');
      }
    } catch (err) {
      console.log('Share error', err);
    }
  };

  const toggleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      alert("Please authenticate via the Profile panel to pin missions.");
      return;
    }
    
    try {
      const userRef = doc(db, 'users', user.uid);
      if (isSaved) {
        await updateDoc(userRef, {
          savedJobs: arrayRemove(job.id)
        });
        setIsSaved(false);
      } else {
        await updateDoc(userRef, {
          savedJobs: arrayUnion(job.id)
        });
        setIsSaved(true);
      }
    } catch (err) {
      console.error("Error toggling save status", err);
    }
  };

  const getBadge = () => {
    const baseClass = "px-3 py-1.5 rounded-full text-[0.65rem] font-black tracking-widest flex items-center gap-1.5 uppercase backdrop-blur-sm border shadow-sm transition-all relative overflow-hidden group/badge";
    const pulseDot = <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
    </span>;

    switch(type) {
      case 'result': return (
        <div className={`${baseClass} bg-blue-50/80 border-blue-200 text-blue-600`}>
          {pulseDot} <Trophy className="w-3 h-3" /> Result Declared
        </div>
      );
      case 'admit': return (
        <div className={`${baseClass} bg-green/10 border-green/30 text-green-700`}>
          {pulseDot} <ReceiptText className="w-3 h-3" /> Hall Ticket Live
        </div>
      );
      case 'board-result': return (
        <div className={`${baseClass} bg-purple-50/80 border-purple-200 text-purple-600`}>
          {pulseDot} <Globe className="w-3 h-3" /> Board Highlights
        </div>
      );
      default: return (
        <div className={`${baseClass} bg-saffron/10 border-saffron/30 text-saffron-dark`}>
          <ShieldCheck className="w-3 h-3" /> Verified Admin
        </div>
      );
    }
  };

  const getActionStyles = () => {
    switch(type) {
      case 'result': return 'bg-gradient-to-r from-blue-600 to-indigo-700 shadow-blue-600/25 hover:scale-[1.02] active:scale-[0.98]';
      case 'admit': return 'bg-gradient-to-r from-green to-emerald-700 shadow-green/25 hover:scale-[1.02] active:scale-[0.98]';
      case 'board-result': return 'bg-gradient-to-r from-purple-600 to-pink-700 shadow-purple-600/25 hover:scale-[1.02] active:scale-[0.98]';
      default: return 'bg-gradient-to-r from-saffron to-orange-700 shadow-saffron/25 hover:scale-[1.02] active:scale-[0.98]';
    }
  }

  const getActionText = () => {
    switch(type) {
      case 'result': return 'Analyze Results';
      case 'admit': return 'Download Permit';
      case 'board-result': return 'View Performance';
      default: return 'Mission Blueprint';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="bento-card scanner-effect glow-border-tricolour p-4 lg:p-5 flex flex-col h-full overflow-hidden group relative"
    >
       {/* SCANLINE OVERLAY */}
       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/5 to-transparent h-1/2 w-full -translate-y-full group-hover:animate-[scan_2s_linear_infinite] pointer-events-none z-20" />

       {/* Signature Tricolour Bar */}
       <div className="absolute top-0 left-0 w-full h-1.5 flex z-30">
         <div className="h-full flex-1 bg-saffron" />
         <div className="h-full flex-1 bg-white" />
         <div className="h-full flex-1 bg-green" />
       </div>
       {/* Ambient Back Glow */}
       <div className="absolute -top-32 -right-32 w-64 h-64 bg-saffron/10 rounded-full blur-[100px] group-hover:bg-saffron/20 transition-all duration-700 pointer-events-none" />
       <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-green/10 rounded-full blur-[100px] group-hover:bg-green/20 transition-all duration-700 pointer-events-none" />

       <div className="flex justify-between items-start mb-3 relative z-10">
         <div className="flex flex-wrap gap-2 max-w-[75%]">
           {getBadge()}
           {appStatus && (
             <div className={`px-3 py-1.5 rounded-lg text-[0.65rem] font-bold tracking-widest flex items-center gap-1.5 uppercase backdrop-blur-sm border shadow-sm ${
               appStatus === 'Selected' ? 'bg-green/10 border-green/30 text-green' :
               appStatus === 'Shortlisted' ? 'bg-navy/10 border-navy/30 text-navy' :
               'bg-slate-50 border-slate-200 text-slate-500'
             }`}>
               <ClipboardCheck className="w-3.5 h-3.5" /> {appStatus}
             </div>
           )}
         </div>
         <div className="text-[0.65rem] text-slate-400 font-bold flex items-center gap-2 uppercase tracking-widest bg-white/40 border border-white/60 px-3 py-1.5 rounded-lg shadow-sm backdrop-blur-md">
           <Clock className="w-3.5 h-3.5 opacity-60" /> {safeDateFormat(job.createdAt || Date.now(), 'dd MMM')}
         </div>
       </div>

       <div className="flex gap-5 mb-3 relative z-10">
         <div className="w-16 h-16 bg-navy/5 rounded-2xl border border-navy/10 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-navy group-hover:text-white transition-all duration-700 group-hover:rotate-6">
           <Building2 className="w-8 h-8 opacity-80 group-hover:scale-110 transition-transform" />
         </div>
         <div className="flex-1 space-y-2">
           <div className="text-[0.7rem] font-black tracking-[0.25rem] text-saffron uppercase">{safeRender(job.department)}</div>
           <h3 className="text-2xl font-black text-navy leading-[1.1] tracking-tight group-hover:text-navy-light transition-colors line-clamp-2 uppercase">{safeRender(job.title)}</h3>
         </div>
       </div>

       <div className="grid grid-cols-2 gap-2 mb-3 relative z-10">
         {/* BOX 1: DEADLINE */}
         <div className="glass-card rounded-2xl p-4 flex flex-col justify-center gap-1.5 hover:bg-white transition-all border-white/40 hover:shadow-xl group/box">
           <div className="flex items-center gap-2 text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">
             <div className="w-1.5 h-1.5 bg-saffron rounded-full group-hover/box:animate-ping" />
             {type === 'vacancy' ? 'Deadline' : 'Schedules'}
           </div>
           <span className="font-black text-navy text-[0.8rem] whitespace-nowrap uppercase tracking-tighter">{job.deadline ? safeDateFormat(job.deadline, 'dd MMM yyyy') : 'Live Mission'}</span>
         </div>

         {/* BOX 2: SEATS */}
         <div className="glass-card rounded-2xl p-4 flex flex-col justify-center gap-1.5 hover:bg-white transition-all border-white/40 hover:shadow-xl group/box">
           <div className="flex items-center gap-2 text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">
             <div className="w-1.5 h-1.5 bg-green rounded-full group-hover/box:animate-ping" />
             Seats
           </div>
           <span className="font-black text-navy text-[0.8rem] uppercase tracking-tighter truncate">{safeRender(job.vacancyMatrix?.totalPosts) || 'Refer Doc'}</span>
         </div>

         {/* BOX 3: PAY RANGE */}
         <div className="glass-card rounded-2xl p-4 flex flex-col justify-center gap-1.5 hover:bg-white transition-all border-white/40 hover:shadow-xl group/box">
           <div className="flex items-center gap-2 text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">
             <IndianRupee className="w-2.5 h-2.5 text-navy/40 group-hover/box:text-navy group-hover/box:scale-125 transition-all" />
             Pay Range
           </div>
           <span className="font-black text-navy text-[0.8rem] tracking-tighter truncate">
             {job.salary?.short || job.financials?.payScale || 'As Per Rules'}
           </span>
         </div>

         {/* BOX 4: PROCESS */}
         <div className="glass-card rounded-2xl p-4 flex flex-col justify-center gap-1.5 hover:bg-white transition-all border-white/40 hover:shadow-xl group/box">
           <div className="flex items-center gap-2 text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">
             <Zap className="w-2.5 h-2.5 text-saffron/60 group-hover/box:text-saffron group-hover/box:scale-125 transition-all" />
             Process
           </div>
           <span className="font-black text-navy text-[0.8rem] tracking-tighter truncate uppercase">
             {job.selectionProcess?.selectionType || job.selectionProcess?.mode || 'Direct'}
           </span>
         </div>
       </div>

        <div className="pt-5 mb-8 border-t border-slate-100 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center"><Users className="w-3 h-3 text-slate-400" /></div>
              <div className="w-6 h-6 rounded-full border-2 border-white bg-navy text-white text-[8px] flex items-center justify-center font-bold">+12k</div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">Confidence</div>
              <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                 <div className="w-4/5 h-full bg-emerald-500 rounded-full" />
              </div>
            </div>
          </div>
          <div className="text-[0.75rem] font-bold tracking-tight text-slate-500 leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
            <span className="text-navy not-italic font-black text-[0.65rem] uppercase tracking-widest mr-2 bg-navy/5 px-2 py-0.5 rounded">Criteria</span> {safeRender(job.eligibility?.academic) || 'Check official gazette for eligibility rules.'}
          </div>
        </div>

       <div className="flex gap-4 relative z-10 mt-auto">
         <motion.button 
           whileTap={{ scale: 0.95 }}
           onClick={handleShare} 
           className="w-14 h-14 glass-panel-heavy rounded-xl flex items-center justify-center text-navy/60 hover:text-navy hover:shadow-xl transition-all duration-300 shrink-0 cursor-pointer border-white/60"
         >
           <Share2 className="w-5 h-5" />
         </motion.button>
         
         <motion.button 
           whileTap={{ scale: 0.98 }}
           onClick={onAction} 
           className={`flex-1 px-6 py-3 rounded-xl text-white flex items-center justify-center gap-2 text-[0.7rem] font-black uppercase tracking-[0.2em] transition-all shadow-lg ${getActionStyles()}`}
         >
           {getActionText()} <MoveRight className="w-4 h-4 ml-1" />
         </motion.button>
         
         <motion.button 
           whileTap={{ scale: 0.95 }}
           onClick={toggleSave} 
           className={`w-14 h-14 glass-panel-heavy rounded-xl flex items-center justify-center ${isSaved ? 'text-saffron bg-saffron/5' : 'text-navy/60'} hover:text-saffron hover:shadow-xl transition-all duration-300 shrink-0 cursor-pointer border-white/60`}
         >
           <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
         </motion.button>
       </div>
    </motion.div>
  );
};

