import { ShieldCheck, BookOpen, Users, FileCheck, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function EditorialPolicyPage() {
  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <div className="w-20 h-20 bg-blue-600/10 rounded-[32px] flex items-center justify-center mx-auto mb-6 text-blue-600">
          <ShieldCheck className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-navy mb-4 uppercase tracking-tighter">Editorial Policy</h1>
        <p className="text-lg text-slate-500 font-medium uppercase tracking-widest text-[10px]">
          E-E-A-T & YMYL COMPLIANCE FRAMEWORK • EXAMSBABA.COM
        </p>
      </motion.div>

      <div className="space-y-16">
        {/* Core Philosophy */}
        <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-navy text-white rounded-2xl flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-navy uppercase tracking-tight">Our Philosophy</h2>
          </div>
          <p className="text-slate-600 leading-relaxed font-medium mb-6">
            At **EXAMSBABA.COM**, we recognize that employment and educational information falls under the **YMYL (Your Money Your Life)** category. Our mission is to provide 100% factual, verified, and structured intelligence to aspirants across India. We believe that every student deserves access to accurate information without the noise of clickbait or unverified rumors.
          </p>
        </section>

        {/* E-E-A-T Framework */}
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Expertise",
              desc: "Our content is curated by a team of subject matter experts with over 10+ years of experience in the recruitment and education sector.",
              icon: Award,
              color: "text-orange-500",
              bg: "bg-orange-50"
            },
            {
              title: "Experience",
              desc: "We analyze historical trends and gazette notifications to provide insights based on real-world recruitment cycles.",
              icon: Users,
              color: "text-blue-500",
              bg: "bg-blue-50"
            },
            {
              title: "Authoritativeness",
              desc: "EXAMSBABA.COM only uses official government portals and gazette documents as primary sources. No secondary interpretations.",
              icon: ShieldCheck,
              color: "text-emerald-500",
              bg: "bg-emerald-50"
            },
            {
              title: "Trustworthiness",
              desc: "Transparency is our core value. All job entries link back to the original PDF notification and official application portal.",
              icon: FileCheck,
              color: "text-purple-500",
              bg: "bg-purple-50"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg">
              <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-navy uppercase tracking-tight mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Verification Process */}
        <section className="bg-navy p-12 rounded-[4rem] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/10 rounded-full blur-[100px]" />
          <div className="relative z-10">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-8 flex items-center gap-4">
              <FileCheck className="w-8 h-8 text-saffron" />
              Intelligence Verification Pipeline
            </h2>
            <div className="space-y-8">
              {[
                { step: "01", title: "Source Extraction", desc: "Automated monitoring of 500+ official government websites and gazettes." },
                { step: "02", title: "Human Validation", desc: "Every data point is double-checked by our Senior Editorial Team for logical consistency." },
                { step: "03", title: "Structure & Stitching", desc: "Data is parsed into the EXAMSBABA Master Template to ensure 100% structured output." },
                { step: "04", title: "Compliance Audit", desc: "A final check ensures all important links (PDF, Apply, Official Site) are functional." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <span className="text-4xl font-black text-white/20 italic">{step.step}</span>
                  <div>
                    <h4 className="text-lg font-black uppercase tracking-tight text-saffron mb-2">{step.title}</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance Officer */}
        <section className="text-center py-12 border-t border-slate-100">
          <h3 className="text-lg font-black text-navy uppercase tracking-widest mb-4">Editorial Compliance Officer</h3>
          <p className="text-slate-500 font-bold uppercase tracking-tight mb-2">Sh. Vikram Aditya</p>
          <p className="text-slate-400 text-xs font-medium italic">Enforcing E-E-A-T Standards Across EXAMSBABA.COM</p>
          <div className="mt-8">
            <a href="mailto:exambaba123@gmail.com" className="text-blue-600 font-black uppercase tracking-widest text-[10px] border-b-2 border-blue-600 pb-1 hover:text-blue-800 transition-colors">
              Report Editorial Inaccuracy
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
