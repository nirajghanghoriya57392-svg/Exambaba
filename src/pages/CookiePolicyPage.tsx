import { Cookie, ShieldCheck, Lock, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function CookiePolicyPage() {
  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <div className="w-20 h-20 bg-saffron/10 rounded-[32px] flex items-center justify-center mx-auto mb-6 text-saffron">
          <Cookie className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-navy mb-4 uppercase tracking-tighter">Cookie Policy</h1>
        <p className="text-lg text-slate-500 font-medium uppercase tracking-widest text-[10px]">
          TRANSPARENCY & USER DATA PROTECTION • EXAMSBABA.COM
        </p>
      </motion.div>

      <div className="space-y-12">
        <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-navy text-white rounded-xl flex items-center justify-center">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-navy uppercase">What are Cookies?</h2>
          </div>
          <p className="text-slate-600 leading-relaxed font-medium">
            Cookies are small text files that are stored on your device when you visit EXAMSBABA.COM. They help us provide a better experience, remember your preferences (like language settings), and analyze how our platform is used.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-navy uppercase mb-3">Essential Cookies</h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              These are required for the website to function. They allow you to stay logged into your Intel Desk and save job missions.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-navy uppercase mb-3">Analytics Cookies</h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              We use these to understand how many students visit us and which job sectors are most popular, helping us improve our coverage.
            </p>
          </div>
        </div>

        <section className="bg-navy p-10 rounded-[3rem] text-white">
          <h2 className="text-xl font-black uppercase mb-6 flex items-center gap-3 text-saffron">
            <ShieldCheck className="w-6 h-6" />
            Your Choices
          </h2>
          <p className="text-slate-300 leading-relaxed mb-6 text-sm">
            You can choose to disable cookies through your browser settings. However, please note that some features of EXAMSBABA.COM (like saving jobs or accessing your dashboard) may not function correctly without them.
          </p>
          <div className="pt-6 border-t border-white/10 text-[10px] uppercase tracking-widest font-bold text-white/40">
            Last Updated: April 2026 • EXAMSBABA Compliance Team
          </div>
        </section>
      </div>
    </div>
  );
}
