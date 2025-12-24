import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { MapPin, Target, Activity } from 'lucide-react';

interface Props {
  data: WrapData;
}

const Story8: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-zinc-950 text-white p-8 pt-24 pb-32 flex flex-col justify-center items-center relative overflow-hidden font-sans">
      
      {/* Background Radar Waves */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.5, 2], opacity: [0.5, 0] }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              delay: i * 1,
              ease: "linear" 
            }}
            className="absolute w-[300px] h-[300px] border border-rapido-yellow rounded-full"
          />
        ))}
      </div>

      <motion.div 
        className="relative z-10 w-full flex flex-col h-full justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
         <div className="w-full text-left">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-4 border border-white/10"
            >
              <Target size={12} className="text-rapido-yellow" /> Coordinate Analysis
            </motion.div>
            <h2 className="text-5xl font-black uppercase leading-[0.85] italic tracking-tighter">
              YOUR 2025<br/><span className="text-rapido-yellow">HOTSPOTS</span>
            </h2>
         </div>

         <div className="flex flex-col gap-6 w-full my-6">
            {/* Pickup Hotspot Card */}
            <motion.div 
               initial={{ x: -30, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.3 }}
               className="bg-zinc-900/40 backdrop-blur-md p-6 rounded-[32px] border border-white/5 relative overflow-hidden"
            >
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-emerald-500 font-black text-[9px] uppercase tracking-widest">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                     The Start Line
                  </div>
                  <div className="text-[10px] font-black text-zinc-600 uppercase italic">Peak Frequency</div>
               </div>
               
               <div className="text-xl font-black leading-tight text-white uppercase tracking-tight mb-4 pr-10">
                  {data.favoritePickup}
               </div>

               {/* Activity Bar */}
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                    className="h-full bg-emerald-500"
                  />
               </div>
               <Activity size={40} className="absolute right-[-10px] top-1/2 -translate-y-1/2 text-white/5" />
            </motion.div>

            {/* Separator / Divider */}
            <div className="flex items-center gap-4 px-4 opacity-20">
               <div className="h-px flex-1 bg-white" />
               <div className="text-[8px] font-black uppercase tracking-[0.5em]">Independent Locations</div>
               <div className="h-px flex-1 bg-white" />
            </div>

            {/* Drop Hotspot Card */}
            <motion.div 
               initial={{ x: 30, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="bg-zinc-900/40 backdrop-blur-md p-6 rounded-[32px] border border-white/5 relative overflow-hidden"
            >
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-rose-500 font-black text-[9px] uppercase tracking-widest">
                     <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
                     The Home Stretch
                  </div>
                  <div className="text-[10px] font-black text-zinc-600 uppercase italic">Top Destination</div>
               </div>
               
               <div className="text-xl font-black leading-tight text-white uppercase tracking-tight mb-4 pr-10">
                  {data.favoriteDrop}
               </div>

               {/* Activity Bar */}
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "92%" }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="h-full bg-rose-500"
                  />
               </div>
               <MapPin size={40} className="absolute right-[-10px] top-1/2 -translate-y-1/2 text-white/5" />
            </motion.div>
         </div>

         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-white/5 p-5 rounded-[24px] border border-white/5 text-center mb-6"
         >
            <p className="text-zinc-500 font-bold italic text-[11px] leading-relaxed">
              "Your most frequented spots don't just mark trips—they mark your milestones."
            </p>
         </motion.div>

      </motion.div>
    </div>
  );
}; export default Story8;