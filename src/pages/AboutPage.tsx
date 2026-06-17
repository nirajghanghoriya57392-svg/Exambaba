import { GraduationCap, Target, Shield, Users, Sparkles, Award, Globe, Fingerprint, Zap, Search, ShieldCheck, Activity } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
  };

  return (
    <div className="min-h-screen bg-slate-50/30 pt-28 pb-20 px-6">
      <Helmet>
        <title>The Intelligence Dossier | EXAMSBABA.COM</title>
        <meta name="description" content="Inside the core of EXAMSBABA.COM - India's premium job intelligence network. Founded by selection experts for serious aspirants." />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        {/* SECTION 01: THE HERO (COMMAND CENTER) */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative mb-32"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-gradient-to-b from-saffron/10 via-white to-transparent blur-[120px] pointer-events-none opacity-50" />
          
          <motion.div variants={itemVariants} className="text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-saffron/30 backdrop-blur-md shadow-sm mb-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron"></span>
              </span>
              <span className="text-[0.65rem] font-black text-navy uppercase tracking-[0.4em]">Operational Intelligence</span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black text-navy leading-[0.85] tracking-tighter uppercase mb-10">
              Precision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-navy to-green">Intelligence</span> <br />
              For The Elite.
            </h1>

            <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12">
              EXAMSBABA.COM isn't just a portal; it's a <span className="text-navy font-bold">Tactical Command Center</span>. We dissect every government notification with surgical precision to give you the ultimate edge in the race for public service.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 rounded-2xl bg-navy text-white text-[0.7rem] font-black uppercase tracking-widest flex items-center gap-3 border border-white/10 shadow-2xl">
                <Shield className="w-4 h-4 text-saffron" /> 100% Verified
              </div>
              <div className="px-6 py-3 rounded-2xl bg-white text-navy text-[0.7rem] font-black uppercase tracking-widest flex items-center gap-3 border border-slate-200 shadow-xl">
                <Activity className="w-4 h-4 text-green" /> Real-time Sync
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* SECTION 02: THE FOUNDER (STRATEGIC ASSET) */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative mb-32"
        >
          <div className="scanner-effect holographic-glass rounded-[4rem] border border-white/40 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)]">
            <div className="flex flex-col lg:flex-row">
              {/* Image Side - Dossier Profile */}
              <div className="lg:w-2/5 relative min-h-[500px] bg-navy overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-transparent z-10" />
                <div className="absolute top-0 right-0 p-8 z-20">
                  <Fingerprint className="w-24 h-24 text-white/5" />
                </div>
                
                <div className="relative z-20 h-full flex flex-col items-center justify-center p-12 text-center">
                  <div className="relative mb-8 group">
                    <div className="absolute -inset-4 bg-gradient-to-tr from-saffron via-white to-green rounded-[3rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                    <div className="w-48 h-48 bg-slate-900 rounded-[2.5rem] border-2 border-white/20 flex items-center justify-center overflow-hidden relative rotate-3 group-hover:rotate-0 transition-all duration-700">
                      <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-saffron to-white">NG</span>
                      <div className="scanning-beam" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">Dr. Niraj Ghanghoriya</h2>
                    <p className="text-saffron font-black text-[0.65rem] uppercase tracking-[0.4em]">Founder & Chief Strategist</p>
                  </div>

                  <div className="mt-12 flex flex-col gap-3 w-full">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                      <span className="text-[0.6rem] font-bold text-white/50 uppercase tracking-widest">Experience</span>
                      <span className="text-xs font-black text-white uppercase">4+ Years Prep Expert</span>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                      <span className="text-[0.6rem] font-bold text-white/50 uppercase tracking-widest">Focus</span>
                      <span className="text-xs font-black text-white uppercase">Data Fidelity</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Side - The Vision */}
              <div className="lg:w-3/5 p-12 lg:p-24 relative bg-white">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                  <Globe className="w-64 h-64 text-navy" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-[2px] bg-saffron" />
                    <span className="text-[0.65rem] font-black text-navy uppercase tracking-[0.4em]">Project: Origin</span>
                  </div>

                  <div className="space-y-8 text-slate-600">
                    <p className="text-xl font-medium leading-relaxed">
                      "I spent four years embedded in the Indian competitive exam ecosystem. What I found was a systemic failure: aspirants drowning in <span className="text-navy font-bold">unstructured noise</span> while missing out on <span className="text-navy font-bold">mission-critical opportunities</span>."
                    </p>
                    <p className="text-lg leading-relaxed">
                      EXAMSBABA.COM was born from a singular obsession: <span className="text-saffron font-black uppercase">Clarity</span>. We treat every job notification like a high-stakes mission briefing. Our goal is to transform complex government data into actionable selection intelligence.
                    </p>
                  </div>

                  <div className="mt-16 pt-10 border-t border-slate-100 flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-saffron/10 flex items-center justify-center">
                      <Award className="w-8 h-8 text-saffron" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-navy uppercase tracking-tight">The Promise</h4>
                      <p className="text-xs text-slate-500 font-medium">Zero Hallucination. 100% Fact-Checked. Aspirant-First UI.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 03: STRATEGIC PILLARS (THE BENTO GRID) */}
        <section className="mb-32">
          <div className="text-center mb-20">
            <h3 className="text-4xl font-black text-navy uppercase tracking-tighter mb-4">Tactical Pillars</h3>
            <p className="text-[0.65rem] font-bold text-slate-400 uppercase tracking-[0.3em]">Built for the modern selection athlete</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Factual Supremacy",
                desc: "Every data point is cross-verified across multiple official gazettes. No rumors, only confirmed intel.",
                icon: <ShieldCheck className="w-8 h-8" />,
                color: "bg-orange-500",
                shadow: "shadow-orange-500/20"
              },
              {
                title: "Logic Stitching",
                desc: "Our AI extracts hidden nuances from PDFs—eligibility, merit calculation, and reservation logic—into structured tables.",
                icon: <Zap className="w-8 h-8" />,
                color: "bg-navy",
                shadow: "shadow-navy/20"
              },
              {
                title: "Aspirant-First UX",
                desc: "Designed to reduce cognitive load. A clean, distraction-free environment to keep your focus on the goal.",
                icon: <Users className="w-8 h-8" />,
                color: "bg-green",
                shadow: "shadow-green/20"
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bento-card group p-10"
              >
                <div className={`w-16 h-16 ${pillar.color} text-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl ${pillar.shadow} group-hover:scale-110 transition-transform duration-500`}>
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-black text-navy uppercase tracking-tight mb-4">{pillar.title}</h4>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{pillar.desc}</p>
                <div className="mt-8 h-[2px] w-12 bg-slate-100 group-hover:w-full transition-all duration-700 group-hover:bg-gradient-to-r from-saffron via-navy to-green" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 04: THE VISION (PREMIUM PANEL) */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-navy rounded-[4rem] p-12 md:p-24 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Sparkles className="w-64 h-64 text-saffron" />
            </div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-green/10 rounded-full blur-[120px]" />

            <div className="relative z-10 max-w-4xl">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10 mb-10">
                <Globe className="w-5 h-5 text-saffron" />
                <span className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-saffron">Global Vision 2030</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] mb-10">
                Building India's Most <span className="text-saffron">Trusted</span> <br />
                <span className="text-white">Selection Engine.</span>
              </h2>

              <p className="text-xl text-slate-400 font-medium leading-relaxed mb-12">
                Our vision is to empower every aspirant in India with high-fidelity, actionable intelligence, turning the dream of public service into a structured, achievable mission.
              </p>

              <button className="px-12 py-5 rounded-2xl bg-saffron text-white font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-saffron/40 hover:scale-105 active:scale-95 transition-all">
                Join The Mission
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
