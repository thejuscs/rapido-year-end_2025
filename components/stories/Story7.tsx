
import React, { useState, useEffect } from 'react';
import { WrapData } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Zap, Gauge } from 'lucide-react';

interface Props {
  data: WrapData;
}

const SHUFFLE_SERVICES = [
  "Auto", "Bike Taxi", "Rapido Cab", "Parcel", "Auto Lite", "Cab Premium", "Bike Lite", "Auto NCR",
  "Cab AC", "Scooty", "Bike Pink", "Auto Share", "Cab XL", "Toto (E-Rick)"
];

const CustomVehicleIcon = ({ service, size = 36 }: { service: string; size?: number }) => {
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

const Story7: React.FC<Props> = ({ data }) => {
  const [phase, setPhase] = useState<'reel' | 'reveal'>('reel');

  useEffect(() => {
    // Show reel for exactly 2 seconds as requested
    const timer = setTimeout(() => {
      setPhase('reveal');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center p-8 pt-24 pb-32 relative overflow-hidden font-sans transition-colors duration-500 ${phase === 'reel' ? 'bg-[#0a0a0a]' : 'bg-rapido-yellow'}`}>
      
      <AnimatePresence>
        {phase === 'reel' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          >
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-full bg-gradient-to-b from-transparent via-rapido-yellow/30 to-transparent"
                style={{ left: `${(i + 1) * 7}%` }}
                animate={{ y: ["-100%", "100%"] }}
                transition={{ 
                  duration: 0.8 + Math.random() * 1.5, 
                  repeat: Infinity, 
                  ease: "linear",
                  delay: Math.random()
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full flex flex-col items-center text-center">
        
        <AnimatePresence mode="wait">
          {phase === 'reel' && (
            <motion.div
              key="reel"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ 
                scale: 1.5, 
                opacity: 0, 
                filter: 'blur(20px)',
                transition: { duration: 0.2, ease: "easeIn" } 
              }}
              className="flex flex-col items-center w-full"
            >
              <motion.div className="mb-10">
                <div className="flex items-center gap-2 mb-3 justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  >
                    <Gauge size={16} className="text-rapido-yellow" />
                  </motion.div>
                  <span className="text-zinc-500 font-black uppercase tracking-[0.4em] text-[10px]">Analyzing Activity</span>
                </div>
                <h3 className="text-white text-3xl font-black italic uppercase tracking-tighter leading-tight">
                  SEARCHING...<br/>
                  <span className="text-rapido-yellow">FAVOURITE MODE</span>
                </h3>
              </motion.div>

              <div className="h-48 overflow-hidden relative w-full flex flex-col items-center bg-white/5 rounded-[40px] border border-white/10 backdrop-blur-md shadow-[0_0_50px_rgba(249,201,53,0.1)]">
                <motion.div
                  // Accelerating animation ending in blur-speed over exactly 2 seconds
                  animate={{ y: [0, -4000] }}
                  transition={{ 
                    duration: 2.0,
                    ease: "easeIn"
                  }}
                  className="flex flex-col gap-10 pt-10"
                >
                  {[...SHUFFLE_SERVICES, ...SHUFFLE_SERVICES, ...SHUFFLE_SERVICES, ...SHUFFLE_SERVICES, ...SHUFFLE_SERVICES].map((s, i) => (
                    <div 
                      key={i} 
                      className="text-white text-5xl font-black italic uppercase tracking-tighter opacity-90"
                    >
                      {s}
                    </div>
                  ))}
                </motion.div>
                
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-20 border-y-2 border-rapido-yellow/40 bg-rapido-yellow/10 pointer-events-none z-10" />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] z-20" />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12 flex flex-col items-center gap-2"
              >
                <div className="flex gap-2">
                   {[...Array(3)].map((_, i) => (
                     <motion.div 
                        key={i}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                        className="w-2 h-2 rounded-full bg-rapido-yellow"
                     />
                   ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {phase === 'reveal' && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", damping: 15, stiffness: 200 }}
              className="flex flex-col items-center w-full"
            >
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 4], opacity: [0.8, 0] }}
                transition={{ duration: 0.6 }}
                className="absolute w-64 h-64 bg-white rounded-full blur-3xl"
              />

              <motion.div
                initial={{ rotate: -15, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", delay: 0.1, bounce: 0.7 }}
                className="bg-black p-10 rounded-[56px] mb-8 shadow-2xl relative"
              >
                <Trophy size={72} className="text-rapido-yellow fill-rapido-yellow" />
                <motion.div 
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-white/30 rounded-[56px] z-[-1]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-4"
              >
                <span className="text-black font-black uppercase tracking-[0.4em] text-[11px] bg-black/10 px-6 py-2 rounded-full">
                  YOUR #1 CHOICE
                </span>
              </motion.div>
              
              <motion.h2 
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", delay: 0.4, stiffness: 180 }}
                className="text-7xl font-black uppercase text-black leading-none tracking-tighter italic drop-shadow-lg"
              >
                {data.favouriteService}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-12 flex flex-col items-center gap-6"
              >
                <div className="flex gap-8 items-center bg-black/5 p-6 rounded-3xl border border-black/10 backdrop-blur-sm">
                  <CustomVehicleIcon service={data.favouriteService} size={48} />
                  <div className="h-12 w-px bg-black/20" />
                  <Zap size={36} className="text-black fill-black/20" />
                </div>
                
                <p className="text-black/70 font-bold italic text-base max-w-[280px] leading-snug">
                  "Your reliable partner through every 2025 adventure."
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Story7;
