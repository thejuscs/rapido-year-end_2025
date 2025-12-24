import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';

interface Props {
  data: WrapData;
}

const CustomVehicleIcon = ({ service, size = 24 }: { service: string; size?: number }) => {
  const s = service.toLowerCase();
  let emoji = "🚗";

  if (s.includes('parcel')) {
    emoji = s.includes('truck') || s.includes('3 wheeler') ? "🚚" : "📦";
  } else if (s.includes('bike') || s.includes('scooty') || s.includes('pink') || s.includes('scooter')) {
    emoji = "🛵";
  } else if (s.includes('auto') || s.includes('toto') || s.includes('rick')) {
    emoji = "🛺";
  } else if (s.includes('cab') || s.includes('car') || s.includes('sedan')) {
    emoji = "🚗";
  }

  return <span style={{ fontSize: `${size}px`, lineHeight: 1 }}>{emoji}</span>;
};

const Story5: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col p-6 pt-24 pb-32 font-sans">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col justify-start py-6 gap-6">
         <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
         >
            <div className="inline-block bg-rapido-yellow text-black px-4 py-1.5 rounded-full font-black text-[11px] uppercase mb-6 tracking-widest shadow-[0_4px_20px_rgba(249,201,53,0.3)]">
              Legendary Trip
            </div>
            <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white leading-[0.9] mb-4">
              YOUR<br/>
              <span className="text-rapido-yellow drop-shadow-[0_0_10px_rgba(249,201,53,0.5)]">LONGEST</span><br/>
              RIDE
            </h2>
         </motion.div>

         <motion.div 
           initial={{ y: 50, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.4 }}
           className="bg-zinc-900/90 border border-white/10 rounded-[40px] p-6 shadow-2xl relative overflow-hidden"
         >
            <div className="absolute top-0 right-0 p-4 opacity-5">
               <Navigation size={80} className="text-white" />
            </div>
            
            <div className="flex flex-col gap-20 pl-12 relative">
              <motion.div className="relative z-10">
                 <div className="absolute left-[-42px] top-1.5 w-5 h-5 rounded-full bg-emerald-500 border-4 border-zinc-900 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                 <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Pickup</div>
                 <div className="font-bold text-lg leading-tight text-white">{data.longestRidePickup}</div>
              </motion.div>

              <div className="absolute left-[8px] top-[16px] bottom-[16px] w-[3px]">
                <div className="w-full h-full bg-white/5 rounded-full border-l border-dashed border-white/20" />
                
                <motion.div 
                  className="absolute left-[-20px] z-20 flex flex-col items-center"
                  animate={{ top: ["0%", "100%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="bg-rapido-yellow p-2 rounded-xl shadow-lg flex items-center justify-center">
                    <CustomVehicleIcon service={data.longestRideService} size={28} />
                  </div>
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gradient-to-t from-rapido-yellow/50 to-transparent" />
                </motion.div>
              </div>

              <motion.div className="relative z-10">
                 <div className="absolute left-[-42px] top-1.5 w-5 h-5 rounded-full bg-rose-500 border-4 border-zinc-900 shadow-[0_0_15px_rgba(244,63,94,0.5)]"></div>
                 <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Drop-off</div>
                 <div className="font-bold text-lg leading-tight text-white">{data.longestRideDrop}</div>
              </motion.div>
            </div>

            <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
               <div className="flex flex-col">
                  <div className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">Distance</div>
                  <div className="text-2xl font-black text-white">{data.longestRideKm}<span className="text-xs ml-1 text-rapido-yellow">KM</span></div>
               </div>
               <div className="flex flex-col text-right">
                  <div className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">Duration</div>
                  <div className="text-2xl font-black text-white">{data.longestRideDuration}</div>
               </div>
            </div>
         </motion.div>

         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5 }}
           className="text-center mt-auto pb-4"
         >
            <div className="inline-flex items-center gap-3 text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
               Tap Right to Next
            </div>
         </motion.div>
      </div>
    </div>
  );
};

export default Story5;