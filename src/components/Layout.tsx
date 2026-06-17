import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, User, Globe, Menu, Target, Sparkles, Navigation, X, Home, Zap, Info, Search, Send, MessageCircle, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Footer from './Footer';
import BabaIntelligence from './BabaIntelligence';
import { useAuth } from '../hooks/useAuth';
import BreakingMissionTicker from './BreakingMissionTicker';

export default function Layout() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  const navLinks = [
    { name: t('Home'), path: '/', icon: <Home className="w-4 h-4" /> },
    { name: t('Mission Pulse'), path: '/mission-pulse', icon: <Zap className="w-4 h-4" /> },
    { name: t('Dashboard'), path: '/profile', icon: <User className="w-4 h-4" /> },
    { name: t('Why Us'), path: '/why-choose-us', icon: <Star className="w-4 h-4" /> },
    { name: t('About Us'), path: '/about', icon: <Info className="w-4 h-4" /> },
  ];

  const { user, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50/50 selection:bg-saffron/20 selection:text-saffron-dark overflow-x-hidden">
      {/* SCANLINE OVERLAY FOR TACTICAL FEEL */}
      <div className="fixed inset-0 pointer-events-none z-[100] scanlines opacity-[0.03]" />
      
      {/* AMBIENT ORBS FOR DEPTH */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-saffron/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-green/5 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] right-[10%] w-[20%] h-[20%] bg-navy/5 rounded-full blur-[80px]" />
      </div>

      {/* Universal Tricolour Master Bar */}
      <div className="fixed top-0 left-0 right-0 z-[110] tricolour-bar shadow-sm">
        <div />
        <div />
        <div />
      </div>

      <BreakingMissionTicker />

      {/* Premium Floating Header */}
      {location.pathname !== '/mission-pulse' && (
        <div className="fixed top-8 left-0 right-0 z-[90] transition-all duration-300 flex justify-center pointer-events-none">
          <motion.header 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass-panel-heavy rounded-b-2xl sm:rounded-b-[2rem] w-full pointer-events-auto transition-all duration-300 shadow-premium border-white/60"
          >
            <div className="max-w-[2400px] mx-auto px-4 sm:px-12 h-16 sm:h-24 flex items-center justify-between gap-4">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-navy rounded-2xl flex items-center justify-center shadow-xl shadow-navy/30 group-hover:scale-110 transition-transform duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-saffron/20 to-green/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Target className="w-6 h-6 sm:w-7 sm:h-7 text-saffron relative z-10" />
                </div>
                <div className="flex flex-col bg-navy py-1.5 px-4 rounded-xl shadow-2xl border border-white/5">
                  <span className="text-[0.75rem] sm:text-[0.95rem] font-black text-saffron uppercase tracking-tight leading-none mb-0.5">
                    EXAMSBABA.COM
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[0.45rem] sm:text-[0.55rem] font-bold text-white uppercase tracking-[0.2em] leading-none whitespace-nowrap">
                      Intelligence Hub
                    </span>
                    <span className="text-[0.35rem] sm:text-[0.45rem] font-black text-green uppercase tracking-tighter leading-none border-l border-white/10 pl-3">
                      EXAMSBABA.COM
                    </span>
                  </div>
                </div>
              </Link>

              <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path}
                    className={`px-4 xl:px-5 py-2.5 rounded-xl text-[0.7rem] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${location.pathname === link.path ? 'bg-navy text-white shadow-xl shadow-navy/20 scale-105' : 'text-navy hover:bg-slate-100'}`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                <div className="hidden sm:flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl border border-slate-200/40 shadow-inner">
                  <button 
                    onClick={toggleLang} 
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-2 transition-all duration-500 font-black text-[0.55rem] tracking-tighter ${i18n.language === 'hi' ? 'bg-navy text-white shadow-lg' : 'text-slate-400 hover:text-navy'}`}
                  >
                    हि
                  </button>
                  <button 
                    onClick={toggleLang} 
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-2 transition-all duration-500 font-black text-[0.55rem] tracking-tighter ${i18n.language === 'en' ? 'bg-navy text-white shadow-lg' : 'text-slate-400 hover:text-navy'}`}
                  >
                    EN
                  </button>
                </div>
                
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button onClick={() => navigate('/profile')} className="h-9 sm:h-11 px-3 sm:px-5 rounded-xl sm:rounded-2xl flex items-center gap-2 text-navy hover:bg-white hover:shadow-xl transition-all duration-500 font-bold text-[0.65rem] sm:text-[0.7rem] uppercase tracking-widest bg-white border border-slate-100 shadow-sm">
                    <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-saffron" />
                    <span className="hidden sm:inline">{t('Intel Desk')}</span>
                  </button>
                  <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)} 
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center text-navy hover:bg-white hover:shadow-xl transition-all duration-500 lg:hidden bg-white border border-slate-100"
                  >
                    {isMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* MOBILE OVERLAY MENU */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute top-[4.5rem] right-2 left-2 glass-panel-heavy rounded-[2rem] shadow-[0_30px_70px_rgba(0,0,0,0.15)] border border-white/80 py-4 px-4 flex flex-col gap-1 z-[100] lg:hidden"
                >
                  {navLinks.map((link) => (
                    <button 
                      key={link.name}
                      onClick={() => { navigate(link.path); setIsMenuOpen(false); }}
                      className={`flex items-center gap-4 px-5 py-3.5 text-[0.75rem] font-bold rounded-xl transition-all duration-300 uppercase tracking-widest w-full text-left ${location.pathname === link.path ? 'bg-navy text-white shadow-xl shadow-navy/20' : 'text-navy hover:bg-slate-50'}`}
                    >
                      <span className={`p-2 rounded-lg ${location.pathname === link.path ? 'bg-white/10 text-white' : 'bg-slate-100 text-navy'}`}>{link.icon}</span>
                      {link.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        </div>
      )}

      <main className="flex-grow w-full 3xl:max-w-[3400px] mx-auto py-8 md:py-12 overflow-x-hidden">
        <Outlet />
      </main>

      {location.pathname !== '/mission-pulse' && <Footer />}

      {/* MISSION CONTROL: BABA INTELLIGENCE (B.I.) */}
      {location.pathname !== '/mission-pulse' && 
       !location.pathname.match(/^\/(job|admit-card|result|board-result)\//) && 
       <BabaIntelligence />}
    </div>
  );
}
