
import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Zap, Star, Trophy } from 'lucide-react';

interface Props {
  data: WrapData;
}

const StoryTime: React.FC<Props> = ({ data }) => {
  const minsSpent = data.totalTimeRaw;
  
  const getCategory = () => {
    if (minsSpent <= 500) {
      return {
        name: "URBAN NINJA",
        color: "text-emerald-400",
        glow: "from-emerald-500/20",
        icon: <Zap size={48} />
      };
    } else if (minsSpent <= 1500) {
      return {
        name: "TRAFFIC TITAN",
        color: "text-blue-400",
        glow: "from-blue-500/20",
        icon: <ShieldCheck size={48} />
      };
    } else if (minsSpent <= 5000) {
      return {
        name: "ROAD ARCHITECT",
        color: "text-rapido-yellow",
        glow: "from-rapido-yellow/20",
        icon: <Star size={48} />
      };
    } else {
      return {
        name: "CITY LEGEND",
        color: "text-purple-400",
        glow: "from-purple-500/20",
        icon: <Trophy size={48} />
      };
    }
  };

  const category = getCategory();

  return (
    <div className="w-full h-full bg-[#050505] text-white relative overflow-hidden flex flex-col p-8 font-sans items-center justify-center">
      
      {/* Background Motion Trails */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
            style={{
              top: `${Math.random() * 100}%`,
              left: `-20%`,
              width: `${60 + Math.random() * 40}%`,
            }}
            animate={{ x: ["0vw", "140vw"] }}
            transition={{
              duration: 1.5 + Math.random() * 2.5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full flex flex-col items-center text-center">
        
        {/* Top: Mobility Class Section */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center mb-12"
        >
          <div className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 mb-6">
            Your Mobility Class
          </div>
          
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className={`p-6 rounded-[40px] bg-white/5 border border-white/10 ${category.color} shadow-[0_0_40px_rgba(255,255,255,0.02)] mb-6`}
          >
            {category.icon}
          </motion.div>

          <h1 className={`text-5xl font-black italic uppercase tracking-tighter leading-none ${category.color} drop-shadow-2xl`}>
            {category.name}
          </h1>
          
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1 bg-white/10 mt-6 rounded-full"
          />
        </motion.div>

        {/* Center: Main Metric Section (Ride Time) - Now in the screen center */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.4, delay: 0.3 }}
          className="relative group py-4"
        >
          {/* Ambient Glow tied to Category */}
          <div className={`absolute inset-0 bg-gradient-to-b ${category.glow} to-transparent blur-[100px] opacity-60 rounded-full scale-150`} />
          
          <div className="relative z-10">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 mb-2">
              Total Ride Time
            </div>
            <div className="text-8xl font-black italic tracking-tighter text-white drop-shadow-2xl leading-none">
              {data.totalTime}
            </div>
            <div className="flex items-center justify-center gap-2 mt-4 opacity-40">
              <Clock size={14} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Minutes in Motion</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom context description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 max-w-[240px]"
        >
          <p className="text-zinc-600 font-bold italic text-[11px] leading-relaxed">
            "Every minute was a step toward becoming the master of your city's streets."
          </p>
        </motion.div>

      </div>

      {/* Footer watermark */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.15 }} 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.5em]">Verified Journey • 2025 Wrap</span>
      </motion.div>
    </div>
  );
};

export default StoryTime;
