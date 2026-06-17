import { Send, MapPin, Mail, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto pb-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 mb-6 border border-emerald-200">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[0.6rem] font-black uppercase tracking-widest">Secure Communication Channel</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-black text-navy mb-6 tracking-tighter uppercase">Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron to-emerald-600">Touch</span></h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
          Have a question about a mission, need to report an error, or want to collaborate? Our intelligence team is ready to assist.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-12 bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100">
        
        {/* Contact Info Side */}
        <div className="lg:col-span-2 bg-navy p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Aesthetic Orbs */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-saffron/20 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-5 h-5 text-saffron" />
              <h3 className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-saffron">Headquarters</h3>
            </div>
            <h3 className="text-3xl font-black mb-8 leading-tight uppercase tracking-tight">Intelligence Dispatch Hub</h3>
            <p className="text-slate-400 mb-12 leading-relaxed font-medium">
              We aim to respond to all inquiries within 24-48 business hours. For urgent dispute resolutions, please mark your subject as "URGENT".
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                  <Mail className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <h4 className="text-[0.6rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Direct Line</h4>
                  <p className="text-xl font-black tracking-tight">exambaba123@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                  <MapPin className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-[0.6rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Base of Operations</h4>
                  <p className="text-xl font-black tracking-tight uppercase">EXAMSBABA HQ<br/>India</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                  <Clock className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <h4 className="text-[0.6rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Active Hours</h4>
                  <p className="text-xl font-black tracking-tight">MON-SAT: 09:00 - 18:00 IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-12 border-t border-white/5 mt-12">
            <p className="text-[0.65rem] font-black uppercase tracking-[0.3em] text-slate-500">Official Portal</p>
            <p className="text-sm font-black text-saffron mt-1 tracking-widest">EXAMSBABA.COM</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:col-span-3 p-12 lg:p-16">
          <h3 className="text-3xl font-black text-navy mb-8 uppercase tracking-tight">Send a Dispatch</h3>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Operator Name</label>
                <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-saffron/10 focus:border-saffron transition-all font-bold placeholder:text-slate-300" placeholder="Your Full Name" />
              </div>
              <div>
                <label className="block text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Target Email</label>
                <input type="email" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-saffron/10 focus:border-saffron transition-all font-bold placeholder:text-slate-300" placeholder="your@email.com" />
              </div>
            </div>

            <div>
              <label className="block text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Intelligence Subject</label>
              <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-saffron/10 focus:border-saffron transition-all font-black appearance-none">
                <option>General Inquiry</option>
                <option>Report Mission Error</option>
                <option>Strategic Partnership</option>
                <option>Legal / Dispute</option>
              </select>
            </div>

            <div>
              <label className="block text-[0.65rem] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Mission Details</label>
              <textarea rows={5} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-saffron/10 focus:border-saffron transition-all font-medium placeholder:text-slate-300 resize-none" placeholder="Provide detailed information regarding your request..."></textarea>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button" 
              className="bg-navy text-white font-black uppercase tracking-[0.4em] w-full py-6 rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-navy/20 flex items-center justify-center gap-3 group"
            >
              Initiate Dispatch 
              <Send className="w-5 h-5 text-saffron group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </form>
        </div>

      </div>
    </div>
  );
}

