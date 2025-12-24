import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { ChevronRight, Hand } from 'lucide-react';

interface Props {
  data: WrapData;
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const REEL_ITEMS = [...MONTHS, "2025"];

const Story1: React.FC<Props> = ({ data }) => {
  const infiniteItems = [...REEL_ITEMS, ...REEL_ITEMS];
  const ITEM_HEIGHT = 80;

  return (
    <div className="w-full h-full bg-rapido-black flex flex-col items-center justify-between relative overflow-hidden font-sans p-8 pt-24 pb-32">
      
      {/* Refined Tap Instruction Hint (Moved to bottom right quadrant) */}
      <div className="absolute right-8 bottom-32 z-40 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="flex flex-col items-end gap-2"
        >
          <div className="relative">
            {/* Liquid Glass Touch Point Ripple */}
            <motion.div 
              animate={{ 
                scale: [1, 2.5],
                opacity: [0.6, 0] 
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 1.5,
                ease: "easeOut" 
              }}
              className="absolute -top-1 -right-1 w-6 h-6 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 z-0"
            />
            
            {/* Tapping Finger */}
            <motion.div
              animate={{ 
                y: [0, 8, 0],
                scale: [1, 0.9, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 1.5,
                ease: "easeInOut" 
              }}
              className="relative z-10 text-rapido-yellow drop-shadow-[0_0_10px_rgba(249,201,53,0.5)]"
            >
              <Hand size={36} fill="currentColor" className="rotate-[195deg]" />
            </motion.div>
          </div>

          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-end mt-2"
          >
            <span className="text-rapido-yellow font-black italic uppercase tracking-tighter text-lg leading-none">
              TAP HERE
            </span>
            <span className="text-white/20 font-black uppercase tracking-[0.4em] text-[7px] mt-1">
              TO NAVIGATE
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Liquid Glass Navigation Edge Indicator (Visual clue) */}
      <div className="absolute right-0 top-1/4 bottom-1/4 w-1.5 flex items-center justify-center z-30 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ 
            opacity: [0.2, 0.5, 0.2],
            height: ["20%", "40%", "20%"]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="w-full bg-white/10 backdrop-blur-2xl rounded-l-full border-l border-y border-white/20"
        />
      </div>

      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#F9C935_0%,_transparent_70%)] opacity-20"
        />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <span className="bg-white/10 border border-white/20 text-zinc-400 px-4 py-1 rounded-full font-black tracking-[0.4em] text-[9px] uppercase backdrop-blur-md">
            Rapido Wrapped
          </span>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="w-full px-4 mb-4"
        >
          <h1 className="text-white text-6xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.8] break-words">
            {data.userName}!
          </h1>
        </motion.div>

        <div className="h-20 overflow-hidden relative w-full mb-6 flex justify-center">
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: -(REEL_ITEMS.length * ITEM_HEIGHT) }} 
            transition={{ 
              duration: 25, 
              ease: "linear",
              repeat: Infinity
            }}
            className="flex flex-col items-center"
          >
            {infiniteItems.map((item, i) => (
              <div key={i} className="h-20 flex items-center justify-center">
                <span className="text-rapido-yellow font-black tracking-[0.6em] text-3xl opacity-40 italic">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-rapido-black via-transparent to-rapido-black" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="text-zinc-500 font-black italic tracking-[0.5em] text-xs uppercase">YOUR</div>
          <motion.h2
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8, type: "spring" }}
            className="text-[120px] leading-[0.75] font-black italic tracking-tighter text-white"
          >
            2025
          </motion.h2>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="text-rapido-yellow text-4xl font-black italic tracking-tighter uppercase mt-2 bg-black/40 px-6 py-2 rounded-2xl border border-rapido-yellow/20 backdrop-blur-sm"
          >
            WITH RAPIDO!
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="relative z-10 flex flex-col items-center gap-8 w-full mb-10"
      >
        <img 
          src="https://d30a1bfupaeobl.cloudfront.net/images/6KK-496-964Z/editor_images/logo.png" 
          alt="Rapido" 
          className="h-4 w-auto grayscale invert opacity-20"
        />
      </motion.div>
    </div>
  );
};

export default Story1;