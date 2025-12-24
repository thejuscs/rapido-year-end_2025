
import React, { useEffect, useState } from 'react';
import { WrapData } from '../../types';
import { motion, useMotionValue, useTransform, animate, AnimatePresence, MotionValue } from 'framer-motion';
import { Star, Heart, Sparkles } from 'lucide-react';

interface Props {
  data: WrapData;
}

const RollingRating = ({ ratingValue }: { ratingValue: MotionValue<number> }) => {
  const rounded = useTransform(ratingValue, (latest) => latest.toFixed(1));

  return (
    <motion.span 
      className="tabular-nums font-black italic tracking-tighter text-white"
      style={{ fontSize: '130px', lineHeight: '0.85' }}
    >
      <motion.span>{rounded}</motion.span>
    </motion.span>
  );
};

const StarScale = ({ ratingValue }: { ratingValue: MotionValue<number> }) => {
  return (
    <div className="flex gap-2 mt-4">
      {[...Array(5)].map((_, i) => {
        const fillAmount = useTransform(ratingValue, (latest) => {
          return Math.max(0, Math.min(1, latest - i));
        });

        return (
          <div key={i} className="relative">
            <Star size={28} className="text-white/10 fill-white/10" />
            <motion.div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: useTransform(fillAmount, [0, 1], ["0%", "100%"]) }}
            >
              <Star size={28} className="text-rapido-yellow fill-rapido-yellow drop-shadow-[0_0_8px_#F9C935]" />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};

interface HeartParticleProps {
  delay: number;
}

const HeartParticle: React.FC<HeartParticleProps> = ({ delay }) => {
  const xStart = 5 + Math.random() * 90; // full width spread
  const size = 10 + Math.random() * 26;
  const duration = 2.5 + Math.random() * 3.5;
  const colors = ['#e11d48', '#be123c', '#fb7185', '#9f1239', '#ef4444']; // various reds and roses
  const color = colors[Math.floor(Math.random() * colors.length)];
  
  return (
    <motion.div
      initial={{ y: "115vh", x: `${xStart}%`, scale: 0, opacity: 0, rotate: 0 }}
      animate={{ 
        y: "-25vh", 
        scale: [0, 1.3, 1, 0.7], 
        opacity: [0, 0.9, 0.9, 0],
        rotate: [0, 30, -30, 60],
        x: [`${xStart}%`, `${xStart + (Math.random() * 40 - 20)}%`, `${xStart + (Math.random() * 40 - 20)}%`]
      }}
      transition={{ 
        duration, 
        delay, 
        repeat: Infinity,
        ease: "linear" 
      }}
      className="absolute pointer-events-none z-0"
      style={{ color: color }}
    >
      <Heart fill="currentColor" size={size} />
    </motion.div>
  );
};

const Story10: React.FC<Props> = ({ data }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const numericRating = parseFloat(data.avgRating) || 0;
  const ratingProgress = useMotionValue(0);

  useEffect(() => {
    const controls = animate(ratingProgress, numericRating, {
      duration: 1.2,
      delay: 0.2,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => setIsRevealed(true)
    });
    return controls.stop;
  }, [numericRating, ratingProgress]);

  return (
    <div className="w-full h-full bg-[#050505] text-white relative overflow-hidden flex flex-col items-center justify-center p-8 pt-24 pb-32 text-center font-sans">
       
       <motion.div 
        animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.25, 0.1] }} 
        transition={{ duration: 5, repeat: Infinity }} 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none" 
       />

       {/* Flowing Hearts Animation - Starts immediately on mount */}
       <div className="absolute inset-0 pointer-events-none overflow-hidden">
         {[...Array(30)].map((_, i) => (
           <HeartParticle key={i} delay={i * 0.1} />
         ))}
       </div>

       <div className="relative z-10 w-full flex flex-col items-center">
          <motion.div 
            initial={{ y: -20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="mb-6"
          >
             <div className="bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2 rounded-full flex items-center gap-2">
                <Heart size={14} className="text-rose-500 fill-rose-500" />
                <span className="text-zinc-400 font-black uppercase tracking-[0.3em] text-[10px]">Captain Verified Status</span>
             </div>
          </motion.div>

          <div className="relative mb-4">
            <div className="relative z-10 flex flex-col items-center">
                <RollingRating ratingValue={ratingProgress} />
                <StarScale ratingValue={ratingProgress} />
            </div>
          </div>

          <div className="min-h-[140px] flex flex-col items-center justify-center mt-6">
            <motion.h2 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.2 }} 
              className="text-white text-3xl font-black italic uppercase tracking-tighter leading-none mb-4"
            >
              <span className="text-rapido-yellow text-4xl">{data.avgRating}</span> OF LEGENDARY VIBES
            </motion.h2 >
            
            <AnimatePresence>
              {isRevealed && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.3 }} 
                  className="flex flex-col items-center gap-4"
                >
                  <div className="flex items-center gap-2 bg-rose-500/20 px-4 py-2 rounded-2xl border border-rose-500/40">
                    <Sparkles size={16} className="text-rose-400" />
                    <span className="text-rose-400 font-black uppercase tracking-[0.2em] text-[10px]">Captains Absolutely Love You!</span>
                  </div>
                  <p className="text-zinc-500 font-bold italic text-xs px-12 leading-relaxed">
                    "From quick chats to smooth rides, your politeness was the highlight this year."
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
       </div>
    </div>
  );
};

export default Story10;
