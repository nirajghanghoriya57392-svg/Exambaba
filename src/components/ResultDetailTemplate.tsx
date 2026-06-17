import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Markdown from 'react-markdown';
import { 
  Trophy, TrendingUp, FileText, CheckCircle2, MapPin, Award,
  Download, DownloadCloud, Table, ChevronRight, AlertCircle,
  Users, Activity, ExternalLink, Building2, ShieldCheck,
  ChevronDown, Shield, Mail, Phone, Fingerprint,
  Facebook, Twitter, Send, Link as LinkIcon, Globe, Map,
  ShieldCheck as ShieldCheckIcon, HelpCircle as HelpIcon,
  Info, ListChecks, Briefcase, GraduationCap as GradIcon,
  UserCheck, Languages
} from 'lucide-react';
import { Job } from '../types';
import { TargetIntelligenceBlock } from './intelligence/TargetIntelligenceBlock';
import { EngagementBoxGrid } from './EngagementBoxGrid';
import { safeRender } from '../lib/utils';
import { markdownComponents } from './MarkdownStyles';
import BabaIntelligence from './BabaIntelligence';
import { MissionFactGrid, MissionFact } from './MissionFactGrid';
import * as LucideIcons from 'lucide-react';

const getLucideIcon = (iconName: string): LucideIcons.LucideIcon => {
  const Icon = (LucideIcons as any)[iconName];
  return Icon || LucideIcons.Info;
};

interface ResultDetailTemplateProps {
  job: Job;
}

