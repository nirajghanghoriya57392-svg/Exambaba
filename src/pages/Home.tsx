import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Job } from '../types';
import { Zap, MoveRight, Trophy, Bell, Globe, Sparkles, Navigation, AlertCircle, Quote, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { UnifiedPremiumCard } from '../components/UnifiedPremiumCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { FilterBar } from '../components/FilterBar';
import { DEMO_JOBS } from '../demoData';
import BabaIntelligence from '../components/BabaIntelligence';

const TestimonialsSection = () => {
  const { t } = useTranslation();
  const reviews = [
    {
      name: "Rahul Sharma",
      role: "IAS Aspirant",
      text: "EXAMSBABA.COM's Selection Engine is a game changer. The Eligibility Vault saved me from a major application mistake. 100% accurate data!",
      stars: 5,
      avatar: "/avatars/rahul.png"
    },
    {
      name: "Priya Singh",
      role: "Bank PO Candidate",
      text: "The Target Intelligence feature helped me understand exactly where me stand. Mission Pulse makes job discovery fun and super fast. Best in India!",
      stars: 5,
      avatar: "/avatars/priya.png"
    },
    {
      name: "Ankit Verma",
      role: "SSC CGL Aspirant",
      text: "Finally a site that respects our time. No fake news, only verified updates. The B.I. Chatbot is like having a personal mentor 24/7.",
      stars: 5,
      avatar: "/avatars/ankit.png"
    }
  ];

  return (
    <section className="py-12 sm:py-20 px-4 bg-slate-50/50">
      <div className="w-full max-w-none space-y-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black text-navy uppercase tracking-tighter mb-4">
            Selection Success Stories
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[0.6rem] sm:text-xs">
            Trusted by Thousands of Aspirants Across India
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 relative group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                ))}
              </div>
              <p className="text-slate-600 font-medium italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-2xl bg-slate-100 p-1" />
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black text-navy uppercase tracking-tighter leading-none">
                    EXAMSBABA<span className="text-saffron">.COM</span>
                  </span>
                  <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-[0.3em] leading-none mt-1.5">Intelligence Command</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  return (
    <motion.section 
      style={{ scale, opacity, y }}
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden py-12 md:py-24 mesh-gradient-premium"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="floating-blob w-96 h-96 bg-saffron/20 top-0 -left-20" />
        <div className="floating-blob w-[500px] h-[500px] bg-green/10 -bottom-20 -right-20 animation-delay-2000" />
        <div className="floating-blob w-72 h-72 bg-navy/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animation-delay-4000" />
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.03] grayscale invert" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
      </div>

      <div className="relative w-full content-container flex flex-col items-center justify-center text-center px-4">
        {/* Intelligence Status Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-premium-accent px-6 py-2.5 rounded-full flex items-center gap-3 mb-12 shadow-2xl relative z-10"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-saffron"></span>
          </span>
          <span className="text-[0.7rem] font-black text-navy/80 tracking-[0.3em] uppercase">
            Intelligence Command Center • Active
          </span>
        </motion.div>

        <div className="space-y-6 w-full text-center relative z-10">
          {/* Main Title Architecture */}
          <div className="relative inline-block">
            <motion.h1 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-clamp-hero-large font-black uppercase tracking-[-0.04em] leading-[0.8] mb-2"
            >
              <span className="block text-saffron filter drop-shadow-[0_10px_20px_rgba(249,115,22,0.3)]">EXAMS</span>
              <span className="block text-saffron/90 filter drop-shadow-[0_10px_30px_rgba(249,115,22,0.2)]">BABA.COM</span>
            </motion.h1>
            
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -right-4 top-0 w-2 h-full bg-gradient-to-b from-saffron via-white to-green rounded-full hidden lg:block"
            />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <h2 className="text-clamp-hero font-black uppercase tracking-[-0.02em] leading-[0.9] text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] select-none">
              Intelligence Hub
            </h2>
            
            <div className="relative group">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-[0.4em] text-green py-2 px-4">
                EXAMSBABA.COM
              </h3>
              <div className="absolute inset-0 bg-green/10 blur-3xl -z-10 opacity-30" />
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 text-center max-w-3xl mx-auto relative z-10"
        >
          <div className="glass-premium-accent p-8 rounded-[2.5rem] border-white/40 shadow-2xl">
            <h4 className="text-xl md:text-2xl font-bold text-navy mb-4 tracking-tight leading-snug">
              Redefining <span className="text-saffron italic">Administrative Excellence</span> through verified data and rapid intelligence.
            </h4>
            <div className="flex items-center justify-center gap-6 mt-6">
               <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-navy/10"></div>
               <p className="text-[0.75rem] font-black text-navy/40 uppercase tracking-[0.4em] whitespace-nowrap">
                 The Universal Standard
               </p>
               <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-navy/10"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Visual Accents */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </motion.section>
  );
};

