import React, { useState } from 'react';
import { Target, TrendingUp, Users, Award, ShieldAlert, ChevronRight, Info } from 'lucide-react';
import { IntelligenceVault, YearlyIntelligence } from '../../types';
import { StatLineChart } from './StatLineChart';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { safeRender } from '../../lib/utils';

interface TargetIntelligenceBlockProps {
  vault: IntelligenceVault;
  examTitle: string;
}

export const TargetIntelligenceBlock: React.FC<TargetIntelligenceBlockProps> = ({ vault, examTitle }) => {
  const [selectedCategory, setSelectedCategory] = useState('UR');
  
  // Sort history by year ascending for charts
  const chartData = [...vault.history].sort((a, b) => a.year - b.year);
  
  // Calculate Target Score for Selected Category (+10% cushion over peak)
  const categoryHistory = vault.history.map(h => ({
    year: h.year,
    prelims: h.cutoffs.find(c => c.category === selectedCategory)?.prelims || 0
  })).filter(h => h.prelims > 0);
  
  const peakCutoff = Math.max(...categoryHistory.map(h => h.prelims), 0);
  const targetScore = peakCutoff > 0 
    ? parseFloat((peakCutoff * (1 + vault.targetCushionPercentage / 100)).toFixed(2))
    : 0;

  // Aggregate Competition Data
  const competitionData = chartData.map(h => ({
    year: h.year,
    applied: h.stats.applied,
    appeared: h.stats.appeared
  }));

  const latestYear = chartData[chartData.length - 1];
  const categories = Array.from(new Set(vault.history.flatMap(h => h.cutoffs.map(c => c.category))));

  return (
    <div className="my-16 bg-white rounded-[3rem] p-6 lg:p-14 border border-slate-100 overflow-hidden relative shadow-2xl shadow-navy/5">
      {/* Background Accents - Tricolour Iridescence */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-saffron via-white to-green-600"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 blur-[120px] rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-600/5 blur-[120px] rounded-full -ml-48 -mb-48" />
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-4 py-1.5 bg-navy text-white text-[11px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-navy/20">
              EXAMSBABA Intelligence
            </div>
            <div className="px-4 py-1.5 bg-green-600/10 text-green-700 text-[11px] font-black rounded-full uppercase tracking-widest border border-green-600/20">
              Official Data Linked
            </div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-navy tracking-tight leading-tight uppercase">
            Target <span className="text-saffron">Intelligence</span> Vault
          </h2>
          <p className="text-slate-500 text-sm mt-1">Data-driven performance benchmarks for {examTitle}</p>
          
          {/* Official Source Link */}
          {latestYear?.officialSourceUrl && (
            <a 
              href={latestYear.officialSourceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm group"
            >
              📄 Latest Official Cutoff PDF <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>
        
        {/* Target Badge - Premium Glassmorphism */}
        {targetScore > 0 && (
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_32px_64px_rgba(0,31,63,0.08)] border border-white/50 flex items-center gap-6 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-saffron/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-navy/30 relative z-10 group-hover:rotate-12 transition-transform">
              <Target size={32} className="text-saffron" />
            </div>
            <div className="relative z-10">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Safe Target Score</p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-navy tracking-tighter">{targetScore}</span>
                <span className="text-xs font-black px-2 py-0.5 bg-saffron/10 text-saffron rounded-md">+{vault.targetCushionPercentage}% Margin</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Left Column: Visual Analytics */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Trend Chart: Cut-offs */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 shadow-inner">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-navy uppercase tracking-tight">Cut-off Analysis (5 Years)</h3>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Preliminary Examination Thresholds</p>
                </div>
              </div>
              
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-50 border-2 border-transparent focus:border-navy rounded-xl px-4 py-2.5 text-[11px] font-black text-navy uppercase tracking-widest cursor-pointer transition-all outline-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat} Category</option>
                ))}
              </select>
            </div>
            
            <StatLineChart 
              data={categoryHistory} 
              dataKey="prelims" 
              name={`${selectedCategory} Cut-off`} 
              color="#f43f5e" 
              targetValue={targetScore}
            />
          </div>

          {/* Trend Chart: Competition Density */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-navy/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-navy/5 rounded-2xl flex items-center justify-center text-navy shadow-inner">
                <Users size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black text-navy uppercase tracking-tight">Competition Density</h3>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Growth of Aspirants vs Actual Appearance</p>
              </div>
            </div>
            
            <StatLineChart 
              data={competitionData} 
              dataKey="applied" 
              name="Candidates Applied" 
              color="#001F3F" 
              type="area"
            />
          </div>

          {/* Detailed Statistics Table */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 overflow-x-auto">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <Award size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Stage Conversion Metrics</h3>
             </div>
             <table className="w-full text-left text-sm border-separate border-spacing-y-2">
                <thead>
                  <tr className="text-slate-400 text-xs uppercase tracking-tighter">
                    <th className="px-4 py-2 font-bold">Exam Year</th>
                    <th className="px-4 py-2 font-bold text-center">Appeared</th>
                    <th className="px-4 py-2 font-bold text-center">Qualified (Pre)</th>
                    <th className="px-4 py-2 font-bold text-center">Qualified (Main)</th>
                    <th className="px-4 py-2 font-bold text-center">Success Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((h, idx) => (
                    <tr key={idx} className="bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                      <td className="px-4 py-4 rounded-l-2xl font-black text-slate-900">
                        {h.year}
                        {h.officialSourceUrl && (
                          <a href={h.officialSourceUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-indigo-400 hover:text-indigo-600">
                            <Info size={12} className="inline" />
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center font-medium text-slate-600">{h.stats.appeared.toLocaleString()}</td>
                      <td className="px-4 py-4 text-center font-bold text-indigo-600">{h.stats.qualified_pre?.toLocaleString() || '-'}</td>
                      <td className="px-4 py-4 text-center font-bold text-emerald-600">{h.stats.qualified_mains?.toLocaleString() || '-'}</td>
                      <td className="px-4 py-4 rounded-r-2xl text-center">
                        <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-900">
                          {h.stats.final_selection ? ((h.stats.final_selection / h.stats.appeared) * 100).toFixed(3) + '%' : '-'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        </div>

        {/* Right Column: Expert Analysis & Opinion */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Difficulty Badge */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl -mr-12 -mt-12"></div>
             <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Competition Index</p>
             <div className="flex items-center justify-between">
                <span className={`text-3xl font-black ${
                  vault.expertAnalysis.competitionDifficulty === 'High' ? 'text-rose-600' : 
                  vault.expertAnalysis.competitionDifficulty === 'Moderate' ? 'text-saffron' : 'text-green-600'
                }`}>
                  {vault.expertAnalysis.competitionDifficulty}
                </span>
                <div className="flex gap-2">
                  {[1,2,3].map(i => (
                    <div key={i} className={`w-3 h-10 rounded-full ${
                      i <= (vault.expertAnalysis.competitionDifficulty === 'High' ? 3 : vault.expertAnalysis.competitionDifficulty === 'Moderate' ? 2 : 1)
                      ? 'bg-rose-500 shadow-lg shadow-rose-200' : 'bg-slate-100'
                    }`} />
                  ))}
                </div>
             </div>
          </div>

          {/* Expert Strategy - Premium Navy Card */}
          <div className="bg-navy p-10 rounded-[3rem] shadow-2xl shadow-navy/20 text-white relative overflow-hidden group/expert">
             <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                <ShieldAlert size={100} />
             </div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-saffron/10 rounded-full blur-3xl"></div>
             
             <h4 className="flex items-center gap-3 font-black text-2xl mb-6 italic tracking-tight uppercase">
                <div className="w-10 h-10 bg-saffron rounded-xl flex items-center justify-center text-navy shadow-lg shadow-saffron/20 group-hover:scale-110 transition-transform">
                  <Award size={24} />
                </div>
                Expert Strategy
             </h4>
             <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-p:font-medium prose-p:text-slate-200 markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {vault.expertAnalysis.successStrategy}
                </ReactMarkdown>
             </div>
             {vault.expertAnalysis.criticalWarning && (
               <div className="mt-8 p-6 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-saffron"></div>
                  <div className="flex items-center gap-3 text-saffron font-black text-[11px] uppercase tracking-widest mb-2">
                    <ShieldAlert size={16} />
                    Critical Alert
                  </div>
                  <p className="text-sm text-slate-100 font-bold leading-relaxed">{safeRender(vault.expertAnalysis.criticalWarning)}</p>
               </div>
             )}
          </div>

          {/* Official Source Banner */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200 flex items-start gap-4">
            <div className="p-3 bg-slate-100 rounded-xl text-slate-600">
              <Info size={20} />
            </div>
            <div>
              <h5 className="font-black text-slate-900 text-sm italic underline decoration-indigo-500">Source Verification</h5>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Aggregated from Union/State Public Service Commission annual reports and RTI disclosures.
              </p>
              <button className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 mt-3 uppercase group">
                View Repository <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
