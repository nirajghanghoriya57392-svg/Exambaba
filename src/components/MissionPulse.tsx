import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useTransform } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, X, RotateCcw, Target, ShieldAlert, CheckCircle2, Navigation, LogOut } from 'lucide-react';
import { SwipeJobCard } from './SwipeJobCard';
import { Job } from '../types';
import { auth, toggleSaveJob } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

interface Props {
  jobs: Job[];
  dragX: any;
  dragY: any;
}

export const MissionPulse = ({ jobs, dragX, dragY }: Props) => {
  const [stack, setStack] = useState<Job[]>(jobs);
  const navigate = useNavigate();

  useEffect(() => {
    setStack(jobs);
  }, [jobs]);

  const playSound = (mode: 'select' | 'reject' | 'rotate') => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
    
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
    
      if (mode === 'select') {
        oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.15);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.15);
      } else if (mode === 'reject') {
        oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
      } else {
        oscillator.frequency.value = 440;
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.05);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.05);
      }
    } catch (e) { }
  };
  
  const triggerHaptic = (pattern: number | number[] = 50) => {
    if (navigator.vibrate) navigator.vibrate(pattern);
  };

  const handleSwipe = async (job: Job, direction: 'left' | 'right') => {
    playSound(direction === 'right' ? 'select' : 'reject');
    triggerHaptic(50);
    
    if (direction === 'right' && auth.currentUser) {
      try {
        await toggleSaveJob(auth.currentUser.uid, job.id, false);
      } catch (err) {
        console.error("Save failed", err);
      }
    }
    
    setStack((prev) => prev.filter((j) => j.id !== job.id));
  };

  const handleSuperLike = async (job: Job) => {
    playSound('select');
    triggerHaptic(100);
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#FF9933', '#FFFFFF', '#138808'] 
    });

    if (auth.currentUser) {
      try {
        await toggleSaveJob(auth.currentUser.uid, job.id, false);
      } catch (err) {
        console.error("Save failed", err);
      }
    }

    handleSwipe(job, 'right');
  };

  const opacityRight = useTransform(dragX, [0, 150], [0, 1]);
  const opacityLeft = useTransform(dragX, [0, -150], [0, 1]);
  const bgOpacity = useTransform(dragX, [-150, -50, 0, 50, 150], [0.4, 0.1, 0, 0.1, 0.4]);
  const bgColor = useTransform(
    dragX,
    [-150, 0, 150],
    ['rgba(239, 68, 68, 0.3)', 'rgba(0,0,0,0)', 'rgba(34, 197, 94, 0.3)']
  );

  return (
    <div className="fixed inset-0 z-[100] bg-[#02020a] flex flex-col items-center overflow-hidden touch-none">
      {/* CINEMATIC BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(0,102,255,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <motion.div 
          style={{ 
            opacity: bgOpacity,
            background: bgColor
          }}
          className="absolute inset-0 pointer-events-none z-0 blur-[150px]"
        />
      </div>

      {/* TOP COMMAND BAR */}
      <div className="relative z-[110] w-full px-6 py-8 flex justify-between items-center max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/10 shadow-2xl">
            <Navigation className="w-6 h-6 text-saffron fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="text-[0.7rem] font-black text-white tracking-[0.3em] uppercase leading-none">Mission Pulse</span>
            <span className="text-[0.5rem] font-bold text-white/40 uppercase tracking-[0.1em] mt-1">Local Intelligence Node</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group"
        >
          <LogOut className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="relative flex-1 w-full flex flex-col items-center justify-center px-4 -mt-16">
        <div className="relative w-full max-w-[90vw] sm:max-w-xl lg:max-w-4xl h-[70vh] sm:h-[80vh] perspective-3000">
          <AnimatePresence mode="popLayout">
            {stack.length > 0 ? (
              stack.map((job, index) => {
                const isTop = index === 0;
                return (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ 
                      scale: 1 - index * 0.05, 
                      opacity: index > 2 ? 0 : 1 - index * 0.3, 
                      y: index * 15,
                      zIndex: stack.length - index 
                    }}
                    exit={{ 
                      x: dragX.get() > 50 ? 2000 : dragX.get() < -50 ? -2000 : 0,
                      y: dragY.get() < -50 ? -2000 : 0,
                      opacity: 0, 
                      scale: 0.5,
                      rotate: dragX.get() / 4,
                      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
                    }}
                    className="absolute w-full h-full"
                  >
                    <SwipeJobCard 
                      job={job} 
                      onSwipeRight={() => handleSwipe(job, 'right')} 
                      onSwipeLeft={() => handleSwipe(job, 'left')} 
                      onSwipeUp={() => handleSuperLike(job)}
                      dragX={dragX}
                      dragY={dragY}
                      isTop={isTop}
                    />
                    
                    {/* VISUAL INDICATORS */}
                    {isTop && (
                      <>
                        <motion.div 
                          style={{ opacity: opacityRight }}
                          className="absolute top-20 left-20 -rotate-12 px-10 py-5 rounded-2xl bg-green-500/30 border-4 border-green-500 text-green-500 text-6xl font-black uppercase tracking-[0.3em] pointer-events-none shadow-[0_0_100px_rgba(34,197,94,0.6)] z-[200]"
                        >
                          SECURE
                        </motion.div>
                        <motion.div 
                          style={{ opacity: opacityLeft }}
                          className="absolute top-20 right-20 rotate-12 px-10 py-5 rounded-2xl bg-red-500/30 border-4 border-red-500 text-red-500 text-6xl font-black uppercase tracking-[0.3em] pointer-events-none shadow-[0_0_100px_rgba(239,68,68,0.6)] z-[200]"
                        >
                          IGNORE
                        </motion.div>
                      </>
                    )}
                  </motion.div>
                );
              })
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full flex flex-col items-center justify-center text-center p-12 bg-white/[0.02] backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,102,255,0.05)_0%,transparent_70%)]" />
                <div className="relative z-10 space-y-12">
                  <div className="relative mx-auto w-32 h-32">
                    <div className="absolute inset-0 bg-saffron/20 rounded-full blur-3xl animate-pulse" />
                    <div className="relative w-32 h-32 bg-[#0a0a1a] border border-white/10 rounded-full flex items-center justify-center text-saffron shadow-2xl">
                      <Target className="w-16 h-16 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-tight">
                      Sector<br/>Cleared
                    </h2>
                    <p className="text-white/30 text-[0.7rem] font-black uppercase tracking-[0.3em] leading-relaxed max-w-[280px]">
                      All active missions have been analyzed and processed.
                    </p>
                  </div>

                  <button 
                    onClick={() => setStack(jobs)}
                    className="w-full bg-white text-navy px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.25em] shadow-[0_20px_60px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    <RotateCcw className="w-4 h-4" /> 
                    Restart Grid
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* TACTICAL COMMAND CONTROLS */}
      {stack.length > 0 && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-[110] flex justify-center items-center gap-8 sm:gap-16 pb-20 pt-8 w-full"
        >
          <button 
            onClick={() => handleSwipe(stack[0], 'left')}
            className="w-24 h-24 sm:w-28 sm:h-28 bg-white/[0.03] backdrop-blur-2xl rounded-full flex items-center justify-center text-red-500 border border-white/10 hover:bg-red-500 hover:text-white transition-all shadow-2xl active:scale-90 group"
          >
            <X size={44} className="group-hover:rotate-90 transition-transform" strokeWidth={3} />
          </button>
          
          <button 
            onClick={() => handleSuperLike(stack[0])}
            className="w-28 h-28 sm:w-32 sm:h-32 bg-saffron text-navy rounded-[3rem] flex flex-col items-center justify-center shadow-[0_30px_70px_rgba(255,153,51,0.4)] hover:scale-110 active:scale-95 transition-all group border-b-8 border-black/20"
          >
            <Heart size={52} className="group-hover:scale-125 transition-transform mb-1 fill-navy" strokeWidth={3} />
            <span className="text-[0.7rem] font-black uppercase tracking-widest opacity-60">Vault</span>
          </button>

          <button 
            onClick={() => handleSwipe(stack[0], 'right')}
            className="w-24 h-24 sm:w-28 sm:h-28 bg-white/[0.03] backdrop-blur-2xl rounded-full flex items-center justify-center text-green-500 border border-white/10 hover:bg-green-500 hover:text-white transition-all shadow-2xl active:scale-90 group"
          >
            <CheckCircle2 size={44} className="group-hover:scale-110 transition-transform" strokeWidth={3} />
          </button>
        </motion.div>
      )}

      {/* HUD OVERLAY DATA */}
      <div className="absolute bottom-6 left-6 z-[110] flex items-center gap-3 opacity-20 pointer-events-none">
        <div className="w-1.5 h-1.5 bg-saffron rounded-full animate-ping" />
        <span className="text-[0.5rem] font-black text-white uppercase tracking-[0.4em]">Tactical Stream • Real-time Sync Active</span>
      </div>
    </div>
  );
};
