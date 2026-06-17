import { motion } from 'motion/react';
import React from 'react';

export const DailyGoalTracker = ({ currentCount, goal = 20 }: { currentCount: number, goal?: number }) => {
  const percentage = Math.min((currentCount / goal) * 100, 100);
  const isCompleted = currentCount >= goal;

  return (
    <div className="w-full px-4 mb-8">
      <div className="flex justify-between items-end mb-1 px-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Daily Discovery
        </span>
        <span className="text-xs font-black text-slate-700">
          {currentCount}/{goal}
        </span>
      </div>
      
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden border border-white shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ 
            width: `${percentage}%`,
            backgroundColor: isCompleted ? "#22c55e" : "#3b82f6"
          }}
          className="h-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        />
      </div>

      {isCompleted && (
        <motion.p 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] text-green-600 font-bold text-center mt-1 uppercase"
        >
          ✨ Daily Bonus Unlocked!
        </motion.p>
      )}
    </div>
  );
};
