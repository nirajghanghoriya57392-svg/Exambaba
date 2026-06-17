import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { collection, doc, getDoc, query, where, getDocs, updateDoc, arrayRemove, arrayUnion, addDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { Job } from '../types';
import { useTranslation } from 'react-i18next';
import Markdown from 'react-markdown';
import { format } from 'date-fns';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Share2, Heart, CheckCircle2, ClipboardCheck, Trophy, XCircle, Loader2, Send, MessageCircle, Facebook, Link as LinkIcon, Bookmark, Sparkles, Quote, ShieldCheck, Activity, Target, Clock, BookOpen, Briefcase, IndianRupee } from 'lucide-react';
import { JobDetailTemplate } from '../components/JobDetailTemplate';
import AdmitCardDetailTemplate from '../components/AdmitCardDetailTemplate';
import ResultDetailTemplate from '../components/ResultDetailTemplate';
import BoardResultDetailTemplate from '../components/BoardResultDetailTemplate';

import { DEMO_JOBS } from '../demoData';
import BabaIntelligence from '../components/BabaIntelligence';
import { safeRender } from '../lib/utils';
import { markdownComponents } from '../components/MarkdownStyles';


type ApplicationStatus = 'Applied' | 'Shortlisted' | 'Selected' | 'Rejected';

interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: ApplicationStatus;
  appliedAt: number;
}

