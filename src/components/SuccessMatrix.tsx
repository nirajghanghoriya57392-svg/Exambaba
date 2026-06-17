import React from 'react';
import { Users, CheckCircle2, ShieldCheck, Globe2 } from 'lucide-react';

const stats = [
  { label: 'Active Missions', value: '1.2k+', icon: Globe2, color: 'text-saffron' },
  { label: 'Successful Selections', value: '45k+', icon: CheckCircle2, color: 'text-green' },
  { label: 'Verified Sources', value: '100%', icon: ShieldCheck, color: 'text-blue-500' },
  { label: 'Daily Students', value: '250k+', icon: Users, color: 'text-purple-500' },
];

const SuccessMatrix: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-12 border-y border-navy/5">
      {stats.map((stat, idx) => (
        <div key={idx} className="relative group p-6 rounded-3xl bg-white hover:bg-navy transition-all duration-500 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 overflow-hidden">
          {/* Subtle Background Icon */}
          <stat.icon className="absolute -right-4 -bottom-4 w-24 h-24 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity" />
          
          <div className="relative z-10 flex flex-col gap-2">
            <div className={`p-2 w-fit rounded-xl bg-slate-50 group-hover:bg-white/10 ${stat.color} transition-colors`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tighter text-navy group-hover:text-white transition-colors">
                {stat.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white/60 transition-colors">
                {stat.label}
              </div>
            </div>
          </div>
          
          {/* Hover Glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-saffron to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      ))}
    </div>
  );
};
export default SuccessMatrix;