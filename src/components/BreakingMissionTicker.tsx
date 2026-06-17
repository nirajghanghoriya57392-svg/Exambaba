import React from 'react';
import { Zap, Bell, Flame, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const missionUpdates = [
  { id: 1, text: "UPSC Civil Services 2025 Notification Released - Apply Now!", tag: "URGENT" },
  { id: 2, text: "SSC CGL Tier II Results Declared - Check Merit List", tag: "NEW" },
  { id: 3, text: "Railway RRB NTPC Phase 1 Exam Dates Announced", tag: "ALERT" },
  { id: 4, text: "UP Police Constable Answer Key Out - Raise Objections", tag: "LIVE" },
  { id: 5, text: "IBPS PO 2025 Mains Admit Card Available Download", tag: "HOT" },
];

const BreakingMissionTicker: React.FC = () => {
  return (
    <div className="bg-navy border-y border-white/10 overflow-hidden relative group h-12 flex items-center">
      {/* 1. TACTICAL LABEL */}
      <div className="absolute left-0 top-0 bottom-0 z-20 flex items-center px-6 bg-gradient-to-r from-saffron to-saffron-dark text-white font-black italic tracking-tighter text-xs shadow-[10px_0_30px_rgba(0,0,0,0.5)] skew-x-[-12deg] -ml-2">
        <div className="flex items-center gap-2 skew-x-[12deg]">
          <Zap className="w-3.5 h-3.5 animate-pulse" />
          <span className="whitespace-nowrap">MISSION UPDATES</span>
        </div>
      </div>

      {/* 2. THE MARQUEE ENGINE */}
      <div className="flex whitespace-nowrap animate-marquee group-hover:pause-animation pl-48">
        {[...missionUpdates, ...missionUpdates].map((update, idx) => (
          <div key={`${update.id}-${idx}`} className="flex items-center gap-6 px-8 border-r border-white/5">
            <span className={`px-2 py-0.5 rounded-sm text-[9px] font-black tracking-widest ${
              update.tag === 'URGENT' ? 'bg-red-500 text-white' : 
              update.tag === 'NEW' ? 'bg-green-500 text-white' : 
              'bg-blue-500 text-white'
            }`}>
              {update.tag}
            </span>
            <Link 
              to="/latest-jobs" 
              className="text-white/80 hover:text-saffron transition-colors text-xs font-medium tracking-tight flex items-center gap-2"
            >
              {update.text}
              <Target className="w-3 h-3 opacity-30" />
            </Link>
          </div>
        ))}
      </div>

      {/* 3. GRADIENT OVERLAYS */}
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />
    </div>
  );
};

export default BreakingMissionTicker;