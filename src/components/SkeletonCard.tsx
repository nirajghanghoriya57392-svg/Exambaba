import React from 'react';
import { motion } from 'motion/react';

export const SkeletonCard = () => {
  return (
    <div className="bento-card scanner-effect p-6 lg:p-8 flex flex-col h-full overflow-hidden bg-white/40 border-white/20">
      {/* Signature Tricolour Bar Skeleton */}
      <div className="absolute top-0 left-0 w-full h-1 flex z-30 opacity-30">
        <div className="h-full flex-1 bg-saffron/20" />
        <div className="h-full flex-1 bg-white/20" />
        <div className="h-full flex-1 bg-green/20" />
      </div>

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="w-32 h-7 bg-slate-200/60 rounded-full animate-pulse" />
        <div className="w-24 h-7 bg-slate-200/60 rounded-lg animate-pulse" />
      </div>

      <div className="flex gap-5 mb-8 relative z-10">
        <div className="w-16 h-16 bg-slate-200/60 rounded-2xl animate-pulse shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="w-24 h-3 bg-slate-200/40 rounded animate-pulse" />
          <div className="w-full h-7 bg-slate-200/60 rounded animate-pulse" />
          <div className="w-3/4 h-7 bg-slate-200/60 rounded animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8 relative z-10">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 bg-white/60 border border-white/40 rounded-2xl animate-pulse shadow-sm" />
        ))}
      </div>

      <div className="pt-5 mb-8 border-t border-slate-200/30 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex -space-x-2">
            {[1, 2].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-slate-200/60 border-2 border-white animate-pulse" />
            ))}
          </div>
          <div className="w-20 h-2 bg-slate-200/40 rounded animate-pulse" />
        </div>
        <div className="space-y-2">
          <div className="w-full h-3 bg-slate-200/40 rounded animate-pulse" />
          <div className="w-5/6 h-3 bg-slate-200/40 rounded animate-pulse" />
        </div>
      </div>

      <div className="flex gap-4 mt-auto relative z-10">
        <div className="w-14 h-14 bg-slate-200/60 rounded-xl animate-pulse shrink-0" />
        <div className="flex-1 h-14 bg-slate-200/60 rounded-xl animate-pulse" />
        <div className="w-14 h-14 bg-slate-200/60 rounded-xl animate-pulse shrink-0" />
      </div>
    </div>
  );
};
