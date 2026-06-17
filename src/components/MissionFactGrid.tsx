import React from 'react';
import { LucideIcon, ChevronRight, ShieldCheck, Clock, Award, Target, Zap, IndianRupee, Info, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { safeRender } from '../lib/utils';

export interface MissionFact {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  status?: 'success' | 'warning' | 'info' | 'danger' | 'neutral';
}

interface MissionFactGridProps {
  facts: MissionFact[];
  layout?: 'table' | 'dashboard';
}

export const MissionFactGrid: React.FC<MissionFactGridProps> = ({ facts, layout = 'dashboard' }) => {
  if (!facts || facts.length === 0) return null;

  return (
    <div className="space-y-12">
      {/* Header with tactical feel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center shadow-2xl shadow-navy/30 relative overflow-hidden group border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-saffron/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Search className="text-white relative z-10" size={26} />
            <div className="scanning-beam" />
            <div className="absolute top-0 left-0 w-full h-full border-2 border-saffron/20 rounded-2xl animate-pulse" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-navy tracking-tighter leading-none mb-1.5 uppercase italic">
              Mission <span className="text-saffron">Intelligence</span>
            </h3>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-green/10 text-green text-[0.6rem] font-black uppercase tracking-widest border border-green/20">
                <Zap size={10} className="fill-green" /> ACTIVE PROTOCOL
              </span>
              <p className="text-[0.65rem] font-bold text-slate-400 uppercase tracking-[0.2em]">Live Data Stream • EXAMSBABA.COM</p>
            </div>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-3 bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/50 shadow-soft">
           <div className="w-2.5 h-2.5 rounded-full bg-saffron animate-ping" />
           <span className="text-[0.65rem] font-black text-navy tracking-[0.15em] uppercase px-2">Operational Node 2026</span>
        </div>
      </div>

      {layout === 'table' ? (
        /* Table View for Large Screens */
        <div className="hidden lg:block relative group/container">
          {/* Decorative elements */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-saffron/10 rounded-full blur-[100px] opacity-40" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-green/10 rounded-full blur-[100px] opacity-40" />
          
          <div className="overflow-hidden rounded-[3rem] border border-white/60 bg-white/40 backdrop-blur-3xl shadow-premium relative z-10 scanner-effect hover:border-saffron/20 transition-colors duration-500">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white relative">
                  <th className="px-12 py-7 text-[0.7rem] font-black uppercase tracking-[0.4em] border-r border-white/5 w-1/4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-saffron shadow-[0_0_8px_var(--color-saffron)]" />
                      NODE ID
                    </div>
                  </th>
                  <th className="px-12 py-7 text-[0.7rem] font-black uppercase tracking-[0.4em] border-r border-white/5 w-1/3">TECHNICAL PARAMETER</th>
                  <th className="px-12 py-7 text-[0.7rem] font-black uppercase tracking-[0.4em]">OPERATIONAL CONTEXT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/50">
                {facts.map((fact, index) => {
                  const Icon = fact.icon;
                  const statusColors = {
                    success: 'text-green bg-green/5 border-green/10',
                    warning: 'text-saffron bg-saffron/5 border-saffron/10',
                    danger: 'text-red-600 bg-red-50/50 border-red-100',
                    info: 'text-indigo-600 bg-indigo-50/50 border-indigo-100',
                    neutral: 'text-navy bg-navy/5 border-navy/10'
                  };
                  const statusColor = statusColors[fact.status || 'neutral'];

                  return (
                    <motion.tr 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="hover:bg-white/60 transition-all duration-500 group/row"
                    >
                      <td className="px-12 py-9 border-r border-slate-100/50 relative">
                        <div className="absolute left-0 top-0 w-1.5 h-0 bg-gradient-to-b from-saffron to-orange-600 group-hover/row:h-full transition-all duration-700 ease-out" />
                        <div className="flex items-center gap-8">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 shadow-sm transition-all duration-700 group-hover/row:scale-110 group-hover/row:rotate-6 group-hover/row:shadow-xl ${statusColor}`}>
                            <Icon size={24} strokeWidth={2.5} />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.65rem] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">Intelligence Node</span>
                            <span className="text-[0.85rem] font-black text-navy uppercase tracking-[0.2em] group-hover/row:text-saffron transition-colors">{safeRender(fact.label)}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-12 py-9 border-r border-slate-100/50">
                        <div className="flex flex-col">
                          <span className="text-2xl lg:text-3xl font-black text-navy tracking-tighter leading-tight group-hover/row:translate-x-2 transition-transform duration-500">
                            {safeRender(fact.value)}
                          </span>
                          <div className="w-24 h-1.5 bg-slate-100/50 mt-3 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: '100%' }}
                              transition={{ delay: 0.4 + (index * 0.05), duration: 1.2, ease: "circOut" }}
                              className="h-full bg-gradient-to-r from-navy to-navy-light"
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-12 py-9">
                        {fact.subtext ? (
                          <div className="flex items-start gap-5 p-5 rounded-[2rem] bg-white border border-slate-100 group-hover/row:border-saffron/20 group-hover/row:shadow-lg transition-all duration-500">
                            <div className="w-2.5 h-2.5 rounded-full bg-saffron mt-1.5 animate-pulse shadow-[0_0_12px_var(--color-saffron)] shrink-0" />
                            <span className="text-[0.9rem] font-bold text-slate-600 leading-relaxed italic">{safeRender(fact.subtext)}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 opacity-40 group-hover/row:opacity-100 transition-opacity">
                            <ShieldCheck size={16} className="text-green" />
                            <span className="text-[0.65rem] font-black text-navy uppercase tracking-[0.2em]">Protocol Verified</span>
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Dashboard Grid View (Default/Large Screen Grid) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            const colors = {
              success: 'border-green/20 hover:border-green/40 shadow-green/5 bg-green/5',
              warning: 'border-saffron/20 hover:border-saffron/40 shadow-saffron/5 bg-saffron/5',
              danger: 'border-red-500/20 hover:border-red-500/40 shadow-red-500/5 bg-red-500/5',
              info: 'border-blue-500/20 hover:border-blue-500/40 shadow-blue-500/5 bg-blue-500/5',
              neutral: 'border-slate-200 hover:border-navy/20 shadow-slate-200/20 bg-white/50'
            };
            const colorClass = colors[fact.status || 'neutral'];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`group p-8 rounded-[3rem] border-2 backdrop-blur-3xl transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden ${colorClass}`}
              >
                {/* Tactical Corner Brackets */}
                <div className="absolute top-6 left-6 w-3 h-3 border-t-2 border-l-2 border-slate-200 group-hover:border-saffron transition-colors" />
                <div className="absolute top-6 right-6 w-3 h-3 border-t-2 border-r-2 border-slate-200 group-hover:border-saffron transition-colors" />
                <div className="absolute bottom-6 left-6 w-3 h-3 border-b-2 border-l-2 border-slate-200 group-hover:border-saffron transition-colors" />
                <div className="absolute bottom-6 right-6 w-3 h-3 border-b-2 border-r-2 border-slate-200 group-hover:border-saffron transition-colors" />

                {/* Background Large Icon */}
                <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-1000 scale-150 group-hover:scale-[1.7] group-hover:rotate-12 transform-gpu">
                  <Icon size={160} strokeWidth={1} />
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-premium flex items-center justify-center transition-transform duration-700 group-hover:rotate-[360deg]">
                      <Icon size={28} className="text-navy group-hover:text-saffron transition-colors" strokeWidth={2.5} />
                    </div>
                    <div className="px-4 py-1.5 rounded-xl bg-navy/5 text-[0.6rem] font-black uppercase tracking-[0.25em] text-slate-400 group-hover:bg-saffron group-hover:text-white transition-all duration-500">
                      NODE {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[0.7rem] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:text-saffron/60 transition-colors">
                      {safeRender(fact.label)}
                    </p>
                    <h4 className="text-2xl lg:text-3xl font-black text-navy leading-tight tracking-tighter group-hover:translate-x-2 transition-transform duration-500">
                      {safeRender(fact.value)}
                    </h4>
                    
                    {fact.subtext && (
                      <div className="mt-8 pt-6 border-t border-slate-100 relative group-hover:border-saffron/10 transition-colors">
                        <div className="absolute -top-px left-0 w-8 h-[1px] bg-saffron opacity-0 group-hover:opacity-100 transition-opacity" />
                        <p className="text-[0.8rem] font-bold text-slate-500 leading-relaxed italic flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-saffron mt-1.5 shrink-0" />
                          {safeRender(fact.subtext)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      
      {/* Footer Tactical Status */}
      <div className="flex items-center justify-center gap-4 pt-4">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <p className="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.5em] animate-pulse">System Secured • EXAMSBABA Core</p>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>
    </div>
  );
};

