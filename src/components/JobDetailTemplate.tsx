import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";
import { Job } from '../types';
import { 
  Calendar, Clock, MapPin, Target, Zap, GraduationCap, FileText, 
  CheckCircle2, Bookmark, Users, Activity, Briefcase, Shield, 
  Award, Download, Phone, Mail, Globe, ChevronRight, ChevronDown, IndianRupee,
  FileCheck2, Link as LinkIcon, AlertCircle, Building2, CreditCard,
  Share2, Twitter, Facebook, MessageCircle, Send, HelpCircle, PenTool, ExternalLink,
  ShieldCheck, ArrowRight, Fingerprint, Lock, Info, BookOpen, Sparkles, Navigation, Trophy
} from 'lucide-react';
import { TargetIntelligenceBlock } from './intelligence/TargetIntelligenceBlock';
import { QuickActionHub } from './QuickActionHub';
import { EngagementBoxGrid } from './EngagementBoxGrid';
import { MissionFactGrid, MissionFact } from './MissionFactGrid';
import { useState } from 'react';
import { safeRender, cn } from '../lib/utils';
import BabaIntelligence from './BabaIntelligence';

import { markdownComponents } from './MarkdownStyles';



/* --- SUCCESS-PATH RESULT VIEW --- */
function ResultView({ job, onOpenHub }: { job: Job, onOpenHub: () => void }) {
  return (
    <div className="space-y-8 pb-12">
      <Helmet>
        <title>{`${job.title} Result Declared - Check Merit List & Scorecard | EXAMSBABA.COM`}</title>
        <meta name="description" content={`Access the official merit list, scorecard, and cut-off marks for ${job.title}. Get expert analysis on next steps and document preparation at EXAMSBABA.COM.`} />
      </Helmet>
      {/* Banner */}
      <div className="glass-panel-heavy rounded-[3rem] p-8 md:p-14 border-4 border-indigo-500 shadow-2xl relative overflow-hidden group bg-gradient-to-br from-indigo-900 to-navy text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        
        <div className="text-center relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-[0.65rem] font-black uppercase tracking-widest mb-6 bg-white/20 backdrop-blur-md shadow-lg border border-white/10">
            <Award className="w-3.5 h-3.5 text-saffron" /> EXAM RESULT DECLARED
          </span>
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter mb-4">{safeRender(job.title)} Final Result</h1>
          <p className="text-sm font-bold text-slate-300 uppercase tracking-widest">{safeRender(job.department)}</p>

        </div>

        {/* Quick Access Board */}
        <div className="relative z-10 mt-12 flex flex-col gap-4 max-w-4xl mx-auto">
           {job.resultModule?.meritListPdfUrl && (
             <a href={job.resultModule.meritListPdfUrl} target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-600 text-white p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors shadow-lg active:scale-95 group/link">
               <Download className="w-6 h-6 group-hover/link:-translate-y-1 transition-transform"/>
               <span className="text-xs font-black uppercase tracking-widest text-center">Merit List</span>
             </a>
           )}
           {job.resultModule?.scorecardLink && (
             <a href={job.resultModule.scorecardLink} target="_blank" rel="noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors shadow-lg active:scale-95 group/link">
               <ExternalLink className="w-6 h-6 group-hover/link:-translate-y-1 transition-transform"/>
               <span className="text-xs font-black uppercase tracking-widest text-center">Scorecard</span>
             </a>
           )}
           {job.resultModule?.rejectedListUrl && (
             <a href={job.resultModule.rejectedListUrl} target="_blank" rel="noreferrer" className="bg-slate-700 hover:bg-slate-600 text-white p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors shadow-lg active:scale-95 group/link">
               <FileText className="w-6 h-6 group-hover/link:-translate-y-1 transition-transform"/>
               <span className="text-xs font-black uppercase tracking-widest text-center">Rejected List</span>
             </a>
           )}
           <button 
             onClick={() => onOpenHub()}
             className="bg-saffron hover:bg-amber-500 text-navy p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors shadow-lg active:scale-95 group/link"
           >
             <LinkIcon className="w-6 h-6 group-hover/link:-translate-y-1 transition-transform"/>
             <span className="text-xs font-black uppercase tracking-widest text-center">Action Hub</span>
           </button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div className="space-y-8">
           {/* Retention Anchor: The Cut-Off Table */}
           {job.resultModule?.cutOffTable && (
             <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
               <div className="pt-8 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-16">
                  {[
                    { label: 'Deadline Phase', value: job.moduleDates?.applicationEnd ? new Date(job.moduleDates.applicationEnd).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : 'TBA', icon: <Calendar className="w-4 h-4" />, color: 'text-saffron', bg: 'bg-saffron/5' },
                    { label: 'Eligibility Vault', value: job.eligibility?.academic || 'Verified', icon: <ShieldCheck className="w-4 h-4" />, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Job Authority', value: job.jobTier?.type || 'National', icon: <Target className="w-4 h-4" />, color: 'text-navy', bg: 'bg-navy/5' },
                    { label: 'Vacancy Matrix', value: String(job.vacancyMatrix?.totalPosts || 'View Details'), icon: <Users className="w-4 h-4" />, color: 'text-green', bg: 'bg-green/5' },
                    { label: 'Exam Protocol', value: job.selectionProcess?.mode || 'Standard', icon: <Zap className="w-4 h-4" />, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Remuneration', value: job.financials?.payScale || 'As per Norms', icon: <IndianRupee className="w-4 h-4" />, color: 'text-amber-600', bg: 'bg-amber-50' }
                  ].map((stat, i) => (
                    <div key={i} className="group p-4 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500">
                      <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        {stat.icon}
                      </div>
                      <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-[0.75rem] font-bold text-navy truncate">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-700 shrink-0 shadow-lg shadow-indigo-600/5 group-hover:rotate-6 transition-transform">
                    <Activity className="w-6 h-6"/>
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-navy uppercase tracking-tight">Official Cut-Off Marks</h2>
                    <div className="h-1 w-12 bg-indigo-600 rounded-full mt-1"></div>
                  </div>
               </div>
               </div>
               <div className="prose prose-sm md:prose-base prose-slate max-w-none prose-tables:w-full prose-th:bg-indigo-900 prose-th:text-white prose-th:p-5 prose-td:p-5 border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm">
                  <Markdown components={markdownComponents}>{job.resultModule.cutOffTable}</Markdown>
               </div>
             </div>
           )}

           {/* Where do I stand? Logistics */}
           {job.resultModule?.nextSteps && (
             <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-inner">
                <h3 className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 text-center">Post-Result Logistics</h3>
                <div className="flex flex-col gap-4">
                   <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 pb-12 relative">
                      <div className="w-8 h-8 rounded-full bg-saffron/20 text-saffron flex items-center justify-center mb-4"><Calendar className="w-4 h-4"/></div>
                      <p className="text-[0.65rem] font-black text-slate-400 uppercase tracking-widest mb-1">What's Next?</p>
                      <p className="text-sm font-bold text-navy">{job.resultModule.nextSteps.stagePassed || 'Next Stage Setup'}</p>
                      <p className="absolute bottom-4 left-5 text-[10px] font-black text-saffron uppercase tracking-widest">{job.resultModule.nextSteps.nextStepDate}</p>
                   </div>
                   <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                      <div>
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mb-4"><CheckCircle2 className="w-4 h-4"/></div>
                        <p className="text-[0.65rem] font-black text-slate-400 uppercase tracking-widest mb-1">Prepare Documents</p>
                        <p className="text-xs font-bold text-navy leading-relaxed">{job.resultModule.nextSteps.documentsToPrepare}</p>
                      </div>
                      <p className="text-[10px] font-bold text-slate-500 mt-4 border-t border-slate-100 pt-3">Action: {job.resultModule.nextSteps.actionRequired}</p>
                   </div>
                </div>
             </div>
           )}

           {/* Content Box */}
           {job.content && (
              <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
                {job.expertCitationSnippet && (
                  <div className="mb-8 flex items-center gap-3 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <p className="text-xs font-bold text-emerald-800 leading-tight">
                      {safeRender(job.expertCitationSnippet)}
                    </p>
                  </div>
                )}
                <div className="prose prose-slate max-w-none prose-headings:font-black prose-headings:text-navy leading-relaxed font-medium text-slate-600">
                  <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.content}</Markdown>
                </div>
              </div>
           )}

           {/* Target Intelligence Dashboard */}
           {job.intelligenceVault && (
             <TargetIntelligenceBlock 
               vault={job.intelligenceVault} 
               examTitle={job.title} 
             />
           )}
        </div>

        <div className="space-y-6">
           {/* Troubleshooting Rescue */}
           <div className="bg-orange-50/50 p-6 rounded-[2rem] border border-orange-100 shadow-sm">
             <div className="flex gap-3 mb-4 items-center">
                <AlertCircle className="w-5 h-5 text-orange-500 shrink-0"/>
                <p className="text-sm font-black text-navy uppercase">Troubleshooting</p>
             </div>
             <div className="prose prose-xs prose-slate text-sm font-medium leading-relaxed">
               <Markdown components={markdownComponents}>{job.resultModule?.troubleshooting || 'If the website is down, wait for a few hours as servers might be overloaded. Clear cache and try again.'}</Markdown>
             </div>
           </div>

           {/* Universal Fallback links */}
           <div className="bg-navy p-6 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
             <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-4 relative z-10">Official Department Desk</p>
             <div className="space-y-4 relative z-10">
                {job.applyDetails?.applyUrl && (
                  <a href={job.applyDetails.applyUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xs font-bold bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-colors">
                    <Globe className="w-4 h-4 text-saffron"/> Main Portal
                  </a>
                )}
                {job.helpDesk?.phone && (
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <Phone className="w-4 h-4 text-slate-400"/> {job.helpDesk.phone}
                  </div>
                )}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}


/* --- MAIN EXPORT CONTROLLER --- */
export function JobDetailTemplate({ job }: { job: Job }) {
  const [isHubOpen, setIsHubOpen] = useState(false);

  const hub = (
    <QuickActionHub 
      isOpen={isHubOpen} 
      onClose={() => setIsHubOpen(false)} 
      examTitle={job.title}
      links={job.importantLinks || []}
      applyUrl={job.applyDetails?.applyUrl}
    />
  );

  const finalFaqs = (job.faqs || []).map(faq => ({
    question: faq.question,
    answer: faq.answer
  }));

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Helmet>
        <title>{`${job.title} Recruitment 2025 - Apply Online | EXAMSBABA.COM`}</title>
        <meta name="description" content={`Official notification for ${job.department} ${job.title} 2025. Check eligibility, vacancy matrix, selection process, and apply online at EXAMSBABA.COM.`} />
        <meta name="keywords" content={`${job.title}, ${job.department} Recruitment 2025, Sarkari Result, Latest Jobs 2025, Govt Jobs India`} />
        <link rel="canonical" href={`https://examsbaba.com/job/${job.id}`} />
      </Helmet>

      {hub}

      {/* 1. HERO & QUICK GLANCE CARD */}
      <div className="glass-panel-heavy rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 mb-8 iridescent-border-tricolour relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-[3000ms]"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-600/5 rounded-full blur-[100px] -ml-20 -mb-20"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start gap-8 mb-10">
           <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy text-white text-[0.6rem] font-black uppercase rounded-lg tracking-[0.2em] shadow-lg shadow-navy/20">
                  <Shield className="w-3 h-3 text-saffron" /> {job.jobTier?.type ? `${job.jobTier.type} Level` : 'National Scope'}
              </div>
              {job.jobTier?.stateUT && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 backdrop-blur-md border border-slate-100 text-navy text-[0.65rem] font-black uppercase rounded-xl tracking-[0.2em] shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-green-600" /> {job.jobTier.stateUT} {job.jobTier.district ? `→ ${job.jobTier.district}` : ''}
                </div>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-[1] tracking-tighter mb-6">
              {safeRender(job.title)}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-slate-500 font-bold">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100">
                <Building2 className="w-4 h-4 text-saffron" />
                <span className="text-xs uppercase tracking-wider">{safeRender(job.department)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
                <FileText className="w-4 h-4" /> Advt No: {safeRender(job.notificationNo || 'N/A')}
              </div>
            </div>
           </div>

           <div className="lg:text-right shrink-0 bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50">
              <div className="text-[0.5rem] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Registration Status</div>
              <div className={`text-lg font-black uppercase tracking-tighter flex items-center lg:justify-end gap-2 ${job.jobLifecycle?.status === 'Active' ? 'text-green-600' : 'text-navy'}`}>
                {job.jobLifecycle?.status === 'Active' && <Activity className="w-4 h-4 animate-pulse" />}
                {safeRender(job.jobLifecycle?.status || 'Open')}
              </div>
           </div>
        </div>

        {/* High Engagement Grid (Decision Cards) */}
        <div className="mb-8">
           <EngagementBoxGrid boxes={job.engagementBoxes || []} />
        </div>

        {/* MISSION HERO IMAGE */}
        {job.imageUrl && (
          <div className="relative z-10 my-8 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl bg-slate-100 group">
            <img 
              src={job.imageUrl} 
              alt={`${job.title} Notification Intelligence - EXAMSBABA.COM`}
              title={`${job.department} - ${job.title} Mission Overview`}
              className="w-full h-auto max-h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent opacity-60 pointer-events-none"></div>
          </div>
        )}

        {/* 1.1 INTELLIGENCE FACT-SHEET (POSITION ZERO GRID) */}
        <div className="relative z-10 my-10">
          <div className="flex items-center gap-3 mb-6 px-2">
            <div className="w-1.5 h-6 bg-saffron rounded-full"></div>
            <h2 className="text-xl font-black text-navy uppercase tracking-tight">Mission Intelligence <span className="text-saffron">Fact-Sheet</span></h2>
          </div>
          <MissionFactGrid facts={(job.missionIntelligence && job.missionIntelligence.length > 0) ? job.missionIntelligence.map(f => ({
            ...f,
            icon: f.label.toLowerCase().includes('date') ? Calendar : 
                  f.label.toLowerCase().includes('validity') ? Award :
                  f.label.toLowerCase().includes('pattern') ? FileText :
                  f.label.toLowerCase().includes('eligibility') ? Zap :
                  f.label.toLowerCase().includes('vacancy') ? Target :
                  f.label.toLowerCase().includes('salary') || f.label.toLowerCase().includes('remuneration') ? IndianRupee : Info
          })) : [
            { 
              label: 'Notification Date', 
              value: job.moduleDates?.notificationDate ? new Date(job.moduleDates.notificationDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase() : 'TBA', 
              subtext: job.notificationNo || 'Mission Rules Released',
              icon: Calendar,
              status: 'info'
            },
            { 
              label: 'Mission Vacancies', 
              value: (job.vacancyMatrix?.totalPosts) ? String(job.vacancyMatrix.totalPosts) : 'Deployment Pending', 
              subtext: job.vacancyMatrix?.summaryTable ? 'See Narrative Below' : 'Total Mission Seats',
              icon: Target,
              status: job.vacancyMatrix?.totalPosts ? 'success' : 'warning'
            },
            { 
              label: 'Selection Engine', 
              value: job.selectionProcess?.selectionType || 'Exam', 
              subtext: job.selectionProcess?.mode ? (job.selectionProcess.mode.length > 20 ? 'Standard Protocol' : job.selectionProcess.mode) : 'Protocol Defined',
              icon: FileText,
              status: 'warning'
            },
            { 
              label: 'Academic Barrier', 
              value: job.eligibility?.education?.[0]?.degree || 'Check Details', 
              subtext: 'Minimum Requirement',
              icon: Zap,
              status: 'danger'
            }
          ]} />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row gap-6 pt-8 border-t border-slate-100">
           <div className="shrink-0 w-full lg:w-72 flex flex-col gap-4">
              <div className="bg-white/80 backdrop-blur-xl border border-emerald-100 p-6 rounded-3xl shadow-xl shadow-emerald-600/5 group/trust relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-12 -mt-12"></div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-emerald-100 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 group-hover/trust:scale-110 transition-transform" />
                  </div>
                  <span className="text-[0.7rem] font-black text-emerald-800 uppercase tracking-widest">Verified Mission</span>
                </div>
                <p className="text-xs font-bold text-slate-600 leading-tight mb-4">Intelligence audited by EXAMSBABA Experts.</p>
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">Score</span>
                    <span className="text-sm font-black text-emerald-600">{job.auditStatus?.trustScore || 98}%</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">Audited</span>
                    <span className="text-[0.65rem] font-black text-slate-900">{new Date(job.auditStatus?.lastAuditDate || Date.now()).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                <button 
                  onClick={() => setIsHubOpen(true)}
                  className="group/btn relative inline-flex items-center justify-center px-10 py-5 bg-navy text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                >
                  <span className="relative z-10 flex items-center gap-4">
                    Initiate Application <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-500"/>
                  </span>
                </button>
                <p className="text-[0.6rem] font-black text-slate-400 text-center uppercase tracking-widest">Official Portal Encryption Active</p>
              </div>
          </div>

          <div className="relative z-10 flex-1">
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: Clock, label: 'Deadline Phase', value: safeRender(job.moduleDates?.applicationEnd || 'TBA'), color: 'text-saffron', bg: 'bg-saffron/5' },
                  { icon: Target, label: 'Mission Vacancies', value: safeRender(job.vacancyMatrix?.totalPosts || 'TBA'), color: 'text-navy', bg: 'bg-navy/5' },
                  { icon: Sparkles, label: 'Selection Engine', value: safeRender(job.selectionProcess?.selectionType || 'Exam Based'), color: 'text-purple-600', bg: 'bg-purple-600/5' },
                  { icon: BookOpen, label: 'Academic Barrier', value: safeRender(job.eligibility?.education?.[0]?.degree || 'Graduate'), color: 'text-indigo-600', bg: 'bg-indigo-600/5' },
                  { icon: Briefcase, label: 'Operational Level', value: safeRender(job.jobTier?.type || 'National'), color: 'text-green-600', bg: 'bg-green-600/5' },
                  { icon: IndianRupee, label: 'Remuneration', value: safeRender(job.salary?.short || 'As per Rules'), color: 'text-emerald-600', bg: 'bg-emerald-600/5' }
                ].map((stat, i) => (
                  <div key={i} className={`${stat.bg} p-4 rounded-2xl border border-white/50 group/stat hover:bg-white transition-all duration-300 shadow-sm flex flex-col justify-between relative overflow-hidden`}>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                        <span className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                      </div>
                      <p className={`text-sm font-black tracking-tight ${stat.color.replace('text-', 'text-navy')} leading-tight`}>{stat.value}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* 2. POSITION ZERO SUMMARY */}
      {job.expertAnalysis?.positionZeroSummary && (
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[2rem] border-2 border-indigo-100 shadow-xl relative overflow-hidden group">
            <div className="flex items-center gap-3 mb-4">
               <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[0.5rem] font-black uppercase tracking-widest flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Expert Consensus
               </div>
            </div>
            <p className="text-lg font-bold text-navy leading-relaxed">
              {job.expertAnalysis.positionZeroSummary}
            </p>
          </div>
        </div>
      )}

      {/* 3. MISSION TIMELINE (CRITICAL DATES FIRST) */}
      <div id="mission-timeline" className="glass-panel p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-700 shrink-0">
              <Clock className="w-5 h-5"/>
            </div>
            <div>
              <h2 className="text-xl font-black text-navy uppercase tracking-tight">Mission Timeline</h2>
              <div className="h-1 w-10 bg-indigo-600 rounded-full mt-1"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-1">Commencement</p>
              <p className="text-sm font-black text-navy">{safeRender(job.moduleDates?.applicationStart || 'TBA')}</p>
            </div>
            <div className="bg-saffron/10 p-5 rounded-2xl border border-saffron/20 shadow-sm">
              <p className="text-[0.6rem] font-black text-saffron uppercase tracking-widest mb-1">Final Deadline</p>
              <p className="text-sm font-black text-navy">{safeRender(job.moduleDates?.applicationEnd || 'TBA')}</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-1">Fee Payment</p>
              <p className="text-sm font-black text-navy">{safeRender(job.moduleDates?.feePaymentEnd || 'TBA')}</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-1">Mission Assessment</p>
              <p className="text-sm font-black text-navy">{safeRender(job.moduleDates?.examDate || 'TBA')}</p>
            </div>
          </div>
      </div>

      {/* 4. SELECTION SUPPORT OPERATIONS (TACTICAL HUB) */}
      <div className="max-w-6xl mx-auto space-y-6">
         <div className="flex items-center gap-4 px-4">
           <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shadow-xl">
              <Activity className="w-5 h-5 text-saffron" />
           </div>
           <div>
              <h2 className="text-xl font-black text-navy uppercase tracking-tight">Selection Support Operations</h2>
           </div>
         </div>
         
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
               <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7" />
               </div>
               <h3 className="text-lg font-black text-navy uppercase tracking-tight mb-3">Admit Card Intel</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">Track real-time updates on exam venue allotment and digital hall ticket issuance.</p>
               <div className="flex items-center gap-2 text-blue-600 font-black text-[0.6rem] uppercase tracking-widest group-hover:gap-4 transition-all">
                  Access Portal <ArrowRight className="w-4 h-4" />
               </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
               <div className="w-14 h-14 rounded-2xl bg-saffron/10 text-saffron-dark flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Trophy className="w-7 h-7" />
               </div>
               <h3 className="text-lg font-black text-navy uppercase tracking-tight mb-3">Merit Authority Sync</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">Monitor merit list release and safe score benchmarks for your specific category.</p>
               <div className="flex items-center gap-2 text-saffron-dark font-black text-[0.6rem] uppercase tracking-widest group-hover:gap-4 transition-all">
                  Check Merit <ArrowRight className="w-4 h-4" />
               </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
               <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-7 h-7" />
               </div>
               <h3 className="text-lg font-black text-navy uppercase tracking-tight mb-3">Board Exam Result</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">Unified access to secondary and senior secondary board result verification nodes.</p>
               <div className="flex items-center gap-2 text-purple-600 font-black text-[0.6rem] uppercase tracking-widest group-hover:gap-4 transition-all">
                  Sync Result <ArrowRight className="w-4 h-4" />
               </div>
            </div>
         </div>

      {/* 5. VACANCY INTELLIGENCE GRID */}
      {job.vacancyMatrix?.summaryTable && (
        <div id="vacancy-matrix" className="glass-panel p-6 sm:p-10 md:p-14 rounded-[2.5rem] sm:rounded-[3.5rem] border border-slate-100/50 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/5 rounded-full blur-3xl -mr-20 -mt-20 transition-opacity opacity-0 group-hover:opacity-100"></div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-green-600 text-white flex items-center justify-center shrink-0 shadow-xl shadow-green-600/20 group-hover:rotate-6 transition-transform">
                <Briefcase className="w-7 h-7 text-saffron"/>
              </div>
              <div>
                <h2 className="text-3xl font-black text-navy uppercase tracking-tight">Vacancy Intelligence Grid {job.vacancyMatrix.totalPosts ? `[${job.vacancyMatrix.totalPosts}]` : ''}</h2>
                <div className="h-1 w-16 bg-green-600 rounded-full mt-1"></div>
              </div>
            </div>

            {/* Smart Rendering: Table vs Narrative */}
            {job.vacancyMatrix.summaryTable.includes('|') || job.vacancyMatrix.summaryTable.includes('<table>') ? (
              <div className="border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-xl bg-white/50">
                <div className="overflow-x-auto custom-scrollbar">
                  <div className="prose prose-sm sm:prose-base prose-slate max-w-none prose-tables:w-full prose-th:bg-navy prose-th:text-white prose-th:p-4 sm:prose-th:p-6 prose-th:text-[0.6rem] sm:prose-th:text-xs prose-th:uppercase prose-th:tracking-widest prose-td:p-4 sm:prose-td:p-6 prose-td:font-bold prose-td:text-navy markdown-content min-w-[600px] sm:min-w-0">
                    <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.vacancyMatrix.summaryTable}</Markdown>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative p-10 md:p-16 rounded-[3.5rem] bg-gradient-to-br from-emerald-50/40 via-white to-emerald-50/20 border border-emerald-100/50 shadow-[0_20px_50px_rgba(16,185,129,0.05)] overflow-hidden group/narrative">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] transition-transform duration-[10000ms] group-hover/narrative:scale-150"></div>
                
                <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
                  <div className="w-16 h-16 rounded-[2rem] bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xl shadow-emerald-600/30">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  
                  <div className="flex-1 space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/50 border border-emerald-200/50">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                       <span className="text-[0.65rem] font-black text-emerald-700 uppercase tracking-widest">Narrative Intelligence Active</span>
                    </div>
                    
                    <div className="text-xl md:text-2xl font-bold text-navy leading-[1.6] markdown-content selection:bg-emerald-100">
                      <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.vacancyMatrix.summaryTable}</Markdown>
                    </div>

                    <div className="pt-6 border-t border-emerald-100/50 flex flex-wrap gap-6">
                       <div className="flex items-center gap-3">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest">Verified Mission Details</span>
                       </div>
                       <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-emerald-600" />
                          <span className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest">Real-time Deployment Sync</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

            )}

            {job.vacancyMatrix.zoneDetails && job.vacancyMatrix.zoneDetails.length > 0 && (
              <div className="mt-8 space-y-4">
                {job.vacancyMatrix.zoneDetails.map((zone, idx) => (
                  <details key={idx} className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <span className="font-black text-navy text-sm md:text-base uppercase tracking-wider">{zone.zoneName} <span className="ml-2 text-slate-400">[{zone.total}]</span></span>
                      <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 group-open:rotate-180 transition-transform">
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </summary>
                    <div className="mt-6 pt-6 border-t border-slate-100 prose prose-sm md:prose-base prose-slate max-w-none prose-tables:w-full prose-th:bg-saffron/10 prose-th:text-saffron prose-th:p-4 prose-td:p-4">
                      <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{zone.categoryTable}</Markdown>
                    </div>
                  </details>
                ))}
              </div>
            )}
        </div>
      )}

      {/* 6. ELIGIBILITY CRITERIA */}
      <div id="eligibility-criteria" className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-4 mb-10 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-navy text-white flex items-center justify-center shrink-0 shadow-xl shadow-navy/10 group-hover:-rotate-6 transition-transform">
              <GraduationCap className="w-6 h-6"/>
            </div>
            <div>
              <h2 className="text-2xl font-black text-navy uppercase tracking-tight">Eligibility Criteria</h2>
              <div className="h-1 w-12 bg-navy rounded-full mt-1"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className="bg-white/50 backdrop-blur-sm rounded-[2.5rem] border border-slate-100 p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group/card">
              <p className="text-[0.7rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-saffron"/> Quality Benchmark
              </p>
              <div className="text-base text-navy font-bold leading-relaxed prose prose-slate max-w-none markdown-content">
                <Markdown components={markdownComponents}>{job.eligibility?.academic || 'Refer to official notification'}</Markdown>
              </div>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-[2.5rem] border border-slate-100 p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group/card">
              <p className="text-[0.7rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                <Clock className="w-4 h-4 text-green-600"/> Age Protocol
              </p>
              <div className="text-base text-navy font-bold leading-relaxed prose prose-slate max-w-none markdown-content">
                 <Markdown components={markdownComponents} children={job.eligibility?.ageLimit ? `${job.eligibility.ageLimit.min}-${job.eligibility.ageLimit.max} Years` : 'Not Specified'} />
              </div>
              {job.eligibility?.ageRelaxation && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-2">Relaxation Clause</p>
                  <div className="p-4 bg-navy/5 rounded-2xl border border-navy/5 text-sm text-navy font-black">{job.eligibility.ageRelaxation}</div>
                </div>
              )}
            </div>

            <div className="bg-navy p-8 rounded-[2rem] text-white md:col-span-2 flex gap-6 items-start shadow-xl shadow-navy/10 relative overflow-hidden">
               <MapPin className="text-saffron w-8 h-8 shrink-0 mt-1 relative z-10"/>
               <div className="relative z-10 w-full flex flex-col gap-4">
                 <p className="text-[0.6rem] font-black text-white/50 uppercase tracking-[0.2em]">Regional Compliance Directive</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <p className="text-[0.65rem] font-black text-saffron uppercase tracking-widest">Nationality / Domicile</p>
                      <p className="text-sm font-bold">{job.eligibility?.nationality || 'Indian National'} {job.eligibility?.domicileRequired ? ` (Domicile Required: ${job.jobTier?.stateUT || 'Required'})` : ''}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[0.65rem] font-black text-saffron uppercase tracking-widest">Local Language</p>
                      <p className="text-sm font-bold uppercase">{job.eligibility?.localLanguageDetails || (job.eligibility?.localLanguageRequired ? 'Required' : 'Any / Not Specified')}</p>
                   </div>
                 </div>
               </div>
            </div>

            {/* Physical Standards */}
            {job.physicalStandards && (
              <div className="md:col-span-2">
                 <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2"><Activity className="w-3 h-3"/> Biometric Standards</p>
                 <div className="prose prose-sm prose-slate max-w-none border border-slate-100 rounded-[2rem] overflow-hidden bg-white/30 backdrop-blur-sm p-8 text-navy markdown-content">
                    {typeof job.physicalStandards === 'string' ? (
                      <Markdown components={markdownComponents}>{job.physicalStandards}</Markdown>
                    ) : (
                      <Markdown components={markdownComponents}>{job.physicalStandards.customTable || 'Refer to notification'}</Markdown>
                    )}
                 </div>
              </div>
            )}
          </div>
      </div>

      {/* 7. SELECTION ENGINE PROTOCOL */}
      {(job.selectionProcess?.mode || job.selectionProcess?.examPatternTable) && (
        <div id="selection-process" className="glass-panel p-10 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center shrink-0 shadow-xl shadow-navy/20 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-saffron"/>
              </div>
              <div>
                <h2 className="text-3xl font-black text-navy uppercase tracking-tight">Selection Engine Protocol</h2>
                <div className="h-1 w-16 bg-saffron rounded-full mt-1"></div>
              </div>
            </div>

            <div className="space-y-10">
              {job.selectionProcess?.mode && (
                <div className="bg-white/50 backdrop-blur-sm border border-slate-100 p-8 rounded-[2rem] flex items-start gap-6 shadow-sm group/mode">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-navy shrink-0 shadow-sm group-hover/mode:scale-110 transition-transform">
                    <Target className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                     <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 leading-none">Operational Methodology</p>
                     <div className="prose prose-sm prose-slate max-w-none markdown-content">
                       <Markdown components={markdownComponents}>{job.selectionProcess.mode}</Markdown>
                     </div>
                  </div>
                </div>
              )}

              {job.selectionProcess?.examPatternTable && (
                <div className="relative">
                  <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.3em] mb-5 ml-2">Mission Evaluation Pattern</p>
                  <div className="prose prose-sm prose-slate max-w-none prose-tables:w-full prose-th:bg-navy prose-th:text-white prose-th:p-5 prose-td:p-5 border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm bg-white/30 backdrop-blur-md markdown-content">
                    <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.selectionProcess.examPatternTable}</Markdown>
                  </div>
                </div>
              )}
            </div>
        </div>
      )}

      {/* 8. MISSION ACCESS FEE */}
      {job.applicationFeeTable && (
        <div id="application-fee" className="glass-panel p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-navy shrink-0 shadow-lg shadow-navy/5 group-hover:-rotate-6 transition-transform">
                <IndianRupee className="w-6 h-6"/>
              </div>
              <div>
                <h2 className="text-2xl font-black text-navy uppercase tracking-tight">Mission Access Fee</h2>
                <div className="h-1 w-12 bg-navy rounded-full mt-1"></div>
              </div>
            </div>
            <div className="prose prose-sm prose-slate max-w-none prose-tables:w-full prose-th:bg-slate-50 prose-th:text-navy prose-th:p-5 prose-td:p-5 border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm bg-white/50 markdown-content">
              <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.applicationFeeTable}</Markdown>
            </div>
        </div>
      )}

      {/* 9. MAIN CONTENT / EDITORIAL NARRATIVE */}
      <div className="max-w-5xl mx-auto py-12 border-t border-slate-100">
         <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
               <FileText className="w-6 h-6 text-saffron" />
            </div>
            <h2 className="text-2xl font-black text-navy uppercase tracking-tight">Notification Intelligence Narrative</h2>
         </div>
         <div className="prose prose-lg prose-slate max-w-none prose-headings:text-navy prose-headings:font-black prose-p:font-medium prose-a:text-blue-600 prose-img:rounded-[2rem] markdown-content">
            <Markdown components={markdownComponents}>{job.content}</Markdown>
         </div>
      </div>

      {/* 10. EXECUTION HUB (HOW TO APPLY) */}
      {job.applyDetails?.howToApplySteps && (
        <div id="execution-hub" className="glass-panel p-10 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xl shadow-emerald-600/20 group-hover:rotate-6 transition-transform">
                <Zap className="w-7 h-7 text-saffron"/>
              </div>
              <div>
                <h2 className="text-3xl font-black text-navy uppercase tracking-tight">Execution Hub: Application Walkthrough</h2>
                <div className="h-1 w-16 bg-emerald-600 rounded-full mt-1"></div>
              </div>
            </div>
            <div className="prose prose-base prose-slate max-w-none bg-emerald-50/30 p-10 rounded-[2.5rem] border border-emerald-100 markdown-content">
              <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{job.applyDetails.howToApplySteps}</Markdown>
            </div>
        </div>
      )}

      {/* 11. KNOWLEDGE HUB (FAQ) */}
      {finalFaqs.length > 0 && (
        <div id="mission-faq" className="max-w-5xl mx-auto space-y-8">
           <div className="flex items-center gap-4 mb-8">
             <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center shadow-xl">
                <HelpCircle className="w-7 h-7 text-saffron"/>
             </div>
             <div>
                <h2 className="text-3xl font-black text-navy uppercase tracking-tight">Mission Intelligence (FAQ)</h2>
                <div className="h-1 w-16 bg-saffron rounded-full mt-1"></div>
             </div>
           </div>
           <div className="space-y-4">
             {finalFaqs.map((faq, index) => (
                <details key={index} className="group glass-panel rounded-[2rem] border border-slate-100 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between p-8 cursor-pointer bg-white/50 hover:bg-white/80 transition-all">
                     <div className="flex items-start gap-4">
                        <span className="w-6 h-6 rounded-lg bg-navy/5 text-navy flex items-center justify-center text-[10px] font-black shrink-0 mt-1">Q</span>
                        <h3 className="text-base md:text-lg font-black text-navy pr-4 leading-tight">{faq.question}</h3>
                     </div>
                     <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-open:rotate-180 transition-transform shrink-0">
                        <ChevronDown className="w-5 h-5" />
                     </div>
                  </summary>
                  <div className="p-8 pt-2 text-sm md:text-base font-medium text-slate-600 leading-relaxed bg-white/30 border-t border-slate-50">
                     <div className="flex items-start gap-4">
                        <span className="w-6 h-6 rounded-lg bg-green-600/10 text-green-600 flex items-center justify-center text-[10px] font-black shrink-0 mt-1">A</span>
                        <div className="markdown-content">
                          <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{faq.answer}</Markdown>
                        </div>
                     </div>
                  </div>
                </details>
             ))}
           </div>
        </div>
      )}

      {/* 12. BABA INTELLIGENCE SELECTION MENTOR (Dedicated Mode) */}
      <div id="selection-mentor" className="max-w-6xl mx-auto w-full scroll-mt-24">
         <div className="flex items-center gap-4 px-6 mb-8">
           <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center shadow-xl shadow-navy/20">
              <Sparkles className="w-7 h-7 text-saffron animate-pulse" />
           </div>
           <div>
              <h2 className="text-3xl font-black text-navy uppercase tracking-tight">Direct Selection Mentor</h2>
              <p className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">AI Intelligence synced with {job.department} protocols</p>
           </div>
         </div>
         <BabaIntelligence context={{ type: 'job', title: job.title, id: job.id }} dedicated />
      </div>

      {/* 13. AUTHOR BOX & DISCLAIMER */}
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-white to-slate-50 rounded-[3rem] border border-slate-200/60 p-10 md:p-12 flex flex-col md:flex-row items-center gap-10 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-32 h-32 bg-saffron/5 rounded-full -translate-x-16 -translate-y-16"></div>
         <div className="absolute bottom-0 right-0 w-48 h-48 bg-navy/5 rounded-full translate-x-24 translate-y-24"></div>
         
         <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 relative">
            <img src="/avatars/dr-niraj.png" alt="Dr. Niraj Ghanghoriya" className="w-full h-full rounded-full object-cover border-4 border-white" />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
               <CheckCircle2 className="w-3 h-3 text-white" />
            </div>
         </div>
         
         <div className="text-center md:text-left relative z-10">
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
               <h3 className="text-2xl font-black text-navy tracking-tight">Dr. Niraj Ghanghoriya</h3>
               <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               <p className="text-[0.7rem] font-black text-saffron uppercase tracking-[0.25em]">Mission Architect</p>
            </div>
            <p className="text-[0.75rem] font-bold text-slate-400 uppercase tracking-widest mb-5">Founder, EXAMSBABA.COM • Intelligence Specialist</p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium bg-white/40 p-6 rounded-2xl border border-white shadow-sm">
               "Decoding complex government protocols requires more than just reading; it requires tactical analysis. With over 4 years of intense preparation experience, I ensure you get the absolute clarity needed for mission success."
            </p>
         </div>
      </div>
      
      <div className="px-6">
        <div className="p-5 bg-slate-900 border border-slate-800 text-slate-400 text-[0.65rem] md:text-xs rounded-2xl text-center flex flex-col md:flex-row items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-saffron shrink-0" />
          <p><strong>Disclaimer:</strong> This overview is curated by EXAMSBABA.COM for informational purposes based on public notifications. Please verify all data on the official government portals before fee payment or document submission.</p>
        </div>
      </div>
    </div>
  );
}
