import React, { useEffect, useState } from 'react';
import { WrapData } from '../../types';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';
import { Bike, Compass, Info, Zap } from 'lucide-react';

interface Props {
  data: WrapData;
}

const Counter = ({ value, duration = 2.5 }: { value: string, duration?: number }) => {
  const numericValue = parseInt(value.replace(/,/g, ''), 10) || 0;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    const controls = animate(count, numericValue, { duration, ease: [0.33, 1, 0.68, 1] });
    return controls.stop;
  }, [numericValue, duration, count]);

  return <motion.span className="tabular-nums inline-block">{rounded}</motion.span>;
};

const Story2: React.FC<Props> = ({ data }) => {
  const [showTrivia, setShowTrivia] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowTrivia(true), 1500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full bg-rapido-black text-white relative overflow-hidden flex flex-col p-8 pt-24 pb-32 font-sans">
      
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2 opacity-10 flex flex-col gap-8 py-4">
        {[...Array(10)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ y: [0, 100] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
            className="w-full h-12 bg-white rounded-full"
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="relative z-10 mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
           <Zap size={14} className="text-rapido-yellow fill-rapido-yellow" />
           <span className="text-rapido-yellow font-black uppercase tracking-[0.4em] text-[10px]">
             Your 2025 Chapter
           </span>
        </div>
        <h1 className="text-6xl font-black italic uppercase leading-[0.85] tracking-tighter">
          THE ROAD<br/>
          <span className="text-white">YOU OWNED</span>
        </h1>
      </motion.div>

      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex gap-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex-1 bg-white/5 backdrop-blur-md p-6 rounded-[32px] border border-white/10"
          >
            <div className="text-zinc-500 font-black uppercase text-[9px] tracking-widest mb-4 flex items-center gap-2">
              <Bike size={12} className="text-rapido-yellow" /> Trips
            </div>
            <div className="text-5xl font-black italic tracking-tighter leading-none">
              <Counter value={data.totalRides} />
            </div>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex-1 bg-rapido-yellow p-6 rounded-[32px] shadow-[0_20px_40px_rgba(249,201,53,0.1)]"
          >
            <div className="text-black/60 font-black uppercase text-[9px] tracking-widest mb-4 flex items-center gap-2">
              <Compass size={12} className="text-black" /> KM
            </div>
            <div className="text-5xl font-black text-black tracking-tighter leading-none italic">
              <Counter value={data.totalKm} />
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {showTrivia && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 p-6 bg-white rounded-[40px] shadow-2xl relative"
            >
              <div className="absolute top-6 right-8">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                   <Info size={20} className="text-rapido-yellow fill-rapido-yellow/20" />
                </motion.div>
              </div>
              
              <div className="flex flex-col gap-3">
                <span className="text-zinc-400 font-black uppercase tracking-widest text-[9px]">Local Legend Trivia</span>
                <p className="text-black text-[16px] font-black leading-tight italic">
                  One Bengaluru customer clocked <span className="bg-rapido-yellow/30 px-1 inline-block">8,500 km</span> this year 🛵💨
                </p>
                <div className="h-px w-full bg-black/5 my-1" />
                <p className="text-zinc-700 text-sm font-bold leading-snug">
                  That’s Kashmir 🏔️ ➝ Kanyakumari 🌊 ➝ back again 🔁!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-auto flex flex-col items-center gap-3 pb-2"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.4em] opacity-20">Deciphering your 2025 footprint</span>
      </motion.div>
    </div>
  );
};

export default Story2;