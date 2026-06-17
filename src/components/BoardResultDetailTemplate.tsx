import React, { useState } from 'react';
import { Helmet } from "react-helmet-async";
import Markdown from 'react-markdown';
import { 
  Download, ExternalLink, CheckCircle2, AlertCircle, 
  ChevronDown, FileText, GraduationCap, Award, 
  ArrowRight, ShieldCheck, Search, HelpCircle, 
  Smartphone, Lock, BookOpen, Star, Zap, Globe, TrendingUp, Info
} from 'lucide-react';
import { Job } from '../types';
import { safeRender } from '../lib/utils';
import { markdownComponents } from './MarkdownStyles';

interface Props {
  job: Job;
}

export default function BoardResultDetailTemplate({ job }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { boardResultModule, faqs, department, organization } = job;
  
  if (!boardResultModule) return null;

  const seoTitle = `${boardResultModule.boardName} ${boardResultModule.class} Result ${boardResultModule.year}`;
  const displayTitle = `${boardResultModule.boardName} Class ${boardResultModule.class} Result ${boardResultModule.year}`;

  // JSON-LD Schema for Board Results
  const boardSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": boardResultModule.boardName,
    "url": boardResultModule.resultUrl,
    "mainEntity": {
      "@type": "ExamResult",
      "name": displayTitle,
      "description": `Check ${boardResultModule.boardName} ${boardResultModule.class} Result ${boardResultModule.year} at EXAMSBABA.COM. Fast links for result, toppers list, and marksheet download.`,
      "publisher": {
        "@type": "Organization",
        "name": "EXAMSBABA.COM"
      }
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs?.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-slate-50 min-h-screen">
      <Helmet>
        <title>{seoTitle} | EXAMSBABA.COM</title>
        <meta name="description" content={`Check ${displayTitle} now. Get direct result link, toppers list, and official statistics. Fast and accurate result bridge by EXAMSBABA.COM.`} />
        <script type="application/ld+json">{JSON.stringify(boardSchema)}</script>
        {faqs && faqs.length > 0 && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>

      {/* URGENCY HERO - POSITION ZERO OPTIMIZED */}
      <div className="relative overflow-hidden bg-navy rounded-3xl mb-8 shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <GraduationCap className="w-64 h-64 text-white" />
        </div>
        
        <div className="relative z-10 p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-4 py-1.5 bg-accent/20 text-accent border border-accent/30 rounded-full text-sm font-bold animate-pulse flex items-center gap-2">
              <Zap className="w-4 h-4" /> RESULT DECLARED
            </span>
            <span className="px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-medium backdrop-blur-sm">
              Official: {boardResultModule.boardName}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {displayTitle}
          </h1>

          <div className="flex flex-col md:flex-row gap-4 mt-8">
            <a 
              href="#check-result"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-accent hover:bg-accent-light text-navy font-black rounded-2xl shadow-xl transition-all hover:scale-105 group"
            >
              CHECK RESULT NOW <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
            </a>
            <a 
              href="#toppers-list"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md border border-white/20 transition-all"
            >
              <Award className="w-5 h-5" /> VIEW TOPPERS LIST
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* MAIN CONTENT COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* POSITION ZERO QUICK LOOK TABLE */}
          <section className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Search className="w-6 h-6 text-navy" />
              </div>
              <h2 className="text-2xl font-black text-navy">Result Quick-Look</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-slate-50">
                    <th className="py-4 text-slate-500 font-bold w-1/3">Board Name</th>
                    <td className="py-4 text-navy font-black">{boardResultModule.boardName}</td>
                  </tr>
                  <tr className="border-b border-slate-50">
                    <th className="py-4 text-slate-500 font-bold">Class / Level</th>
                    <td className="py-4 text-navy font-black">{boardResultModule.class}</td>
                  </tr>
                  <tr className="border-b border-slate-50">
                    <th className="py-4 text-slate-500 font-bold">Academic Year</th>
                    <td className="py-4 text-navy font-black">{boardResultModule.year}</td>
                  </tr>
                  <tr className="border-b border-slate-50">
                    <th className="py-4 text-slate-500 font-bold">Result Date</th>
                    <td className="py-4 text-emerald-600 font-black">{boardResultModule.declarationDate || 'Declared'}</td>
                  </tr>
                  <tr>
                    <th className="py-4 text-slate-500 font-bold">Status</th>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-md text-sm font-bold flex items-center gap-2 w-fit">
                        <CheckCircle2 className="w-4 h-4" /> Link Active
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* METHOD 1: OFFICIAL PORTAL (DIRECT BRIDGE) */}
          <section id="check-result" className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-l-8 border-l-accent border-y border-r border-slate-100">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black text-navy mb-2">Method 1: Direct Link (Fastest)</h2>
                <p className="text-slate-500">Official server links curated for fast access.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a 
                href={boardResultModule.resultLink || boardResultModule.resultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-slate-50 hover:bg-navy hover:text-white rounded-2xl transition-all group"
              >
                <div className="w-12 h-12 bg-navy text-white rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:bg-accent group-hover:text-navy">
                  <ExternalLink className="w-6 h-6" />
                </div>
                <span className="font-black">Server 1: Result Link</span>
                <span className="text-xs opacity-60 mt-1">Direct Official Server</span>
              </a>

              <a 
                href={boardResultModule.resultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-slate-50 hover:bg-navy hover:text-white rounded-2xl transition-all group"
              >
                <div className="w-12 h-12 bg-navy text-white rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:bg-accent group-hover:text-navy">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="font-black">Server 2: Official Web</span>
                <span className="text-xs opacity-60 mt-1">Secondary Portal</span>
              </a>
            </div>
          </section>

          {/* METHOD 2: SMS & DIGILOCKER (USER UTILITY) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <Smartphone className="w-6 h-6 text-navy" />
                <h3 className="font-black text-navy">Check via SMS</h3>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl font-mono text-sm text-slate-700">
                {boardResultModule.smsFormat || "Available Soon"}
              </div>
              <p className="text-xs text-slate-400 mt-3">Standard SMS charges apply.</p>
            </section>

            <section className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-navy" />
                <h3 className="font-black text-navy">DigiLocker Marksheet</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                {boardResultModule.digilockerInfo || "Download your digital marksheet safely."}
              </p>
              <button className="text-navy text-sm font-black flex items-center gap-2 hover:underline">
                Open DigiLocker <ExternalLink className="w-4 h-4" />
              </button>
            </section>
          </div>

          {/* TOPPERS TABLE & STATS */}
          <section id="toppers-list" className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-8 text-navy">
              <Star className="w-6 h-6 fill-accent text-accent" />
              <h2 className="text-2xl font-black">Toppers Merit List</h2>
            </div>
            
            <div className="prose prose-slate max-w-none prose-table:rounded-xl prose-table:overflow-hidden prose-th:bg-navy prose-th:text-white prose-th:p-4 prose-td:p-4 prose-td:border-b prose-td:border-slate-50">
              {safeRender(boardResultModule.toppersTable, <Markdown components={markdownComponents}>{boardResultModule.toppersTable}</Markdown>)}
            </div>
          </section>

          {/* HOW TO CHECK STEP-BY-STEP */}
          <section className="bg-navy rounded-3xl p-6 md:p-10 text-white shadow-2xl">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-accent" /> How to Check Result?
            </h2>
            <div className="space-y-6">
              {[
                "Visit the official result portal link given above.",
                "Select the link for Class 10th or 12th Result.",
                "Enter your Roll Number and Date of Birth (as per Admit Card).",
                "Enter the Captcha/Security Code as shown.",
                "Click on 'Submit' or 'View Result'.",
                "Your marksheet will appear on the screen. Take a printout for future use."
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 font-medium">{step}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ SECTION */}
          {faqs && faqs.length > 0 && (
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100">
              <h2 className="text-2xl font-black text-navy mb-8 flex items-center gap-3">
                <HelpCircle className="w-7 h-7" /> Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-slate-100 rounded-2xl overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between p-5 text-left bg-slate-50/50 hover:bg-slate-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="font-bold text-navy pr-4">{faq.question}</span>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === index && (
                      <div className="p-5 text-slate-600 bg-white border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 space-y-6">
            
            {/* OFFICIAL STATS BOX */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h3 className="font-black text-navy mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" /> Result Statistics
              </h3>
              <div className="space-y-4">
                <div className="prose prose-sm prose-slate max-w-none">
                  <Markdown components={markdownComponents}>{boardResultModule.statistics}</Markdown>
                </div>
              </div>
            </div>

            {/* TRUST SIGNAL BOX */}
            <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="font-black text-emerald-900">E-E-A-T Verified</h3>
              </div>
              <p className="text-sm text-emerald-800/80 mb-4 leading-relaxed">
                Information parsed directly from the <strong>{boardResultModule.boardName}</strong> official notification. Verified by EXAMSBABA Research Team.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center">
                  <Info className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-emerald-900">Dr. Niraj Ghanghoriya</span>
                  <span className="block text-[10px] text-emerald-700">Editor-in-Chief</span>
                </div>
              </div>
            </div>

            {/* ALERT BOX */}
            <div className="bg-red-50 rounded-3xl p-6 border border-red-100">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-red-900">Important Warning</h3>
              </div>
              <p className="text-xs text-red-800/80 leading-relaxed">
                Beware of fake websites claiming to show results. Always use official links provided by EXAMSBABA.COM to protect your privacy.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