export default function JobDetail() {
  const { jobId } = useParams<{ jobId: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [relevantJobs, setRelevantJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [application, setApplication] = useState<Application | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/', { replace: true });
  };

  useEffect(() => {
    if (!jobId) return;
    const fetchJob = async () => {
      try {
        let fetchedJob: Job | null = null;
        
        // Strategy: First check local demo data
        fetchedJob = DEMO_JOBS.find(j => j.id === jobId || j.slug === jobId) || null;

        if (!fetchedJob) {
          const docRef = doc(db, 'jobs', jobId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            fetchedJob = { id: docSnap.id, ...docSnap.data() } as Job;
          } else {
            // If not found by ID, try finding by SEO Slug
            const q = query(collection(db, 'jobs'), where('slug', '==', jobId));
            const slugSnapshot = await getDocs(q);
            if (!slugSnapshot.empty) {
              const docData = slugSnapshot.docs[0];
              fetchedJob = { id: docData.id, ...docData.data() } as Job;
            }
          }
        }
        
        if (fetchedJob) {
          setJob(fetchedJob);

          // Fetch Relevant Jobs
          const relQ = query(
            collection(db, 'jobs'), 
            where('serviceBucket', '==', fetchedJob.serviceBucket || 'Other'),
            where('type', '==', fetchedJob.type)
          );
          const relSnap = await getDocs(relQ);
          const rels = relSnap.docs
            .map(d => ({ id: d.id, ...d.data() } as Job))
            .filter(j => j.id !== fetchedJob?.id)
            .slice(0, 3);
          
          if (rels.length < 3) {
            // Fallback to demo data
            const demoRels = DEMO_JOBS
              .filter(j => j.type === fetchedJob?.type && j.id !== fetchedJob?.id)
              .slice(0, 3 - rels.length);
            setRelevantJobs([...rels, ...demoRels]);
          } else {
            setRelevantJobs(rels);
          }

          // Check saved status & application status
          if (user) {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
               const saved = userDoc.data().savedJobs || [];
               setIsSaved(saved.includes(fetchedJob.id));
            }

            // Fetch application
            const q = query(collection(db, 'applications'), where('userId', '==', user.uid), where('jobId', '==', fetchedJob.id));
            const appSnap = await getDocs(q);
            if (!appSnap.empty) {
              setApplication({ id: appSnap.docs[0].id, ...appSnap.docs[0].data() } as Application);
            }
          }
        }
      } catch (err) {
        console.error("Error fetching job", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [jobId, user]);

  if (loading) return <div className="text-center py-20 text-gray-500 font-bold uppercase tracking-widest text-sm">Loading details...</div>;
  if (!job) return <div className="text-center py-20 text-red-500 font-bold uppercase">Job not found.</div>;

  // AI-DRIVEN SCHEMA GENERATION (OR FALLBACK)
  const getSchemas = () => {
    let rawSchema = job.schemaMarkup;
    if (typeof rawSchema === 'string') {
      try {
        rawSchema = JSON.parse(rawSchema);
      } catch (e) {
        rawSchema = null;
      }
    }

    const schemas: any[] = [];

    if (rawSchema) {
      if (rawSchema.jobPosting) schemas.push(rawSchema.jobPosting);
      if (rawSchema.faqPage) schemas.push(rawSchema.faqPage);
      if (rawSchema.breadcrumbList) schemas.push(rawSchema.breadcrumbList);
      
      // If it's just a single schema object (legacy)
      if (schemas.length === 0 && rawSchema["@type"]) {
        schemas.push(rawSchema);
      }
    }

    const safeIsoDate = (dateVal: any, fallback: string) => {
      if (!dateVal) return fallback;
      if (typeof dateVal === 'number') return new Date(dateVal).toISOString();
      const parsed = Date.parse(dateVal);
      if (isNaN(parsed)) return fallback;
      return new Date(parsed).toISOString();
    };

    // Fallback if nothing exists
    if (schemas.length === 0) {
      const desc = job.quickSummary || job.metaDescription || (job.content ? job.content.substring(0, 300) : "");
      const img = job.imageUrl || "https://examsbaba.com/images/default-mission-hero.webp";
      const pageUrl = `https://examsbaba.com/job/${job.slug || job.id}`;
      
      if (job.type === 'AdmitCard') {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "Event",
          "name": job.title,
          "description": desc,
          "startDate": safeIsoDate(job.admitCardModule?.examDate || job.moduleDates?.examDate, new Date(job.createdAt || Date.now()).toISOString()),
          "location": {
            "@type": "Place",
            "name": job.jobTier?.stateUT || "India",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "IN",
              "addressRegion": job.jobTier?.stateUT || "India"
            }
          },
          "organizer": {
            "@type": "Organization",
            "name": job.organization || job.department || "EXAMSBABA.COM",
            "url": "https://examsbaba.com"
          },
          "image": img
        });
      } else if (job.type === 'Result' || job.type === 'BoardResult') {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": job.title,
          "description": desc,
          "image": img,
          "datePublished": safeIsoDate(job.createdAt, new Date().toISOString()),
          "dateModified": safeIsoDate(job.updatedAt || job.createdAt, new Date().toISOString()),
          "author": {
            "@type": "Organization",
            "name": "EXAMSBABA.COM",
            "url": "https://examsbaba.com"
          },
          "publisher": {
            "@type": "Organization",
            "name": "EXAMSBABA.COM",
            "logo": {
              "@type": "ImageObject",
              "url": "https://examsbaba.com/logo.png"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": pageUrl
          }
        });
      } else {
        // Default JobPosting
        schemas.push({
          "@context": "https://schema.org/",
          "@type": "JobPosting",
          "title": job.title,
          "description": desc,
          "datePosted": safeIsoDate(job.createdAt, new Date().toISOString()),
          "validThrough": safeIsoDate(job.deadline, new Date().toISOString()),
          "employmentType": "FULL_TIME",
          "directApply": true,
          "hiringOrganization": {
            "@type": "Organization",
            "name": job.department || "EXAMSBABA.COM",
            "logo": "https://examsbaba.com/logo.png",
            "sameAs": "https://examsbaba.com"
          },
          "jobLocation": {
            "@type": "Place",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "IN",
              "addressRegion": job.jobTier?.stateUT || "India",
              "addressLocality": job.jobTier?.district || "Multiple",
              "streetAddress": "Official Government Notification"
            }
          },
          "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": "INR",
            "value": {
              "@type": "QuantitativeValue",
              "value": job.financials?.baseSalaryNumeric || 0,
              "unitText": "MONTH"
            }
          },
          "occupationalCategory": job.serviceBucket || "Government Service",
          "image": img,
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": pageUrl
          }
        });
      }

      // Add FAQPage if FAQs exist
      if (job.faqs && job.faqs.length > 0) {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": job.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        });
      }
    }

    return schemas;
  };

  const schemas = getSchemas();

  const seoTitle = `${job.title} | ${job.department} | EXAMSBABA.COM`;
  const seoDesc = job.metaDescription || job.quickSummary || `Apply for ${job.title} at ${job.department}. Latest government job opening on EXAMSBABA.COM.`;
  const canonicalUrl = `https://examsbaba.com/job/${job.slug || job.id}`;

  const handleShare = async (platform?: 'whatsapp' | 'telegram' | 'facebook' | 'native') => {
    const shareUrl = `${window.location.origin}/job/${job?.slug || job?.id}`;
    const shareText = `Check out this mission: ${job?.title} at ${job?.department} on EXAMSBABA.COM`;

    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
    } else if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
    } else {
      try {
        if (navigator.share) {
          await navigator.share({
            title: job?.title,
            text: shareText,
            url: shareUrl
          });
        } else {
          await navigator.clipboard.writeText(shareUrl);
          alert('Mission Intelligence Link copied to clipboard!');
        }
      } catch (err) {
        console.log('Error sharing', err);
      }
    }
  };

  const toggleSave = async () => {
    if (!user || !job) {
      alert("Please authenticate in the Profile menu to pin jobs.");
      return;
    }
    
    try {
      const { toggleSaveJob } = await import('../lib/firebase');
      await toggleSaveJob(user.uid, job.id, isSaved);
      setIsSaved(!isSaved);
    } catch (err) {
      console.error("Error toggling save status", err);
    }
  };

  const handleApply = async () => {
    if (!user || !job) return;
    setIsApplying(true);
    try {
      const appData = {
        userId: user.uid,
        jobId: job.id,
        status: 'Applied' as ApplicationStatus,
        appliedAt: Date.now()
      };
      const docRef = await addDoc(collection(db, 'applications'), appData);
      setApplication({ id: docRef.id, ...appData });
    } catch (err) {
      console.error("Error applying", err);
      alert("Failed to record application. Please try again.");
    } finally {
      setIsApplying(false);
    }
  };

  const updateAppStatus = async (newStatus: ApplicationStatus) => {
    if (!user || !application) return;
    try {
      const appRef = doc(db, 'applications', application.id);
      await updateDoc(appRef, { status: newStatus });
      setApplication({ ...application, status: newStatus });
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  // Check if job is new structured or old legacy
  const isNewTemplate = !!job.vacancyMatrix;

  return (
    <div className="max-w-7xl mx-auto pb-12 pt-6 px-4 sm:px-6 lg:px-8">
       <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={job.imageUrl || "https://examsbaba.com/og-image.png"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDesc} />
        <meta name="twitter:image" content={job.imageUrl || "https://examsbaba.com/og-image.png"} />
        <script type="application/ld+json">
          {JSON.stringify(schemas)}
        </script>
        {(job.seoKeywords || job.lsiKeywords) && (
          <meta name="keywords" content={[...(job.seoKeywords || []), ...(job.lsiKeywords || [])].join(', ')} />
        )}
      </Helmet>

      {/* Header Actions */}
      <div className="mb-10 flex items-center justify-between">
        <button onClick={handleBack} className="inline-flex items-center text-[0.7rem] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-navy transition-all bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm group hover:border-saffron/50">
          <ArrowLeft className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform text-saffron" /> 
          Back to Selection Base
        </button>
        <div className="flex gap-4">
           <button onClick={toggleSave} className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[0.7rem] font-black uppercase tracking-[0.2em] transition-all shadow-sm ${isSaved ? 'bg-red-50 text-red-500 border border-red-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-green/50'}`}>
             <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} /> {isSaved ? 'Pinned' : 'Pin Mission'}
           </button>
           <button onClick={() => handleShare()} className="p-3 bg-white border border-slate-200 hover:border-navy/50 rounded-2xl transition-all text-slate-600 shadow-sm hover:shadow-md">
             <Share2 className="w-4 h-4" />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* MAIN COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          {/* GEO DIRECT ANSWER BOX */}
          {job.quickSummary && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0c0828] rounded-[3.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border-2 border-white/5 scanner-effect"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-transparent to-black/40 pointer-events-none"></div>
              <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                <Sparkles className="w-48 h-48 text-saffron" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-saffron text-navy rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                    <Quote className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-[0.75rem] font-black uppercase tracking-[0.4em] text-saffron leading-none">Intelligence Briefing</h2>
                    <p className="text-[0.6rem] font-bold text-white/40 uppercase tracking-[0.2em]">Verified Mission Objective</p>
                  </div>
                </div>
                <p className="text-2xl md:text-3xl font-black leading-tight mb-10 text-white selection:bg-saffron selection:text-navy tracking-tight">
                  {job.quickSummary}
                </p>
                <div className="flex flex-wrap gap-6 pt-10 border-t border-white/10 items-center justify-between">
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-3 bg-white/5 px-5 py-2.5 rounded-2xl border border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-green" />
                      <span className="text-navy/40 font-bold uppercase tracking-[0.2em]">
                        Hiring Authority
                        SOURCE: {job.sourceCitation?.author || 'EXAMSBABA.COM INTELLIGENCE'}
                      </span>
                    </div>
                  </div>

                  {job.auditStatus?.trustScore && (
                    <div className="flex items-center gap-5 bg-white/5 px-6 py-3 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                      <div className="text-right">
                        <div className="text-[0.55rem] font-black uppercase tracking-[0.3em] text-white/30 mb-0.5">Trust Score</div>
                        <div className="text-xl font-black text-saffron leading-none">{job.auditStatus.trustScore}%</div>
                      </div>
                      <div className="w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center relative">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="16" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-white/5" />
                          <circle cx="18" cy="18" r="16" fill="transparent" stroke="currentColor" strokeWidth="4" strokeDasharray="100" strokeDashoffset={100 - (job.auditStatus.trustScore || 0)} strokeLinecap="round" className="text-saffron transition-all duration-1000 shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Application Tracker Banner */}
          {job && (
            !user ? (
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative group border border-white/5">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ClipboardCheck className="w-40 h-40" />
                </div>
                <div className="relative z-10 text-center md:text-left flex-1">
                  <h4 className="text-2xl font-black uppercase tracking-tight mb-2">Track Your Mission</h4>
                  <p className="text-slate-300 text-xs font-bold uppercase tracking-widest leading-relaxed opacity-70">Sign in to log your application, track status, and receive real-time updates.</p>
                </div>
                <button 
                  onClick={() => navigate('/profile')}
                  className="bg-saffron text-navy px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-white hover:scale-105 transition-all relative z-10 shrink-0"
                >
                  Sign In to Track
                </button>
              </div>
            ) : (
              <div className="">
                {!application ? (
                  <div className="bg-gradient-to-br from-indigo-900 to-navy rounded-[2.5rem] p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative group border border-white/5">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <ClipboardCheck className="w-40 h-40" />
                    </div>
                    <div className="relative z-10 text-center md:text-left flex-1">
                      <h4 className="text-2xl font-black uppercase tracking-tight mb-2">Initialize Mission Tracker</h4>
                      <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest leading-relaxed opacity-70">Log your deployment to receive real-time updates and strategic analytics for your career trajectory.</p>
                    </div>
                    <button 
                      onClick={handleApply}
                      disabled={isApplying}
                      className="bg-saffron text-navy px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-white hover:scale-105 transition-all relative z-10 shrink-0 disabled:opacity-50"
                    >
                      {isApplying ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log Application'}
                    </button>
                  </div>
                ) : (
                  <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 shadow-sm overflow-hidden relative">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="flex items-center gap-6">
                        <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-colors shadow-inner ${
                          application.status === 'Selected' ? 'bg-emerald-50 text-emerald-600' : 
                          application.status === 'Rejected' ? 'bg-red-50 text-red-500' :
                          application.status === 'Shortlisted' ? 'bg-blue-50 text-blue-500' :
                          'bg-slate-50 text-slate-400'
                        }`}>
                          {application.status === 'Applied' && <ClipboardCheck className="w-8 h-8" />}
                          {application.status === 'Shortlisted' && <CheckCircle2 className="w-8 h-8" />}
                          {application.status === 'Selected' && <Trophy className="w-8 h-8" />}
                          {application.status === 'Rejected' && <XCircle className="w-8 h-8" />}
                        </div>
                        <div>
                          <div className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-slate-400 mb-1.5">Mission Status</div>
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-black text-navy uppercase tracking-tight">{application.status}</span>
                            <span className="text-[0.6rem] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 uppercase tracking-widest">v{format(new Date(application.appliedAt), 'dd.MM.yy')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap justify-center gap-2">
                        {(['Applied', 'Shortlisted', 'Selected', 'Rejected'] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => updateAppStatus(s)}
                            disabled={application.status === s}
                            className={`px-5 py-2.5 rounded-xl text-[0.65rem] font-black uppercase tracking-widest transition-all ${
                              application.status === s 
                                ? 'bg-navy text-white shadow-lg scale-105' 
                                : 'bg-white text-slate-400 border border-slate-200 hover:border-saffron/30 hover:text-navy'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}

          {/* TEMPLATE RENDERER */}
          <div className="-mx-4 sm:mx-0">
            {job.type === 'BoardResult' ? (
              <BoardResultDetailTemplate job={job} />
            ) : job.type === 'AdmitCard' ? (
              <AdmitCardDetailTemplate job={job} />
            ) : job.type === 'Result' ? (
              <ResultDetailTemplate job={job} />
            ) : isNewTemplate ? (
              <JobDetailTemplate job={job} />
            ) : (
              <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
                 <p className="font-black text-navy text-2xl mb-8 uppercase tracking-tight">Tactical Intelligence Overview</p>
                 <div className="prose prose-slate max-w-none font-medium leading-relaxed">
                   <Markdown components={markdownComponents}>{job.content}</Markdown>
                 </div>
              </div>
            )}
          </div>

          {/* SEO Metadata & Indexing Simulation */}
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mt-8 space-y-6">
            <h3 className="font-black text-navy text-xl uppercase tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-saffron" />
              SEO & Indexing Intelligence
            </h3>
            
            {job.seoTitle && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-[0.65rem] font-black uppercase tracking-widest text-slate-400 block mb-1">SEO Title</span>
                <span className="text-navy font-bold">{job.seoTitle}</span>
              </div>
            )}

            {job.editorialContent && (
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <span className="text-[0.65rem] font-black uppercase tracking-widest text-slate-400 block mb-2">Editorial Summary</span>
                <div className="prose prose-slate max-w-none text-slate-600 text-sm font-bold leading-relaxed">
                  <Markdown components={markdownComponents}>{job.editorialContent}</Markdown>
                </div>
              </div>
            )}

            {(job.seoKeywords?.length || job.lsiKeywords?.length) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {job.seoKeywords && job.seoKeywords.length > 0 && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[0.65rem] font-black uppercase tracking-widest text-slate-400 block mb-2">Semantic Target Keywords</span>
                    <div className="flex flex-wrap gap-2">
                      {job.seoKeywords.map((kw, idx) => (
                        <span key={idx} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-[0.65rem] font-bold uppercase tracking-wide">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {job.lsiKeywords && job.lsiKeywords.length > 0 && (
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[0.65rem] font-black uppercase tracking-widest text-slate-400 block mb-2">LSI (Latent Semantic Indexing) Keywords</span>
                    <div className="flex flex-wrap gap-2">
                      {job.lsiKeywords.map((kw, idx) => (
                        <span key={idx} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-[0.65rem] font-bold uppercase tracking-wide">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Render explicit JSON schema string */}
            <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-xs overflow-x-auto relative">
              <span className="text-[0.6rem] font-black uppercase tracking-widest text-slate-500 absolute top-4 right-4 bg-slate-800 px-2 py-1 rounded">
                Schema.org JSON-LD
              </span>
              <pre className="mt-4 whitespace-pre-wrap">
                {JSON.stringify(schemas, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* SIDEBAR COLUMN */}
        <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
          {/* STRATEGIC INTELLIGENCE MODULE */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden group"
          >
            {/* Module Header */}
            <div className="bg-navy p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="w-24 h-24 text-saffron" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-5 h-5 text-saffron" />
                  <span className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-saffron">Elite Intelligence</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">Strategic Module</h3>
              </div>
            </div>

            <div className="p-8 space-y-8">
              {/* EXPERT ASSESSMENT */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-navy">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h4 className="text-[0.65rem] font-black uppercase tracking-widest">Tactical Assessment</h4>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative">
                  <Quote className="absolute -top-2 -left-2 w-6 h-6 text-indigo-100" />
                  <p className="text-slate-600 text-sm font-bold leading-relaxed italic relative z-10">
                    {safeRender(job.expertOpinion) || `The ${safeRender(job.department)} mission for ${safeRender(job.title)} represents a high-stability career path. Focus heavily on primary assessment as it carries the highest weightage.`}
                  </p>
                </div>
              </div>

              {/* STRATEGIC CONCLUSION */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-navy">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h4 className="text-[0.65rem] font-black uppercase tracking-widest">Strategic Conclusion</h4>
                </div>
                <p className="text-slate-600 text-sm font-bold leading-relaxed px-2">
                  {safeRender(job.strategicConclusion) || `Securing this ${safeRender(job.jobTier?.scope || 'National')} level organization requires a disciplined approach. Competition density is high—early registration is recommended.`}
                </p>
              </div>

              {/* AUTHOR / VERIFICATION BOX */}
              <div className="pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4 bg-navy/[0.02] p-5 rounded-2xl border border-slate-100 group/author hover:bg-white hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-navy text-saffron flex items-center justify-center shrink-0 shadow-lg group-hover/author:rotate-12 transition-transform">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest mb-0.5">Intelligence Lead</p>
                    <p className="text-sm font-black text-navy uppercase tracking-tight">{job.sourceCitation?.author || 'Mission Control Wing'}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[0.55rem] font-bold text-emerald-600 uppercase tracking-widest">Certified Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RELEVANT OBJECTIVES SIDEBAR */}
          {relevantJobs.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-lg font-black text-navy uppercase tracking-tight">Similar Missions</h2>
                <Link to="/mission-pulse" className="text-[0.65rem] font-black text-blue-600 uppercase tracking-widest hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {relevantJobs.map((relJob) => (
                  <Link 
                    key={relJob.id} 
                    to={`/job/${relJob.slug || relJob.id}`}
                    className="group flex gap-4 bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-lg hover:border-saffron/30 transition-all items-center"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-saffron/10 transition-colors">
                      <Target className="w-5 h-5 text-slate-400 group-hover:text-navy" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-black text-navy mb-1 truncate uppercase tracking-tight group-hover:text-blue-600 transition-colors">{safeRender(relJob.title)}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.55rem] font-bold text-slate-400 uppercase tracking-widest">{safeRender(relJob.department)}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                        <span className="text-[0.55rem] font-black text-emerald-600 uppercase tracking-widest">{relJob.jobLifecycle?.status || 'Open'}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* DISTRIBUTION HUB */}
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-saffron via-white to-green-600"></div>
              <h3 className="text-sm font-black text-navy uppercase tracking-widest mb-2">Intelligence Distribution</h3>
              <p className="text-slate-500 text-[0.65rem] font-bold mb-6 uppercase tracking-widest opacity-70">Secure & Shared Network</p>
              
              <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => handleShare('whatsapp')} className="flex items-center justify-center gap-2 bg-[#25D366] text-white p-3 rounded-xl font-black text-[0.6rem] uppercase tracking-widest hover:brightness-110 transition-all shadow-md active:scale-95">
                    <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp
                  </button>
                  <button onClick={() => handleShare('telegram')} className="flex items-center justify-center gap-2 bg-[#0088CC] text-white p-3 rounded-xl font-black text-[0.6rem] uppercase tracking-widest hover:brightness-110 transition-all shadow-md active:scale-95">
                    <Send className="w-4 h-4 fill-white" /> Telegram
                  </button>
                  <button onClick={() => handleShare()} className="col-span-2 flex items-center justify-center gap-2 bg-navy text-white p-3 rounded-xl font-black text-[0.6rem] uppercase tracking-widest hover:bg-black transition-all shadow-md active:scale-95">
                    <LinkIcon className="w-4 h-4" /> Copy Direct Access Link
                  </button>
              </div>
          </div>
        </aside>
      </div>

      {/* AdSense Disclaimer */}
      <div className="mt-16 p-8 bg-slate-900 text-slate-400 text-[0.65rem] rounded-[2rem] text-center border border-white/5 leading-relaxed">
          <p className="max-w-2xl mx-auto uppercase tracking-widest opacity-60">
            <strong>Legal Disclaimer:</strong> EXAMSBABA.COM provides informational intelligence regarding government examinations. This content is for professional orientation and does not constitute official gazette documentation. Verify all technical parameters on official government portals before deployment.
          </p>
      </div>
    </div>

  );
}
