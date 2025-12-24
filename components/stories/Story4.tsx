
import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  data: WrapData;
}

const Story4: React.FC<Props> = ({ data }) => {
  const text = "DO YOU REMEMBER?";
  const characters = text.split("");

  const containerVars = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1,
      },
    },
  };

  const childVars = {
    initial: { opacity: 0, y: 10, filter: 'blur(5px)' },
    animate: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.3, ease: "easeOut" }
    },
  };

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center p-8 pt-24 pb-32 text-center relative overflow-hidden font-sans">
      
      {/* Cinematic Background Ambience */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            opacity: [0.03, 0.15, 0.03],
            scale: [1, 1.3, 1] 
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full px-4">
        {/* The Setup Question */}
        <div className="mb-8">
          <motion.div
            variants={containerVars}
            initial="initial"
            animate="animate"
            className="flex flex-wrap justify-center"
          >
            {characters.map((char, index) => (
              <motion.span
                key={index}
                variants={childVars}
                className={`text-white font-black uppercase tracking-[0.4em] text-[12px] drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] ${char === ' ' ? 'mr-4' : 'mr-1'}`}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "40px", opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="h-[2px] bg-rapido-yellow mx-auto mt-4 shadow-[0_0_15px_#F9C935]"
          />
        </div>

        {/* The Hero Reveal - Displaying formatted date */}
        <div className="relative py-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(15px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ 
              delay: 0.8,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="text-rapido-yellow text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-tight drop-shadow-[0_0_30px_rgba(249,201,53,0.3)]"
          >
            {data.longestRideDate}
          </motion.h2>

          <motion.div
            initial={{ left: '-100%' }}
            animate={{ left: '200%' }}
            transition={{ 
              delay: 2.2, 
              duration: 1.8, 
              repeat: Infinity, 
              repeatDelay: 2.5,
              ease: "easeInOut" 
            }}
            className="absolute inset-0 w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-30deg] pointer-events-none"
          />
        </div>

        {/* Context Line */}
        <div className="mt-12 overflow-hidden h-6">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="text-zinc-500 font-bold italic text-sm tracking-tight"
          >
            "A trip like no other..."
          </motion.p>
        </div>
      </div>

      {/* Aesthetic Progress hint */}
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 2.5, ease: "linear" }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 w-20 h-[1px] bg-white/10 origin-left"
      />
    </div>
  );
};

export default Story4;
