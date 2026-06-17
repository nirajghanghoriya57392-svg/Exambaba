import { useState } from 'react';
import { CATEGORIES, STATES, EDUCATION_LEVELS } from '../constants';
import { Search, Filter, X, ChevronDown, Mic, MicOff, Zap, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useVoiceTranscription } from '../hooks/useVoiceTranscription';

interface FilterState {
  category: string;
  location: string;
  education: string;
}

interface Props {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const TRENDING_TAGS = ['Banking', 'Railway', 'SSC', '10th Pass', '12th Pass', 'Graduate'];

export const FilterBar = ({ filters, setFilters, searchTerm, setSearchTerm }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const { isListening, startListening, stopListening } = useVoiceTranscription((text) => {
    setSearchTerm(searchTerm ? `${searchTerm} ${text}` : text);
  });

  const activeFiltersCount = Object.values(filters).filter(v => v !== '').length;

  return (
    <div className="w-full space-y-4">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
            <Search className={`w-5 h-5 transition-colors ${isListening ? 'text-red-500' : 'text-slate-400 group-focus-within:text-saffron'}`} />
          </div>
          <input
            type="text"
            placeholder={isListening ? "Listening to your mission..." : "Search missions, departments, or locations..."}
            className={`w-full pl-14 pr-24 py-5 rounded-3xl border-0 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] focus:ring-2 focus:ring-navy/5 text-navy font-bold placeholder:text-slate-400 transition-all outline-none ${isListening ? 'ring-2 ring-red-500/20' : ''}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="p-2 hover:bg-slate-100 rounded-2xl text-slate-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-slate-50 text-slate-400 hover:bg-navy hover:text-white'
              }`}
              title="Voice Intelligence Search"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center gap-3 px-8 py-5 rounded-3xl font-black uppercase tracking-[0.15em] text-xs transition-all shadow-xl group/filter ${
            isOpen || activeFiltersCount > 0 
              ? 'bg-navy text-white shadow-navy/20' 
              : 'bg-white text-navy hover:bg-slate-50 border border-slate-100'
          }`}
        >
          <Filter className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : 'group-hover/filter:scale-110'}`} />
          {isOpen ? 'Close Intelligence' : 'Mission Filters'}
          {activeFiltersCount > 0 && (
            <span className="bg-saffron text-navy w-5 h-5 rounded-lg flex items-center justify-center text-[0.6rem] font-bold ml-1 shadow-lg shadow-saffron/20 animate-in zoom-in">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Trending Chips */}
      <div className="flex flex-wrap items-center gap-2 px-2 overflow-x-auto pb-1 scrollbar-hide">
         <div className="flex items-center gap-1 text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mr-2">
            <TrendingUp className="w-3 h-3" /> Trending:
         </div>
         {TRENDING_TAGS.map(tag => (
           <button
             key={tag}
             onClick={() => setSearchTerm(tag)}
             className={`px-4 py-1.5 rounded-full text-[0.65rem] font-black uppercase tracking-widest transition-all ${
               searchTerm === tag 
                 ? 'bg-saffron text-navy shadow-md' 
                 : 'bg-white text-slate-500 hover:text-navy border border-slate-100'
             }`}
           >
             {tag}
           </button>
         ))}
      </div>

      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-8 glass-panel-heavy rounded-[2.5rem] mt-4 iridescent-border-tricolour space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {/* Category Filter */}
                <div className="space-y-3">
                  <label className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Category / Mission Type</label>
                  <div className="relative group/select">
                    <select
                      className="w-full p-4 rounded-2xl border-0 bg-slate-50/50 hover:bg-white focus:bg-white transition-all outline-none appearance-none font-bold text-navy text-sm shadow-sm ring-1 ring-slate-100 focus:ring-2 focus:ring-navy/5"
                      value={filters.category}
                      onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    >
                      <option value="">All Categories</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover/select:text-navy transition-colors" />
                  </div>
                </div>

                {/* State Filter */}
                <div className="space-y-3">
                  <label className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">State / Region</label>
                  <div className="relative group/select">
                    <select
                      className="w-full p-4 rounded-2xl border-0 bg-slate-50/50 hover:bg-white focus:bg-white transition-all outline-none appearance-none font-bold text-navy text-sm shadow-sm ring-1 ring-slate-100 focus:ring-2 focus:ring-navy/5"
                      value={filters.location}
                      onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    >
                      <option value="">All Regions (India)</option>
                      {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover/select:text-navy transition-colors" />
                  </div>
                </div>

                {/* Education Filter */}
                <div className="space-y-3">
                  <label className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Education Level</label>
                  <div className="relative group/select">
                    <select
                      className="w-full p-4 rounded-2xl border-0 bg-slate-50/50 hover:bg-white focus:bg-white transition-all outline-none appearance-none font-bold text-navy text-sm shadow-sm ring-1 ring-slate-100 focus:ring-2 focus:ring-navy/5"
                      value={filters.education}
                      onChange={(e) => setFilters({ ...filters, education: e.target.value })}
                    >
                      {EDUCATION_LEVELS.map(level => (
                        <option key={level} value={level === 'All' ? '' : level}>{level}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover/select:text-navy transition-colors" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-slate-100 relative z-10">
                <p className="text-xs font-bold text-slate-400 italic">
                  Results are verified against official gazettes for <span className="text-navy">EXAMSBABA.COM</span>.
                </p>
                <div className="flex items-center gap-4">
                    {activeFiltersCount > 0 && (
                      <button 
                        onClick={() => setFilters({ category: '', location: '', education: '' })}
                        className="text-[0.65rem] font-black uppercase tracking-widest text-red-500 hover:text-red-600 px-4 py-2 transition-all hover:scale-105"
                      >
                        Reset Matrix
                      </button>
                    )}
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="bg-navy text-white px-10 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[0.6rem] hover:bg-blue-900 transition-all shadow-xl shadow-navy/10 active:scale-95"
                    >
                      Apply Mission Parameters
                    </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
