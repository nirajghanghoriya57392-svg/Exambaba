import { useState } from 'react';
import Markdown from 'react-markdown';
import { Helmet } from "react-helmet-async";
import { Job } from '../types';
import { 
  FileText, Calendar, MapPin, Clock, 
  Download, ExternalLink, AlertCircle, 
  FileCheck, Shield, AlertTriangle, Info, ArrowRight,
  Printer, Share2, Eye, HelpCircle, Zap,
  UserCheck, Bell, Briefcase, Award, Building2, Fingerprint,
  Activity, ChevronDown, PenTool, Mail, Phone, CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { TargetIntelligenceBlock } from './intelligence/TargetIntelligenceBlock';
import { EngagementBoxGrid } from './EngagementBoxGrid';
import { safeRender, cn } from '../lib/utils';
import { markdownComponents } from './MarkdownStyles';
import BabaIntelligence from './BabaIntelligence';
import { QuickActionHub } from './QuickActionHub';
import { MissionFactGrid, MissionFact } from './MissionFactGrid';

export default function AdmitCardDetailTemplate({ job }: { job: Job }) {
  const [isHubOpen, setIsHubOpen] = useState(false);

  // Transform Job data into Mission Facts for the grid
  const missionFacts: MissionFact[] = [
    {
      label: 'EXAM DATE',
      value: job.admitCardModule?.examDate || job.moduleDates?.examDate || 'TBA',
      icon: Calendar,
      status: 'warning',
      subtext: 'Check shift timing on portal'
    },
    {
      label: 'ADMIT CARD STATUS',
      value: job.jobLifecycle?.status === 'Admit Card' ? 'AVAILABLE NOW' : 'PENDING',
      icon: FileCheck,
      status: job.jobLifecycle?.status === 'Admit Card' ? 'success' : 'warning',
      subtext: job.jobLifecycle?.status === 'Admit Card' ? 'Verified Official Link' : 'Estimated release soon'
    },
    {
      label: 'REPORTING PROTOCOL',
      value: safeRender(job.moduleDates?.examShift || '08:00 AM IST'),
      icon: Clock,
      status: 'info',
      subtext: 'Gate closes 30 mins before'
    },
    {
      label: 'AUTH METHOD',
      value: safeRender(job.admitCardModule?.loginRequired || 'Reg ID + DOB'),
      icon: Fingerprint,
      status: 'neutral',
      subtext: 'Keep credentials ready'
    },
    {
      label: 'ID PROTOCOL',
      value: 'Original ID Required',
      icon: UserCheck,
      status: 'danger',
      subtext: 'Mandatory verification'
    },
    {
      label: 'SECURITY LEVEL',
      value: 'Strict Biometric',
      icon: ShieldCheck,
      status: 'info',
      subtext: 'Official guidelines applied'
    }
  ];

  const schemas: any[] = [
    {
      "@context": "https://schema.org/",
      "@type": "GovernmentService",
      "name": job.title,
      "description": job.metaDescription || `Download Admit Card for ${job.title} at ${job.department}. Check Exam Date & City.`,
      "provider": { "@type": "Organization", "name": job.department }
    }
  ];

  if (job.faqs && job.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org/",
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
  
  return (
    <div className="space-y-12 pb-20">
      <Helmet>
        <title>{`${job.title} Admit Card 2025 - Download Now | EXAMSBABA.COM`}</title>
        <meta name="description" content={`Official download portal for ${job.title} admit card. Check exam date, city, and reporting instructions at EXAMSBABA.COM.`} />
        <meta name="keywords" content={`${job.title} Admit Card, ${job.department} Hall Ticket 2025, Exam Date, EXAMSBABA.COM`} />
      </Helmet>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <QuickActionHub 
        isOpen={isHubOpen} 
        onClose={() => setIsHubOpen(false)} 
        examTitle={job.title}
        links={job.importantLinks || []}
        applyUrl={job.applyDetails?.applyUrl}
      />

      {/* 1. SUPREME TACTICAL HERO CARD */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-saffron via-navy to-indigo-600 rounded-[3.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-navy rounded-[3.5rem] p-8 md:p-16 border border-white/10 shadow-2xl overflow-hidden">
          {/* Animated Background Element */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-saffron/20 to-transparent rounded-full blur-[120px] -mr-64 -mt-64 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -ml-32 -mb-32"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start gap-12">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
                  <div className="w-2 h-2 bg-saffron rounded-full animate-ping"></div>
                  <span className="text-[0.65rem] font-black text-white uppercase tracking-[0.25em]">
                    MISSION STATUS: {safeRender(job.jobLifecycle?.status?.toUpperCase() || 'ACTIVE')}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-saffron rounded-xl shadow-lg shadow-saffron/20">
                  <Download className="w-3.5 h-3.5 text-navy" />
                  <span className="text-[0.65rem] font-black text-navy uppercase tracking-[0.25em]">
                    TICKETS RELEASED
                  </span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter mb-8 italic">
                {safeRender(job.title)} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-white to-saffron animate-gradient-x">ADMIT CARD</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-4 p-5 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 group/auth">
                  <div className="w-14 h-14 rounded-2xl bg-saffron flex items-center justify-center shrink-0 shadow-lg transition-transform group-hover/auth:rotate-12">
                    <Building2 className="w-7 h-7 text-navy" />
                  </div>
                  <div>
                    <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Issuing Authority</p>
                    <p className="text-lg font-black text-white leading-tight">{safeRender(job.department)}</p>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-4 p-5 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10">
                  <div className="w-14 h-14 rounded-2xl bg-navy-light flex items-center justify-center shrink-0 shadow-lg border border-white/10">
                    <Fingerprint className="w-7 h-7 text-saffron" />
                  </div>
                  <div>
                    <p className="text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Identity Protocol</p>
                    <p className="text-lg font-black text-white leading-tight">Biometric Enabled</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-auto">
              <div className="flex flex-col items-center justify-center p-10 bg-gradient-to-br from-navy-light to-navy rounded-[3rem] shadow-2xl border border-white/10 text-white min-w-[300px] relative overflow-hidden group/date">
                <div className="absolute inset-0 bg-gradient-to-br from-saffron/20 to-transparent opacity-0 group-hover/date:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 w-20 h-20 bg-saffron/10 rounded-full flex items-center justify-center mb-6 border border-saffron/20">
                  <Calendar className="w-10 h-10 text-saffron"/>
                </div>
                <p className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-slate-400 relative z-10">EXAM COMMENCES</p>
                <p className="text-4xl font-black text-white leading-none mt-4 relative z-10 tracking-tighter">
                  {safeRender(job.moduleDates?.examDate || 'REFER TICKET')}
                </p>
                <div className="mt-8 px-6 py-2 bg-saffron text-navy rounded-full text-[0.65rem] font-black tracking-[0.2em] uppercase relative z-10 shadow-lg">
                  VERIFIED DATA
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Hub */}
          <div className="relative z-10 mt-16 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center gap-8">
            <button 
              onClick={() => setIsHubOpen(true)}
              className="group/btn relative inline-flex items-center justify-center w-full md:w-auto px-16 py-8 bg-saffron text-navy rounded-2xl font-black text-sm uppercase tracking-[0.4em] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(244,158,11,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative z-10 flex items-center gap-3">
                SECURE DOWNLOAD PORTAL
                <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform"/>
              </span>
            </button>
            
            <div className="text-center md:text-left">
              <p className="text-[0.75rem] font-black text-saffron uppercase tracking-[0.3em] mb-2">ACCESS REQUIREMENTS</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-[0.65rem] font-bold text-slate-300 uppercase tracking-widest">REGISTRATION ID</span>
                <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-[0.65rem] font-bold text-slate-300 uppercase tracking-widest">PASSWORD / DOB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 0. POSITION ZERO: DIRECT ANSWER SNIPPET (GEO Optimized) */}
      {job.expertAnalysis?.positionZeroSummary && (
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-50 to-white p-8 rounded-[2.5rem] border-2 border-indigo-100 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10">
               <Zap className="w-16 h-16 text-indigo-600 rotate-12" />
            </div>
            <div className="flex items-center gap-3 mb-4">
               <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[0.5rem] font-black uppercase tracking-widest flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Expert Consensus
               </div>
               <span className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">Featured Intelligence Snippet</span>
            </div>
            <p className="text-lg md:text-xl font-bold text-navy leading-relaxed">
              {job.expertAnalysis.positionZeroSummary}
            </p>
          </div>
        </div>
      )}

      {/* Tactical Quick Info Grid - Using Premium MissionFactGrid */}
      <MissionFactGrid facts={missionFacts} layout="dashboard" />
      
      {/* 1.5 ENGAGEMENT INTELLIGENCE GRID */}
      <EngagementBoxGrid boxes={job.engagementBoxes} />

      {/* 2. EXAM DAY OPERATIONAL READINESS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                  <FileText className="w-40 h-40" />
              </div>
              <h3 className="text-2xl font-black text-navy mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <UserCheck className="w-6 h-6"/>
                </div>
                Mandatory Check-list
              </h3>
              <ul className="space-y-4">
                  {(job.examDayInstructions?.mandatoryDocuments || ['Original Admit Card (Hard Copy)', 'Valid Photo ID (Aadhar/PAN/Voter)', 'Passport Size Photographs (x2)']).map((item, i) => (
                    <li key={i} className="flex items-start gap-4 p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100/50 hover:bg-emerald-50 transition-colors">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-sm font-bold text-slate-700">{item}</span>
                    </li>
                  ))}
              </ul>
              {job.examDayInstructions?.specialInstructions && (
                <div className="mt-8 p-6 bg-navy text-white rounded-3xl flex items-start gap-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-saffron/10 rounded-full -mr-12 -mt-12"></div>
                    <Info className="w-6 h-6 text-saffron shrink-0 mt-0.5 relative z-10" />
                    <div className="relative z-10">
                      <p className="text-[0.65rem] font-black text-saffron uppercase tracking-widest mb-1">Special Advisory</p>
                      <p className="text-xs font-bold leading-relaxed">{safeRender(job.examDayInstructions.specialInstructions)}</p>
                    </div>
                </div>
              )}
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                  <AlertCircle className="w-40 h-40" />
              </div>
              <h3 className="text-2xl font-black text-navy mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                  <AlertCircle className="w-6 h-6"/>
                </div>
                Prohibited Zone
              </h3>
              <div className="grid grid-cols-2 gap-3">
                  {(job.examDayInstructions?.prohibitedItems || ['Mobile Phones', 'Digital Watches', 'Calculators', 'Bags/Wallets', 'Books/Notes', 'Electronic Gadgets']).map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-red-50/30 rounded-xl border border-red-100/50 hover:bg-red-50 transition-colors">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
                        <span className="text-[0.65rem] font-black text-red-800 uppercase tracking-tight">{item}</span>
                    </div>
                  ))}
              </div>
              <div className="mt-8 border-t border-slate-100 pt-8">
                  <p className="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Official Warning</p>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-500 leading-relaxed italic">
                      "Any candidate found with prohibited items within the perimeter will face immediate disqualification and potential legal action under state examination laws."
                    </p>
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mt-12 relative z-10">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            {/* Target Intelligence Dashboard */}
            {job.intelligenceVault && (
              <TargetIntelligenceBlock 
                vault={job.intelligenceVault} 
                examTitle={job.title} 
              />
            )}

            {/* FAQ Accordion (Premium) */}
            {job.faqs && job.faqs.length > 0 && (
              <div className="space-y-6">
                 <div className="flex items-center gap-4 mb-8">
                   <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center text-saffron shrink-0 shadow-xl border border-white/10">
                      <HelpCircle className="w-7 h-7"/>
                   </div>
                   <div>
                      <h2 className="text-3xl font-black text-navy uppercase tracking-tight italic">Mission Support FAQ</h2>
                      <div className="h-1.5 w-16 bg-saffron rounded-full mt-1"></div>
                   </div>
                 </div>
                 <div className="space-y-4">
                   {job.faqs.map((faq, index) => (
                      <details key={index} className="group glass-panel rounded-[2rem] border border-slate-100 overflow-hidden [&_summary::-webkit-details-marker]:hidden transition-all hover:shadow-lg">
                        <summary className="flex items-center justify-between p-8 cursor-pointer bg-white/50 hover:bg-white/80 transition-colors">
                           <h3 className="text-base md:text-lg font-black text-navy pr-4 italic">{faq.question}</h3>
                           <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-open:rotate-180 transition-transform shrink-0">
                             <ChevronDown className="w-5 h-5 text-navy" />
                           </div>
                        </summary>
                        <div className="p-8 pt-0 text-sm font-medium text-slate-600 leading-relaxed border-t border-slate-50 mt-2 bg-white/30">
                           <Markdown components={markdownComponents}>{faq.answer}</Markdown>
                        </div>
                      </details>
                   ))}
                 </div>
              </div>
            )}
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
              {/* Baba Intelligence Integration */}
              <div className="sticky top-24 space-y-8">
                <BabaIntelligence />

                {/* Expert Advisory Widget */}
                {(job.expertAnalysis || job.expertModules) && (
                  <div className="bg-navy p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:rotate-12 transition-transform duration-1000">
                      <ShieldCheck className="w-24 h-24 text-white" />
                    </div>
                    <h3 className="font-black text-saffron uppercase tracking-[0.3em] mb-6 text-[0.6rem] flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-saffron/20 flex items-center justify-center"><PenTool className="w-3 h-3 text-saffron"/></div>
                      MISSION ADVISORY
                    </h3>
                    
                    <div className="space-y-6 relative z-10">
                      {(job.expertAnalysis?.successionStrategy || job.expertModules?.expertOpinion) && (
                        <div className="bg-white/5 p-6 rounded-2xl text-white text-xs font-medium italic leading-relaxed border-l-4 border-saffron shadow-lg backdrop-blur-md">
                          "{safeRender(job.expertAnalysis?.successionStrategy || job.expertModules?.expertOpinion)}"
                        </div>
                      )}

                      {job.expertAnalysis?.trustScore && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">Confidence Index</span>
                            <span className="text-[0.6rem] font-black text-saffron">{job.expertAnalysis.trustScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-saffron transition-all duration-1000 shadow-[0_0_10px_rgba(244,158,11,0.5)]" style={{ width: `${job.expertAnalysis.trustScore}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Support Widget */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                      <Phone className="w-20 h-20 text-navy" />
                    </div>
                    <h3 className="font-black text-navy mb-8 text-base uppercase tracking-widest flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center text-navy shadow-sm">
                        <Phone className="w-5 h-5"/>
                      </div>
                      Technical Support
                    </h3>
                    <div className="space-y-4">
                      {job.helpDesk?.phone && (
                        <a href={`tel:${job.helpDesk.phone}`} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl transition-all hover:bg-slate-100 group/link">
                          <div className="p-2.5 bg-white rounded-xl text-navy shadow-sm group-hover/link:scale-110 transition-transform"><Phone className="w-4 h-4"/></div>
                          <span className="text-xs font-black text-navy tracking-tight">{safeRender(job.helpDesk.phone)}</span>
                        </a>
                      )}
                      {job.helpDesk?.email && (
                        <a href={`mailto:${job.helpDesk.email}`} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl transition-all hover:bg-slate-100 group/link">
                          <div className="p-2.5 bg-white rounded-xl text-navy shadow-sm group-hover/link:scale-110 transition-transform"><Mail className="w-4 h-4"/></div>
                          <span className="text-xs font-black text-navy tracking-tight">{safeRender(job.helpDesk.email)}</span>
                        </a>
                      )}
                    </div>
                </div>
              </div>
          </div>
      </div>

      {/* Author & Verification Box */}
      <div className="relative group max-w-5xl mx-auto">
        <div className="absolute -inset-1 bg-gradient-to-r from-navy to-indigo-600 rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        <div className="relative bg-white rounded-[3rem] border border-slate-100 p-10 flex flex-col md:flex-row items-center gap-10 shadow-2xl overflow-hidden">
           <div className="absolute top-0 right-0 p-10 opacity-[0.02]">
              <ShieldCheck className="w-40 h-40 text-navy" />
           </div>
           
           <div className="relative shrink-0">
             <div className="w-32 h-32 rounded-full bg-navy p-1 shadow-2xl relative z-10">
                <img src="https://ui-avatars.com/api/?name=Niraj+Ghanghoriya&background=0D1B2A&color=fff&size=200" alt="Dr. Niraj" className="w-full h-full rounded-full border-4 border-white object-cover" />
             </div>
             <div className="absolute -bottom-2 -right-2 bg-saffron text-white p-2 rounded-xl shadow-lg z-20">
                <ShieldCheck className="w-5 h-5" />
             </div>
           </div>

           <div className="text-center md:text-left relative z-10">
              <h3 className="text-2xl font-black text-navy tracking-tight mb-1">Verified by Dr. Niraj Ghanghoriya</h3>
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-4">
                <span className="text-[0.65rem] font-black text-saffron uppercase tracking-[0.2em] px-3 py-1 bg-saffron/10 rounded-full">Founder, EXAMSBABA.COM</span>
                <span className="text-[0.65rem] font-black text-indigo-600 uppercase tracking-[0.2em] px-3 py-1 bg-indigo-50 rounded-full">Govt Exam Specialist</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-bold max-w-2xl">
                "Our proprietary 4-stage verification engine ensures that every admit card link and exam instruction is pulled directly from the official gazette. We eliminate candidates' anxiety by providing 100% factual accuracy."
              </p>
              
              <div className="mt-6 flex items-center justify-center md:justify-start gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">Fact-Checked Today</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-navy" />
                  <span className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">Secure Portal</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
