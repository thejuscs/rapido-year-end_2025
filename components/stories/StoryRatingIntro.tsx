import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';

interface Props {
  data: WrapData;
}

const StoryRatingIntro: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center p-8 pt-24 pb-32 text-center relative overflow-hidden font-sans">
      
      {/* Subtle Background Scanning Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <motion.div 
          animate={{ y: ["0%", "100%", "0%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-full h-[1px] bg-white/30"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-[340px]">
        {/* Minimal Scanning Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-12"
        >
          <div className="flex items-center gap-2 mb-2">
            <motion.div 
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-rapido-yellow"
            />
            <span className="text-[8px] text-zinc-500 font-black tracking-[0.4em] uppercase">Status Check: 2025 Vibes</span>
          </div>
          <div className="h-[1px] w-12 bg-zinc-800" />
        </motion.div>

        {/* Updated Captains Met Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
          className="mb-14 flex flex-col items-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-rose-500 mb-6 drop-shadow-[0_0_15px_rgba(244,63,94,0.4)]"
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
          
          <div className="text-white font-black italic tracking-tighter text-center uppercase">
            <span className="text-2xl block mb-1 opacity-60">You Met</span>
            <span className="text-8xl block text-rapido-yellow leading-[0.8] my-2">{data.uniqueCaptains}</span>
            <span className="text-2xl block mt-1">Captains</span>
          </div>
        </motion.div>

        {/* Primary Focus: THE BIG QUESTION */}
        <div className="relative mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-white text-5xl font-black italic uppercase tracking-tighter leading-[0.85]"
          >
            HOW DID<br/>
            THEY<br/>
            <span className="text-rapido-yellow text-6xl drop-shadow-[0_0_40px_rgba(249,201,53,0.3)]">RATE YOU?</span>
          </motion.h2>
        </div>

        {/* 5 Stars with Question Marks */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          className="flex gap-3 mb-12"
        >
          {[...Array(5)].map((_, i) => (
            <div key={i} className="relative flex items-center justify-center">
              <Star 
                size={34} 
                className="text-zinc-600 fill-zinc-800/80 drop-shadow-[0_0_12px_rgba(255,255,255,0.08)]" 
              />
              <span className="absolute text-rapido-yellow font-black text-lg drop-shadow-[0_0_8px_rgba(249,201,53,0.6)]">?</span>
            </div>
          ))}
        </motion.div>

        {/* Loading Bar */}
        <div className="w-56 h-1.5 bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ delay: 2.5, duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1/2 h-full bg-rapido-yellow shadow-[0_0_15px_#F9C935]"
          />
        </div>
      </div>

      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
    </div>
  );
};

export default StoryRatingIntro;