import { 
  ShieldCheck, 
  Zap, 
  Globe, 
  Cpu, 
  Rocket, 
  ArrowRight,
  Sparkles,
  Layers,
  Users,
  Activity,
  Fingerprint,
  Trophy,
  Target,
  BarChart3,
  Shield,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function WhyChooseUsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-28 pb-20 px-6">
      <Helmet>
        <title>Selection Intelligence Protocol | Why EXAMSBABA.COM</title>
        <meta name="description" content="Discover the science of selection intelligence. Why over 5,00,000 aspirants trust EXAMSBABA.COM for India's most accurate government job data." />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        {/* HERO SECTION - TACTICAL BRIEFING */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center mb-32 relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20 z-0">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-saffron rounded-full blur-[150px]" />
            <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-green rounded-full blur-[150px]" />
          </div>

          <div className="relative z-10">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-saffron/20 backdrop-blur-md mb-10 shadow-sm">
              <Sparkles className="w-4 h-4 text-saffron" />
              <span className="text-[0.6rem] font-black text-navy uppercase tracking-[0.4em]">The New Selection Standard</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl font-black text-navy leading-[0.8] tracking-tighter uppercase mb-12">
              Beyond Just <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-navy to-green">Alerts.</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-xl text-slate-500 font-medium leading-relaxed mb-16">
              In a world of noise, we provide <span className="text-navy font-bold">High-Fidelity Intelligence</span>. Our platform is engineered to turn the chaotic pursuit of government jobs into a structured mission for success.
            </motion.p>

            {/* QUICK STAT FEED */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { label: 'Data Fidelity', value: '100%', icon: <ShieldCheck className="w-4 h-4" /> },
                { label: 'AI Inference', value: '< 1s', icon: <Zap className="w-4 h-4" /> },
                { label: 'Verified Missions', value: '5K+', icon: <Target className="w-4 h-4" /> },
                { label: 'Active Users', value: '500K+', icon: <Users className="w-4 h-4" /> }
              ].map((stat, i) => (
                <div key={i} className="glass-card p-6 rounded-3xl border border-white/60 shadow-sm group hover:border-saffron/30 transition-all duration-500">
                  <div className="flex justify-center mb-3 text-saffron group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-black text-navy mb-1">{stat.value}</div>
                  <div className="text-[0.55rem] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION 01: THE SELECTION STACK (BENTO GRID) */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black text-navy uppercase tracking-tighter mb-4">Our Technology Stack</h2>
              <p className="text-slate-500 font-medium">World-class infrastructure designed for zero-latency intelligence delivery.</p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-slate-200 mb-4 mx-8" />
            <div className="text-[0.65rem] font-bold text-navy uppercase tracking-widest bg-white px-4 py-2 rounded-xl border border-slate-100">Protocol: V-CORE</div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                name: 'Groq LPU™ Engine', 
                desc: 'Sub-second text extraction and mission parsing using the world\'s fastest AI inference.',
                icon: <Zap className="w-6 h-6" />,
                color: 'text-saffron',
                bg: 'bg-saffron/5'
              },
              { 
                name: 'Gemini 1.5 Pro', 
                desc: 'Multimodal vision for 100% accurate extraction from complex government gazettes.',
                icon: <Cpu className="w-6 h-6" />,
                color: 'text-blue-600',
                bg: 'bg-blue-50'
              },
              { 
                name: 'Edge Deployment', 
                desc: 'Firebase App Hosting infrastructure ensuring 99.9% uptime during peak result surges.',
                icon: <Globe className="w-6 h-6" />,
                color: 'text-green',
                bg: 'bg-green/5'
              },
              { 
                name: 'Vision Bridge', 
                desc: 'Automated JSON-LD schema integration for priority indexing on Google Search.',
                icon: <Search className="w-6 h-6" />,
                color: 'text-purple-600',
                bg: 'bg-purple-50'
              }
            ].map((tech, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="bento-card p-10 group"
              >
                <div className={`w-14 h-14 ${tech.bg} ${tech.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  {tech.icon}
                </div>
                <h4 className="text-lg font-black text-navy uppercase tracking-tight mb-4">{tech.name}</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{tech.desc}</p>
                <div className="mt-8 h-[2px] w-12 bg-slate-100 group-hover:w-full transition-all duration-700 group-hover:bg-navy" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 02: THE E-E-A-T FRAMEWORK (HEAVY PANEL) */}
        <section className="mb-32 relative">
          <div className="absolute inset-0 bg-navy rounded-[4rem] -rotate-1 z-0 shadow-2xl" />
          <div className="relative z-10 glass-panel-heavy rounded-[4rem] p-12 md:p-24 overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <ShieldCheck className="w-96 h-96 text-navy" />
            </div>

            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy/5 text-navy rounded-lg text-[0.6rem] font-black uppercase tracking-[0.2em] mb-8">
                  <Fingerprint className="w-4 h-4 text-saffron" /> Verification Protocol
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-navy uppercase tracking-tighter leading-none mb-8">
                  The <span className="text-saffron">DNA</span> of Trust.
                </h2>
                <p className="text-lg text-slate-500 font-medium leading-relaxed mb-12">
                  We don't just "post jobs". We apply the <span className="text-navy font-bold">E-E-A-T Framework</span> (Experience, Expertise, Authoritativeness, and Trustworthiness) to every piece of data.
                </p>
                
                <div className="space-y-6">
                  {[
                    { title: 'Zero Hallucination Policy', detail: 'Every mission is verified across multiple official sources before publication.' },
                    { title: 'Logic Stitching AI', detail: 'Our proprietary pipeline parses eligibility and merit rules into structured logic.' },
                    { title: 'Aspirant-Centric UI', detail: 'No distractions. No hidden costs. Just the intelligence you need to win.' }
                  ].map((point, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <div className="w-6 h-6 rounded-full bg-saffron/10 flex-shrink-0 mt-1 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-saffron" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-navy uppercase tracking-tight mb-1">{point.title}</h4>
                        <p className="text-xs text-slate-500 font-medium">{point.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 shadow-inner">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                      <Activity className="w-6 h-6 text-green" />
                    </div>
                    <div>
                      <h5 className="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">System Health</h5>
                      <p className="text-sm font-black text-navy">Operational (100%)</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[0.6rem] font-bold uppercase tracking-widest text-slate-400">
                        <span>Data Accuracy</span>
                        <span>100%</span>
                      </div>
                      <div className="meter-bar"><div className="meter-fill w-full" /></div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[0.6rem] font-bold uppercase tracking-widest text-slate-400">
                        <span>Source Verification</span>
                        <span>99.9%</span>
                      </div>
                      <div className="meter-bar"><div className="meter-fill w-[99.9%]" /></div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[0.6rem] font-bold uppercase tracking-widest text-slate-400">
                        <span>Inference Latency</span>
                        <span>{`< 100ms`}</span>
                      </div>
                      <div className="meter-bar"><div className="meter-fill w-[95%]" /></div>
                    </div>
                  </div>

                  <div className="mt-10 p-6 bg-white rounded-2xl border border-slate-100 flex items-center gap-4">
                    <Trophy className="w-10 h-10 text-saffron" />
                    <p className="text-[0.65rem] font-bold text-slate-500 leading-tight italic">
                      "EXAMSBABA.COM is the only platform in India that provides a structured dossier for every government job mission."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: MISSION CONTROL CALL TO ACTION */}
        <section className="relative">
          <div className="bg-gradient-to-br from-navy via-navy to-indigo-950 rounded-[4rem] p-12 md:p-24 text-center text-white overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.1),transparent_50%)]" />
            <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(22,163,74,0.1),transparent_50%)]" />
            
            <div className="relative z-10">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.85]">Join the <br/>Selection <span className="text-saffron">Elite</span></h2>
                <p className="text-xl text-slate-300 font-medium mb-12 max-w-2xl mx-auto">
                  Stop searching. Start selecting. Join over <span className="text-white font-black underline decoration-saffron decoration-4 underline-offset-8">5,00,000+ aspirants</span> who have upgraded to EXAMSBABA Intelligence.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Link to="/profile" className="w-full sm:w-auto bg-saffron text-navy px-14 py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-saffron/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3">
                    Deploy Mission <ArrowRight className="w-5 h-5" />
                  </Link>
                  <button className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/20 text-white px-14 py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
                    Core Intelligence
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
