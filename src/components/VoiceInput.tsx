import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { useVoiceTranscription } from '../hooks/useVoiceTranscription';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  type?: string;
  className?: string;
  variant?: 'default' | 'pro';
}

export const VoiceInput = ({ value, onChange, placeholder, label, type = "text", className = "", variant = 'default' }: Props) => {
  const { isListening, startListening, stopListening } = useVoiceTranscription((text) => {
    // Append or replace? Let's append with a space if there's already content
    const newValue = value ? `${value} ${text}` : text;
    onChange(newValue);
  });

  const isPro = variant === 'pro';

  return (
    <div className={`space-y-1 ${className}`}>
      {label && <label className={`text-[0.65rem] font-black uppercase tracking-widest pl-2 ${isPro ? 'text-slate-500' : 'text-slate-400'}`}>{label}</label>}
      <div className="relative group">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full p-4 rounded-2xl border outline-none transition-all placeholder:text-slate-300 font-bold text-sm pr-12 ${
            isPro 
              ? 'bg-[#1B2237] border-white/5 text-white focus:ring-indigo-500/20 focus:border-indigo-400' 
              : 'bg-white border-slate-200 text-navy focus:ring-4 focus:ring-navy/5 shadow-sm'
          }`}
        />
        <button
          type="button"
          onClick={isListening ? stopListening : startListening}
          className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            isListening 
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
              : isPro
                ? 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white border border-indigo-500/20'
                : 'bg-slate-50 text-slate-400 hover:bg-navy hover:text-white border border-slate-100'
          }`}
          title="Tactical Voice Intel"
        >
          {isListening ? <MicOff className="w-4 h-4 animate-pulse" /> : <Mic className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