const MissionPulseDoorway = () => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="px-4 py-8 sm:py-12"
  >
    <div className="bg-[#1e145e] rounded-[2rem] sm:rounded-[3.5rem] p-6 sm:p-16 lg:p-24 shadow-[0_50px_100px_rgba(0,0,0,0.3)] relative overflow-hidden group w-full content-container border border-white/5 scanner-effect">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-transparent to-black/20 pointer-events-none"></div>
      
      {/* Tactical Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      {/* Zap Icon Top Right */}
      <div className="absolute top-8 right-8 sm:top-12 sm:right-12 z-20">
          <motion.div
            animate={{ rotate: [0, 10, 0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Zap className="text-saffron w-10 h-10 sm:w-12 sm:h-12 stroke-[2.5]" fill="currentColor" />
          </motion.div>
      </div>
      
      <div className="relative z-10 space-y-8 sm:space-y-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-saffron text-navy text-[0.6rem] font-black uppercase tracking-widest rounded-full">ACTIVE MODULE</span>
            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>
          <h3 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
            MISSION <span className="text-saffron">PULSE</span>
          </h3>
          <p className="text-indigo-200/60 font-bold text-[0.7rem] sm:text-sm tracking-[0.4em] uppercase pt-1">
            Real-Time Selection Intelligence Dashboard
          </p>
        </div>
        
        <p className="text-base sm:text-lg text-indigo-100/90 font-medium leading-relaxed max-w-2xl border-l-4 border-saffron/50 pl-6 py-2">
          Experience <span className="text-white font-black underline decoration-saffron decoration-4 underline-offset-4">Rapid Discovery.</span> Our proprietary Mission Pulse engine surfaces high-stakes administrative opportunities before they hit the mainstream.
        </p>
        
        <div className="pt-2 flex flex-col gap-3">
          <Link 
              to="/mission-pulse?type=all" 
              className="w-full bg-[#f68936] text-navy rounded-2xl py-4 sm:py-5 font-black tracking-widest text-xs sm:text-sm uppercase flex items-center justify-center hover:bg-orange-500 transition-all shadow-xl shadow-orange-500/20 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              LAUNCH SELECTION PULSE <Zap className="w-4 h-4 fill-navy" />
            </span>
          </Link>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: 'JOBS', query: 'vacancy' },
              { label: 'ADMIT', query: 'admit' },
              { label: 'RESULTS', query: 'result' },
              { label: 'BOARDS', query: 'board-result' }
            ].map(item => (
              <Link 
                key={item.label}
                to={`/mission-pulse?type=${item.query}`}
                className="bg-[#483a96] hover:bg-[#5a4ba8] text-white rounded-xl sm:rounded-2xl py-3 px-2 font-bold tracking-widest text-[0.6rem] sm:text-xs uppercase transition-all flex items-center justify-center border border-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Background glow effects matching indigo aesthetic */}
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-saffron/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-[100px] -translate-x-1/2" />
    </div>
  </motion.section>
);

const IntelTicker = () => (
  <section className="bg-navy/95 backdrop-blur-sm py-4 -mx-4 sm:-mx-8 overflow-hidden relative border-y border-white/5">
     <div className="flex gap-16 animate-marquee whitespace-nowrap items-center">
        {[
          "Selection Alert: UPSC Civil Services 2026 Notification Out",
          "Tactical Alert: SSC CGL Tier 1 Hall Tickets Declared",
          "Mission Update: IBPS Clerk Mains Result Published",
          "Authority Sync: MPPSC State Service Exam Dates Adjusted"
        ].concat([
          "Selection Alert: UPSC Civil Services 2026 Notification Out",
          "Tactical Alert: SSC CGL Tier 1 Hall Tickets Declared"
        ]).map((msg, i) => (
          <span key={i} className="text-[0.7rem] font-black uppercase tracking-[0.25em] text-white flex items-center gap-3">
            <span className="w-2 h-2 bg-saffron rounded-full animate-pulse"></span>
            {msg}
          </span>
        ))}
     </div>
     <style>{`
       @keyframes marquee {
         0% { transform: translateX(0); }
         100% { transform: translateX(-50%); }
       }
       .animate-marquee {
         animation: marquee 40s linear infinite;
       }
     `}</style>
  </section>
);

const SectionHeader = ({ title, subtitle, icon: Icon, colorClass, shadowClass, extraNodes, align = 'center', titleGradient = 'from-navy to-slate-800' }: any) => {
  const isLeft = align === 'left';
  
  return (
    <div className={`flex flex-col ${isLeft ? 'items-start lg:pl-12' : 'items-center'} gap-6 mb-12 relative group/section`}>
      {/* BACKGROUND SCANLINE/BAR */}
      {isLeft && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-slate-200 via-transparent to-transparent -z-10 opacity-50" />
      )}
      
      {/* VERTICAL ACCENT - HARDENED */}
      {isLeft && (
        <div className="absolute left-0 top-0 bottom-0 w-2 lg:w-3 rounded-full bg-slate-100 overflow-hidden shadow-sm">
           <div className="w-full h-full flex flex-col">
              <div className="flex-1 bg-saffron" />
              <div className="flex-1 bg-white" />
              <div className="flex-1 bg-green" />
           </div>
           {/* Scanning Laser */}
           <motion.div 
             animate={{ top: ['-20%', '120%'] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             className="absolute left-0 w-full h-1/4 bg-white/60 blur-md z-10"
           />
        </div>
      )}

      <div className={`flex ${isLeft ? 'flex-row items-center' : 'flex-col items-center'} gap-6 relative z-10 w-full`}>
        {/* Icon Box */}
        <div className={`w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-3xl flex items-center justify-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-slate-100 transform group-hover/section:rotate-3 transition-all duration-700 ${shadowClass} group-hover/section:scale-105 group-hover/section:border-slate-200 relative overflow-hidden`}>
          <Icon className={`w-8 h-8 lg:w-10 lg:h-10 ${colorClass} group-hover/section:animate-pulse relative z-10`} strokeWidth={2.5} />
          {/* Internal Glow */}
          <div className={`absolute inset-0 opacity-0 group-hover/section:opacity-20 blur-xl transition-opacity duration-700 ${colorClass.replace('text', 'bg')} -z-0`} />
          <div className="absolute -bottom-2 -right-2 w-1/2 h-1/2 bg-slate-50 rounded-full blur-2xl opacity-50" />
        </div>
        
        <div className={`${isLeft ? 'text-left' : 'text-center'} space-y-2 flex-1`}>
          <div className={`flex items-center ${isLeft ? 'justify-start' : 'justify-center'} gap-4`}>
            <h2 className={`text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none drop-shadow-sm bg-clip-text text-transparent bg-gradient-to-r ${titleGradient}`}>
              {title}
            </h2>
            <div className={`w-3 h-3 ${colorClass.replace('text', 'bg')} rounded-full animate-ping shadow-[0_0_12px_currentColor] hidden lg:block`} />
          </div>
          
          <div className={`flex items-center ${isLeft ? 'justify-start' : 'justify-center'} gap-3`}>
             {/* Tagline */}
             <div className="px-4 py-1.5 bg-navy/5 rounded-xl border border-navy/10 flex items-center gap-3 backdrop-blur-sm">
                <Zap size={10} className={`${colorClass}`} fill="currentColor" />
                <span className="text-[0.7rem] lg:text-[0.8rem] font-black tracking-[0.4em] text-navy/70 uppercase">
                  {subtitle}
                </span>
             </div>
             {isLeft && <div className="h-[2px] flex-1 bg-gradient-to-r from-slate-200 to-transparent hidden sm:block" />}
          </div>
        </div>
      </div>
      
      {/* TACTICAL DATA NODES */}
      <div className={`flex flex-wrap gap-3 ${isLeft ? 'justify-start lg:pl-0' : 'justify-center'} w-full relative z-10 mt-2`}>
         {extraNodes?.map((node: any, idx: number) => (
           <motion.div 
             key={idx} 
             initial={{ opacity: 0, x: isLeft ? -10 : 0 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ delay: idx * 0.1 }}
             className="px-4 py-2 bg-white/80 backdrop-blur-md border border-slate-100 rounded-xl flex items-center gap-2 group cursor-help transition-all hover:shadow-xl hover:border-slate-200 hover:-translate-y-1 shadow-sm"
           >
              <div className={`w-1.5 h-1.5 rounded-full ${colorClass.replace('text', 'bg')} opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all shadow-[0_0_8px_currentColor]`} />
              <span className="text-[0.6rem] lg:text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-navy transition-colors">{node}</span>
           </motion.div>
         ))}
      </div>
    </div>
  );
};

const SelectionStrategyIntelligence = ({ jobs }: { jobs: Job[] }) => {
  const navigate = useNavigate();
  const articles = useMemo(() => {
    const prodArticles = jobs.filter(j => j.seoBlog);
    const demoArticles = DEMO_JOBS.filter(j => j.seoBlog && !prodArticles.find(pj => pj.id === j.id));
    return [...prodArticles, ...demoArticles].slice(0, 3);
  }, [jobs]);

  if (articles.length === 0) return null;

  return (
    <section id="latest-jobs" className="space-y-4 sm:space-y-8 pt-2 sm:pt-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <SectionHeader 
        title="Selection Strategy" 
        subtitle="Rank Mastery & Analysis" 
        icon={Sparkles} 
        colorClass="text-indigo-600"
        shadowClass="shadow-indigo-600/20"
        align="left"
        titleGradient="from-indigo-600 to-violet-800"
        extraNodes={['Rank Analytics', 'EEAT Audited', 'Expert Review']}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
        {articles.map((job, idx) => (
          <motion.div 
            key={job.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
            onClick={() => navigate(`/job/${job.slug || job.id}`)}
            className="bg-white/80 backdrop-blur-xl p-6 lg:p-8 rounded-[2.5rem] border border-white shadow-[0_32px_64px_-16px_rgba(49,34,130,0.1)] relative group hover:-translate-y-3 transition-all duration-700 flex flex-col min-h-[380px] cursor-pointer scanner-effect glow-border-tricolour"
          >
            {/* Signature Tricolour Bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 flex z-30">
              <div className="h-full flex-1 bg-saffron" />
              <div className="h-full flex-1 bg-white" />
              <div className="h-full flex-1 bg-green" />
            </div>
            <div className="absolute top-8 right-8">
               <div className="bg-indigo-600/10 text-indigo-600 text-[0.6rem] font-black px-4 py-2 rounded-full uppercase tracking-[0.2em] shadow-sm border border-indigo-100/50 backdrop-blur-md group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                 Knowledge Node
               </div>
            </div>
            <div className="space-y-8 flex-1 flex flex-col">
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-indigo-200 group-hover:rotate-6 transition-transform duration-500">
                <Globe className="w-8 h-8" />
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-black text-navy leading-[1.1] uppercase tracking-tighter group-hover:text-indigo-600 transition-colors">
                  {job.seoBlog?.seoTitle || job.title}
                </h3>
                <p className="text-[0.8rem] text-slate-500 font-medium line-clamp-4 leading-relaxed opacity-80">
                  {job.seoBlog?.metaDescription || job.metaDescription || "Advanced selection strategy audit and intelligence briefing for Indian administrative aspirants."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {(job.seoBlog?.primaryKeywords || ['Analysis', 'Strategy']).slice(0, 3).map((kw, i) => (
                  <span key={i} className="text-[0.65rem] font-black text-navy/40 uppercase tracking-widest px-4 border-l border-slate-200 rounded-xl border border-indigo-100/30">
                    {kw}
                  </span>
                ))}
                <button 
                  onClick={(e) => { e.stopPropagation(); navigate(`/job/${job.slug || job.id}`); }}
                  className="px-6 py-3 rounded-2xl bg-navy text-white flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-[0.2em] hover:bg-saffron hover:text-navy hover:scale-105 transition-all shadow-lg shadow-navy/20"
                >
                   Mission Blueprint <Zap size={14} className="fill-current" />
                </button>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[3.5rem] pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default function Home() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    education: ''
  });

  useEffect(() => {
    // SCROLL TO TOP ON MOUNT
    window.scrollTo(0, 0);

    const q = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let fetched: Job[] = [];
      snapshot.forEach(doc => { fetched.push({ id: doc.id, ...doc.data() } as Job); });
      
      const allJobs = fetched.length > 0 ? fetched : DEMO_JOBS;
      setJobs(allJobs);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setJobs(DEMO_JOBS);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const term = searchTerm.toLowerCase();
      const matchesSearch = !term || (
        job.title.toLowerCase().includes(term) || 
        job.department.toLowerCase().includes(term) ||
        (job.eligibility?.academic && job.eligibility.academic.toLowerCase().includes(term))
      );
      const matchesCategory = !filters.category || job.serviceBucket === filters.category;
      const matchesLocation = !filters.location || (job.jobTier?.stateUT && job.jobTier.stateUT === filters.location);
      const matchesEducation = !filters.education || (
        (job.eligibility?.academic && job.eligibility.academic.toLowerCase().includes(filters.education.toLowerCase())) ||
        (job.eligibility?.education?.some(e => e.degree === filters.education))
      );
      return matchesSearch && matchesCategory && matchesLocation && matchesEducation;
    });
  }, [jobs, searchTerm, filters]);

  const liveVacancies = filteredJobs.filter(j => j.type === 'Job' || !j.type);
  const liveResults = filteredJobs.filter(j => j.type === 'Result');
  const admitCards = filteredJobs.filter(j => j.type === 'AdmitCard');
  const boardResults = filteredJobs.filter(j => j.type === 'BoardResult');

  return (
    <div className="w-full mobile-overflow-fix space-y-12 sm:space-y-24 lg:space-y-32 pb-20 sm:pb-32">
      <Helmet>
        <title>EXAMSBABA.COM | Premier Selection Intelligence</title>
        <meta name="description" content="EXAMSBABA.COM provides 100% factual, structured government job notifications, admit cards, and results. Experience the most advanced administrative intelligence hub." />
        <meta name="keywords" content="government jobs, sarkari naukri, exam results, admit cards, exambaba, exams baba" />
        <link rel="canonical" href="https://examsbaba.com" />
        <meta property="og:title" content="EXAMSBABA.COM | Premier Selection Intelligence" />
        <meta property="og:description" content="100% factual, structured government job notifications, admit cards, and results." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://examsbaba.com" />
        <meta property="og:image" content="https://examsbaba.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EXAMSBABA.COM | Premier Selection Intelligence" />
        <meta name="twitter:description" content="100% factual government job updates." />
        <meta name="twitter:image" content="https://examsbaba.com/og-image.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "EXAMSBABA.COM",
            "url": "https://examsbaba.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://examsbaba.com/?search={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "EXAMSBABA.COM",
            "url": "https://examsbaba.com",
            "logo": "https://examsbaba.com/logo.png",
            "sameAs": [
              "https://facebook.com/examsbaba",
              "https://twitter.com/examsbaba",
              "https://instagram.com/examsbaba"
            ]
          })}
        </script>
      </Helmet>
      
      <HeroSection />

      <MissionPulseDoorway />

      <section className="content-container">
        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
      </section>

      <IntelTicker />

      {/* SELECTION STRATEGY ARTICLES */}
      {!loading && (
        <div className="content-container">
          <SelectionStrategyIntelligence jobs={jobs} />
        </div>
      )}

      {/* RENDER LISTS */}
      
      {loading ? (
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="content-container space-y-12 sm:space-y-24 lg:space-y-32">
          <AnimatePresence mode="popLayout">
             {/* VACANCIES */}
            <motion.section layout className="space-y-10">
              <SectionHeader 
                title="Live Vacancies" 
                subtitle="Gazette Command Center" 
                icon={Zap} 
                colorClass="text-saffron"
                shadowClass="shadow-saffron/20"
                align="left"
                titleGradient="from-saffron to-orange-700"
                extraNodes={['Syllabus Matrix', 'Historical Benchmarks', '100% Verified']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {liveVacancies.slice(0, 6).map((job) => (
                  <UnifiedPremiumCard key={job.id} job={job} type="vacancy" onAction={() => navigate(`/job/${job.slug || job.id}`)} />
                ))}
              </div>
              <Link to="/all-vacancies" className="flex items-center justify-center gap-3 p-6 rounded-3xl border-2 border-gray-100 font-black text-xs uppercase tracking-[0.2em] text-navy hover:bg-gray-50 transition-all">
                Explore All Recruitment Missions <MoveRight className="w-4 h-4" />
              </Link>
            </motion.section>

            {/* ADMIT CARDS */}
            <motion.section layout className="space-y-10 pt-4">
              <SectionHeader 
                title="Admit Card Intel" 
                subtitle="Identity Synchronization" 
                icon={Bell} 
                colorClass="text-green"
                shadowClass="shadow-green/20"
                align="left"
                titleGradient="from-green to-emerald-800"
                extraNodes={['Center Protocol', 'Identity Verification', 'Direct Sync']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {admitCards.slice(0, 6).map((job) => (
                  <UnifiedPremiumCard key={job.id} job={job} type="admit" onAction={() => navigate(`/job/${job.slug || job.id}`)} />
                ))}
              </div>
              <Link to="/all-admit-cards" className="flex items-center justify-center gap-3 p-6 rounded-3xl border-2 border-gray-100 font-black text-xs uppercase tracking-[0.2em] text-navy hover:bg-gray-50 transition-all">
                Secure All Admit Passes <MoveRight className="w-4 h-4" />
              </Link>
            </motion.section>

            {/* RESULTS */}
            <motion.section layout className="space-y-10 pt-4">
              <SectionHeader 
                title="Merit Authority" 
                subtitle="Selection Hierarchy Sync" 
                icon={Trophy} 
                colorClass="text-blue-600"
                shadowClass="shadow-blue-600/20"
                align="left"
                titleGradient="from-blue-600 to-indigo-800"
                extraNodes={['Score Analytics', 'Final Selection Radar', 'Merit Audited']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {liveResults.slice(0, 6).map((job) => (
                  <UnifiedPremiumCard key={job.id} job={job} type="result" onAction={() => navigate(`/job/${job.slug || job.id}`)} />
                ))}
              </div>
              <Link to="/all-results" className="flex items-center justify-center gap-3 p-6 rounded-3xl border-2 border-gray-100 font-black text-xs uppercase tracking-[0.2em] text-navy hover:bg-gray-50 transition-all">
                Check Selection Lists <MoveRight className="w-4 h-4" />
              </Link>
            </motion.section>

            {/* BOARDS */}
            <motion.section layout className="space-y-10 pt-4">
              <SectionHeader 
                title="Board Results" 
                subtitle="Academic Trajectory" 
                icon={Globe} 
                colorClass="text-purple-600"
                shadowClass="shadow-purple-600/20"
                align="left"
                titleGradient="from-purple-600 to-pink-700"
                extraNodes={['Mark-sheet Sync', 'University Intelligence', 'Secondary Sync']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {boardResults.slice(0, 6).map((job) => (
                  <UnifiedPremiumCard key={job.id} job={job} type="board-result" onAction={() => navigate(`/job/${job.slug || job.id}`)} />
                ))}
              </div>
              <Link to="/board-results" className="flex items-center justify-center gap-3 p-6 rounded-3xl border-2 border-gray-100 font-black text-xs uppercase tracking-[0.2em] text-navy hover:bg-gray-50 transition-all">
                Explore Academic Results <MoveRight className="w-4 h-4" />
              </Link>
            </motion.section>
          </AnimatePresence>
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && filteredJobs.length === 0 && (
        <div className="content-container">
          <div className="flex flex-col items-center justify-center py-20 px-8 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-inner">
             <AlertCircle className="w-12 h-12 text-gray-300 mb-4" />
             <p className="text-sm font-black text-gray-400 uppercase tracking-widest text-center">No intelligence found for current search parameters.</p>
             <button onClick={() => { setSearchTerm(''); setFilters({ category: '', location: '', education: '' }); }} className="mt-4 text-navy font-bold underline underline-offset-4 text-xs uppercase tracking-widest">Reset All Filters</button>
          </div>
        </div>
      )}
      {/* TESTIMONIALS */}
      {!loading && <TestimonialsSection />}
    </div>
  );
}
