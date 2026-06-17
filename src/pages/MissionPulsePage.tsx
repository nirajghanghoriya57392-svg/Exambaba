import { useNavigate, useSearchParams } from "react-router-dom";
import { Zap, Target } from "lucide-react";
import { MissionPulse } from "../components/MissionPulse";
import { useState, useEffect, useMemo } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Job } from '../types';
import { DEMO_JOBS } from '../demoData';
import { useMotionValue } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export default function MissionPulsePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pulseType = searchParams.get('type') || 'all'; 
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  useEffect(() => {
    let jobTypeFilter: string | null = null;
    if (pulseType === 'admit') jobTypeFilter = 'AdmitCard';
    else if (pulseType === 'result') jobTypeFilter = 'Result';
    else if (pulseType === 'vacancy') jobTypeFilter = 'Job';
    else if (pulseType === 'board-result') jobTypeFilter = 'BoardResult';

    const q = jobTypeFilter 
      ? query(collection(db, 'jobs'), where('type', '==', jobTypeFilter))
      : query(collection(db, 'jobs'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      let fetched: Job[] = [];
      snapshot.forEach(doc => { fetched.push({ id: doc.id, ...doc.data() } as Job); });
      
      if (fetched.length < 15) {
        const demoNeeded = 15 - fetched.length;
        const matchingDemo = jobTypeFilter === null 
          ? DEMO_JOBS 
          : DEMO_JOBS.filter((j: Job) => j.type === jobTypeFilter);
        
        // Take unique items from demo that are not already in fetched (by title or ID)
        const additional = matchingDemo.filter(dj => !fetched.some(fj => fj.title === dj.title)).slice(0, demoNeeded);
        fetched = [...fetched, ...additional];
      }
      
      const sorted = fetched.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
      setJobs(sorted);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [pulseType]);

  const getTitle = () => {
    switch(pulseType) {
      case 'vacancy': return 'Live Vacancies';
      case 'admit': return 'Admit card intel';
      case 'result': return 'Merit Authority Active';
      case 'board-result': return 'Board Exam Result';
      default: return 'Mission Pulse';
    }
  };

  return (
    <div className="fixed inset-0 bg-[#02020a] overflow-hidden flex flex-col font-outfit selection:bg-saffron/30">
      <Helmet>
        <title>{getTitle()} | EXAMSBABA.COM Intelligence</title>
        <meta name="description" content={`Access premium ${getTitle()} data and intelligence on EXAMSBABA.COM.`} />
      </Helmet>

      {loading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-8 z-[120] bg-[#02020a]">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-white/5 rounded-full"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-saffron border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-green/20 border-b-transparent rounded-full animate-[spin_1.5s_linear_infinite]"></div>
            <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-saffron fill-saffron animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="text-white font-black text-sm uppercase tracking-[0.6em] animate-pulse">Syncing Tactical Intel</div>
            <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10">
              <span className="text-white/20 text-[0.55rem] font-black uppercase tracking-[0.3em]">Accessing National Gazette Repositories...</span>
            </div>
          </div>
        </div>
      ) : (
        <MissionPulse jobs={jobs} dragX={dragX} dragY={dragY} />
      )}
    </div>
  );
}
