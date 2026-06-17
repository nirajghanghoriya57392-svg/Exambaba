import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SuccessMatrix from "./SuccessMatrix";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-navy py-12 px-6">
      <div className="max-w-[2400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-white border-b border-white/5 pb-12 px-4 sm:px-12">
        <div className="col-span-1 md:col-span-1">
          <h4 className="font-black text-saffron mb-6 uppercase tracking-widest text-sm">EXAMSBABA.COM</h4>
          <p className="text-slate-400 text-xs leading-relaxed font-medium mb-6">
            India's premier Selection Intelligence platform. We provide 100% verified government job missions, latest Sarkari Results, Admit Cards, and Board Exam updates with E-E-A-T compliance.
          </p>
          <div className="flex gap-4">
            {/* Social Icons could go here */}
          </div>
        </div>
        <div>
          <h4 className="font-black text-saffron mb-6 uppercase tracking-widest text-sm">{t('Intelligence Hub')}</h4>
          <ul className="space-y-3 text-xs font-bold text-slate-300 uppercase tracking-tighter">
            <li><Link to="/about" title="Learn more about EXAMSBABA.COM">{t('About Us')}</Link></li>
            <li><Link to="/why-choose-us" title="Why EXAMSBABA is the best for selection">{t('Why Choose Us')}</Link></li>
            <li><Link to="/contact" title="Get in touch with our expert team">{t('Contact')}</Link></li>
            <li><Link to="/editorial-policy" title="Our strict E-E-A-T compliant editorial guidelines">{t('Editorial Policy')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-saffron mb-6 uppercase tracking-widest text-sm">{t('Mission Resources')}</h4>
          <ul className="space-y-3 text-xs font-bold text-slate-300 uppercase tracking-tighter">
            <li><Link to="/all-vacancies" title="Latest Government Job Alerts 2025">{t('Latest Jobs')}</Link></li>
            <li><Link to="/all-results" title="Check Latest Sarkari Results Online">{t('Sarkari Result')}</Link></li>
            <li><Link to="/all-admit-cards" title="Download Exam Admit Cards & Hall Tickets">{t('Admit Cards')}</Link></li>
            <li><Link to="/board-results" title="UP Board, CBSE, and State Board Results Intelligence" className="text-saffron-light font-black">{t('Board Results')}</Link></li>
            <li><Link to="/sitemap" title="Navigate all platform sectors">{t('Sitemap')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-saffron mb-6 uppercase tracking-widest text-sm">{t('Stay Connected')}</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Join 50,000+ Success Missions</p>
          <div className="flex flex-col gap-3">
              <a 
                href="https://whatsapp.com/channel/examsbaba_official" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Join EXAMSBABA WhatsApp Channel for Instant Alerts"
                className="bg-[#25D366] text-white px-5 py-3 rounded-2xl flex items-center justify-center gap-3 font-black text-[0.65rem] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                WhatsApp Channel
              </a>
              <a 
                href="https://t.me/examsbaba_official" 
                target="_blank" 
                rel="noopener noreferrer"
                title="Join EXAMSBABA Telegram Group for Mission Intelligence"
                className="bg-[#0088cc] text-white px-5 py-3 rounded-2xl flex items-center justify-center gap-3 font-black text-[0.65rem] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-sky-500/20 active:scale-95"
              >
                Telegram Hub
              </a>
            </div>
        </div>
      </div>

      <SuccessMatrix />

      {/* SEO KEYWORD HUB */}
      <div className="max-w-[2400px] mx-auto py-8 border-b border-white/5 px-4 sm:px-12">
        <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center opacity-40 hover:opacity-100 transition-opacity">
          {['Sarkari Result 2025', 'Latest Jobs 2025', 'UP Board Result', 'SSC CGL Notification', 'Banking Careers', 'UPSC Prelims Intelligence', 'Admit Card Download', 'Answer Key Updates'].map((keyword) => (
            <span key={keyword} className="text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-default hover:text-saffron">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[2400px] mx-auto mt-12 flex flex-col md:flex-row items-center justify-between gap-6 px-4 sm:px-12">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} <span className="text-white">EXAMSBABA.COM</span> — Premier Selection Intelligence Portal.
          </div>
          <p className="text-[8px] text-slate-600 font-medium uppercase tracking-widest max-w-md text-center md:text-left">
            Disclaimer: EXAMSBABA.COM is an independent career intelligence platform and is not affiliated with any government organization. All information is curated for educational and guidance purposes.
          </p>
        </div>
        <div className="flex gap-8 text-[10px] font-black text-slate-500 uppercase tracking-widest">
          <Link to="/privacy" title="User Data Protection Policy" className="hover:text-white transition-colors">Privacy</Link>
          <Link to="/cookie-policy" title="Cookie Usage & Transparency" className="hover:text-white transition-colors">Cookies</Link>
          <Link to="/terms" title="Mission Engagement Terms" className="hover:text-white transition-colors">Terms</Link>
          <Link to="/disclaimer" title="Official Information Disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
          <Link to="/admin" title="System Administration Dashboard" className="hover:text-saffron transition-colors text-saffron/50">Admin Panel</Link>
        </div>
      </div>
    </footer>
  );
}