export const ResultDetailTemplate: React.FC<ResultDetailTemplateProps> = ({ job }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const seoTitle = `${job.title} Result Out - Direct Link, Cut-Off Marks & Merit List | EXAMSBABA.COM`;
  const seoDesc = `Check ${job.title} Result status, direct link to merit list PDF, scorecard, and category-wise cut-off marks. Get expert guidance on the next steps for ${job.organization} selection process at EXAMSBABA.COM.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDesc} />
      </Helmet>

      {/* --- MASTER HEADER: EXAMSBABA STANDARD --- */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-blue-600/20" />
        <div className="relative p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 rounded-full bg-green-500/20 text-green-400 text-xs font-bold tracking-wider uppercase border border-green-500/30 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Result Declared
                </span>
                <span className="px-4 py-1.5 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                  Advt No: {job.notificationNo}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                {job.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-400">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-400" />
                  <span className="font-medium text-slate-200">{job.organization}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-400" />
                  <span>{job.jobTier.type} • {job.jobTier.stateUT || 'National'}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <a 
                href={job.resultModule?.resultLink || job.jobLifecycle?.resultLink || job.applyDetails?.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/30 group active:scale-95"
              >
                <DownloadCloud className="w-6 h-6 animate-bounce" />
                Check Result Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-center text-xs text-slate-500 font-medium tracking-wide">
                Official Server Link | Direct Access
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Data & SEO Blocks */}
        <div className="lg:col-span-2 space-y-8">
          {/* STRATEGIC INTELLIGENCE: Baba Insights */}
          <section className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden group">
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Strategic Intelligence</h2>
                  <p className="text-sm text-slate-500">EXAMSBABA Data Vault Analysis</p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <TargetIntelligenceBlock vault={job.intelligenceVault} examTitle={job.title} />
            </div>
          </section>

          {/* RESULT DECLARATION STATUS */}
          <section className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6 bg-green-50 border-b border-green-100 flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-xl text-green-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Result Declaration Details</h2>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <Activity className="w-6 h-6 text-indigo-500 mt-1" />
                    <div>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Current Status</p>
                      <p className="text-lg font-black text-slate-900">{job.resultModule?.status || 'Active'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <FileText className="w-6 h-6 text-indigo-500 mt-1" />
                    <div>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Advt / Notification</p>
                      <p className="text-lg font-black text-slate-900">{job.notificationNo}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-indigo-900 rounded-2xl p-6 text-white space-y-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-300" />
                    Quick Selection Stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-indigo-100 text-sm border-b border-indigo-800/50 pb-2">
                      <span>Total Vacancies</span>
                      <span className="font-bold text-white">{job.vacancyMatrix.totalPosts}</span>
                    </div>
                    <div className="flex justify-between items-center text-indigo-100 text-sm border-b border-indigo-800/50 pb-2">
                      <span>Stage Name</span>
                      <span className="font-bold text-white">{job.resultModule?.nextSteps?.stagePassed || 'Final'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* STRUCTURED MERIT LIST & CUT-OFF */}
          <section className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
                <Table className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Merit List & Category Cut-Off</h2>
            </div>
            <div className="p-8 space-y-8">
              {job.resultModule?.meritListPdfUrl && (
                <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                      <Download className="w-8 h-8 text-indigo-300" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Official Merit List PDF</p>
                      <p className="text-indigo-200 text-sm">Direct Download Link | 100% Verified</p>
                    </div>
                  </div>
                  <a 
                    href={job.resultModule.meritListPdfUrl}
                    className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-all flex items-center gap-2 whitespace-nowrap active:scale-95"
                  >
                    Download PDF <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              <div className="prose prose-slate max-w-none prose-headings:font-black prose-a:text-indigo-600">
                <Markdown components={markdownComponents}>
                  {job.resultModule?.cutOffTable || "Cut-off details will be updated here shortly."}
                </Markdown>
              </div>

              {job.resultModule?.cutoffDetails && (
                <div className="mt-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 border-l-4 border-l-indigo-500">
                   <h4 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Important Note on Cut-Off
                   </h4>
                   <p className="text-slate-600 text-sm italic">{job.resultModule.cutoffDetails}</p>
                </div>
              )}
            </div>
          </section>

          {/* TROUBLESHOOTING & NEXT STEPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden h-full">
              <div className="p-6 bg-amber-50 border-b border-amber-100 flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Troubleshooting</h2>
              </div>
              <div className="p-6 prose prose-amber prose-sm max-w-none">
                <Markdown components={markdownComponents}>
                  {job.resultModule?.troubleshooting || "Server down? Try clearing cache or using a different browser."}
                </Markdown>
              </div>
            </section>

            <section className="rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl overflow-hidden h-full">
              <div className="p-6 bg-slate-800/50 border-b border-slate-800 flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400">
                  <ChevronRight className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold">Next Phase Guide</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest mb-1">Upcoming Milestone</p>
                  <p className="font-bold">{job.resultModule?.nextSteps?.stagePassed || "Document Verification"}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest mb-1">Expected Date</p>
                  <p className="font-bold">{job.resultModule?.nextSteps?.nextStepDate || "To be notified soon"}</p>
                </div>
                <div className="space-y-2">
                   <p className="text-xs font-bold text-slate-400">ACTION REQUIRED</p>
                   <p className="text-sm text-slate-300">{job.resultModule?.nextSteps?.actionRequired || "Prepare all original documents and wait for official notice."}</p>
                </div>
              </div>
            </section>
          </div>

          {/* FAQ SECTION */}
          {job.faqs && job.faqs.length > 0 && (
            <section className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              <div className="p-6 bg-slate-50 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
              </div>
              <div className="p-8 space-y-6">
                {job.faqs.map((faq, index) => (
                  <div key={index} className="space-y-2 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                    <h3 className="font-bold text-slate-900 flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">Q</span>
                      {faq.question}
                    </h3>
                    <p className="text-slate-600 pl-9 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* EDITORIAL CONCLUSION */}
          {job.conclusion && (
             <section className="p-8 rounded-3xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100">
                <div className="flex items-start gap-4">
                   <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                      <FileText className="w-6 h-6" />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Editor's Final Note</h3>
                      <div className="prose prose-slate prose-sm max-w-none italic text-slate-600">
                         <Markdown components={markdownComponents}>{job.conclusion}</Markdown>
                      </div>
                   </div>
                </div>
             </section>
          )}
        </div>

        {/* Right Column: Mission Control & Engagement */}
        <div className="space-y-8">
          {/* Mission Control: The "Why" */}
          <section className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full" />
            <h3 className="text-white font-bold mb-6 flex items-center gap-2 relative">
              <Activity className="w-5 h-5 text-indigo-400" />
              Mission Fact Sheet
            </h3>
            <div className="space-y-1 relative">
              <MissionFactGrid 
                facts={(job.missionIntelligence || []).map(item => ({
                  ...item,
                  icon: getLucideIcon(item.icon)
                }))} 
              />
            </div>
          </section>

          {/* SOCIAL ENGAGEMENT GRID */}
          <EngagementBoxGrid boxes={job.engagementBoxes || []} />

          {/* EXPERT CITATION: Dr. Niraj */}
          <section className="rounded-3xl bg-white border border-slate-200 shadow-xl p-8 space-y-6">
            <div className="flex items-center gap-4">
              <img 
                src="/avatars/dr-niraj.png" 
                alt="Dr. Niraj" 
                className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-50 shadow-lg"
              />
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Dr. Niraj</h3>
                <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">Lead Strategist • EXAMSBABA</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 relative">
              <div className="absolute -top-3 left-6 w-6 h-6 bg-slate-50 rotate-45 border-t border-l border-slate-100" />
              <p className="text-slate-600 text-sm leading-relaxed italic relative z-10">
                "{job.expertOpinion || "The result marks the transition to the crucial documentation phase. Accuracy in verification is now your primary priority."}"
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Join Our Telegram
              </button>
              <button className="w-full py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-500 transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> WhatsApp Alerts
              </button>
            </div>
          </section>

          {/* ADVERTISEMENT PLACEHOLDER */}
          <div className="rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 p-8 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Promoted Segment</p>
            <div className="aspect-square bg-white rounded-2xl shadow-inner mb-4 flex items-center justify-center">
               <Globe className="w-12 h-12 text-slate-200" />
            </div>
            <p className="text-sm text-slate-500 font-medium">Recommended Learning Resources for Interview Phase</p>
          </div>
        </div>
      </div>
      
      {/* GLOBAL BRANDING FOOTER NOTE */}
      <div className="pt-12 border-t border-slate-200 text-center space-y-4">
         <p className="text-slate-500 text-sm font-medium">
           EXAMSBABA.COM - India's Most Trusted Recruitment Intelligence Platform
         </p>
         <div className="flex justify-center gap-8">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
               <ShieldCheck className="w-4 h-4 text-green-500" /> 100% Verified Data
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
               <Fingerprint className="w-4 h-4 text-indigo-500" /> Zero Hallucination Policy
            </div>
         </div>
      </div>
    </div>
  );
};

export default ResultDetailTemplate;
