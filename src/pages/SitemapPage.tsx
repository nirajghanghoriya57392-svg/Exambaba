import { Link } from 'react-router-dom';
import { Home, Zap, Bell, Trophy, Globe, Info, Mail, Shield, FileText, LayoutGrid } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function SitemapPage() {
  const sections = [
    {
      title: "Core Intelligence",
      links: [
        { name: "Home Dashboard", path: "/", icon: Home },
        { name: "Live Vacancies", path: "/all-vacancies", icon: Zap },
        { name: "Admit Card Intel", path: "/all-admit-cards", icon: Bell },
        { name: "Merit Authority Sync", path: "/all-results", icon: Trophy },
        { name: "Board Exam Result", path: "/board-results", icon: Globe },
        { name: "Mission Pulse", path: "/mission-pulse", icon: LayoutGrid },
      ]
    },
    {
      title: "Company & Authority",
      links: [
        { name: "About Us", path: "/about", icon: Info },
        { name: "Contact Intelligence", path: "/contact", icon: Mail },
        { name: "Mission Control (Profile)", path: "/profile", icon: LayoutGrid },
      ]
    },
    {
      title: "Legal & Compliance",
      links: [
        { name: "Privacy Policy", path: "/privacy", icon: Shield },
        { name: "Terms of Service", path: "/terms", icon: FileText },
        { name: "Disclaimer", path: "/disclaimer", icon: Shield },
        { name: "Editorial Policy", path: "/editorial-policy", icon: FileText },
      ]
    }
  ];

  return (
    <div className="pt-24 px-6 max-w-5xl mx-auto pb-32">
      <Helmet>
        <title>Sitemap | EXAMSBABA.COM</title>
        <meta name="description" content="Official sitemap for EXAMSBABA.COM. Explore all mission intelligence nodes, recruitment vacancies, admit cards, and results." />
      </Helmet>

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-navy uppercase tracking-tight mb-4">Mission Directory</h1>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Full Intelligence Architecture Sitemap</p>
        <div className="h-1 w-12 bg-saffron mx-auto mt-4"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {sections.map((section) => (
          <div key={section.title} className="space-y-8">
            <h3 className="text-lg font-black text-navy uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-4">
              <span className="w-2 h-2 bg-saffron rounded-full"></span>
              {section.title}
            </h3>
            <ul className="space-y-4">
              {section.links.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center gap-3 text-slate-600 hover:text-navy transition-all"
                  >
                    <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-navy group-hover:text-white transition-all">
                      <link.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold tracking-tight">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
