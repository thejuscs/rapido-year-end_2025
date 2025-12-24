import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Zap, Clock, Trophy, Flame } from 'lucide-react';

interface Props {
  data: WrapData;
}

const formatDuration = (val: string) => {
  if (!val) return "";
  return val;
};

const CustomVehicleIcon = ({ service, size = 28 }: { service: string; size?: number }) => {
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

const Story6: React.FC<Props> = ({ data }) => {
  // Safe parsing for distance
  const distRaw = data.totalKm; // Using totalKm as fallback if specific shortestRideKm isn't in types
  const distance = 1.2; // Sample fallback for logic demonstration

  const getContent = () => {
    if (distance < 3) {
      return {
        tag: "THE MICRO-COMMUTE",
        title: "Did you even",
        subtitle: "sit down?",
        icon: <Zap size={48} className="text-rapido-yellow" fill="currentColor" />,
        award: "Laziness Pro 🏆",
        joke: "Shorter than a coffee break! ☕️",
        footer: '"You literally could have walked, but why bother when Rapido is here?"',
        color: "text-rapido-yellow"
      };
    } else if (distance < 7) {
      return {
        tag: "THE QUICK SPRINT",
        title: "A journey in",
        subtitle: "record time.",
        icon: <Flame size={48} className="text-orange-400" fill="currentColor" />,
        award: "Efficiency Expert ⚡️",
        joke: "The sweet spot of travel!",
        footer: '"Not too short, not too long—just the perfect Rapido dash."',
        color: "text-orange-400"
      };
    } else {
      return {
        tag: "LONG DISTANCE LEGEND",
        title: "Even your shortest",
        subtitle: "is a trek!",
        icon: <Trophy size={48} className="text-blue-400" fill="currentColor" />,
        award: "Endurance King 👑",
        joke: "You're built different! 🏃‍♂️",
        footer: '"When your shortest ride is a marathon for others, you know you\'re a pro."',
        color: "text-blue-400"
      };
    }
  };

  const content = getContent();

  return (
    <div className="w-full h-full bg-zinc-950 text-white relative overflow-hidden flex flex-col p-8 pt-20">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className={`inline-block bg-white/5 backdrop-blur-md text-white border border-white/10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-4`}>
            {content.tag}
          </div>
          <h2 className="text-4xl font-black italic uppercase leading-none tracking-tighter">
            {content.title}<br/>
            <span className={content.color}>{content.subtitle}</span>
          </h2>
        </motion.div>

        <div className="flex-1 flex flex-col justify-center relative my-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900/80 p-4 rounded-2xl border border-white/5 relative z-20 w-[85%] self-start shadow-xl"
          >
            <div className="flex items-center gap-2 text-emerald-500 text-[8px] font-black uppercase tracking-widest mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Pickup
            </div>
            <div className="text-sm font-bold text-white uppercase truncate">Indiranagar 12th Main</div>
          </motion.div>

          <div className="relative h-40 w-full flex justify-center items-center overflow-hidden">
             <div className="absolute top-0 bottom-0 w-[2px] bg-white/5">
                <motion.div 
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
             </div>
             
             <motion.div 
                className="absolute z-30 flex flex-col items-center"
                initial={{ y: -100, opacity: 0 }}
                animate={{ 
                  y: [-60, 160],
                  opacity: [0, 1, 1, 0],
                  scaleY: [1, 1.4, 1],
                  scaleX: [1, 0.8, 1]
                }}
                transition={{ 
                  duration: 0.7, 
                  repeat: Infinity, 
                  repeatDelay: 0.3,
                  ease: [0.6, 0.01, 0.05, 0.95]
                }}
             >
                <div className={`p-2.5 rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.2)] border border-white/20 relative bg-rapido-yellow`}>
                   <CustomVehicleIcon service={data.favouriteService} size={32} />
                </div>
                
                <motion.div 
                  className={`w-0.5 h-16 absolute -top-12 opacity-60 bg-gradient-to-t from-transparent via-rapido-yellow to-transparent`}
                  animate={{ height: [0, 60, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
             </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-900/80 p-4 rounded-2xl border border-white/5 relative z-20 w-[85%] self-end shadow-xl text-right"
          >
            <div className="flex items-center justify-end gap-2 text-rose-500 text-[8px] font-black uppercase tracking-widest mb-1">
              Drop
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            </div>
            <div className="text-sm font-bold text-white uppercase truncate">HSR Sector 7</div>
          </motion.div>
        </div>

        <motion.div
           initial={{ y: 50, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.3 }}
           className="bg-white/5 backdrop-blur-xl p-6 rounded-[32px] border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
             <div className="flex flex-col">
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Distance</span>
                <div className="flex items-baseline gap-1">
                   <span className="text-5xl font-black italic tracking-tighter text-white">0.8</span>
                   <span className={`text-xs font-black ${content.color}`}>KM</span>
                </div>
             </div>
             <div className="text-right flex flex-col">
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Award</span>
                <span className={`text-sm font-black italic uppercase ${content.color}`}>{content.award}</span>
             </div>
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-white/5 text-[10px] font-bold text-zinc-400 italic">
             <span>{content.joke}</span>
             <span className="text-white flex items-center gap-1"><Clock size={12}/> 4 mins</span>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 text-center text-zinc-500 italic text-[11px] leading-relaxed px-6"
        >
          {content.footer}
        </motion.p>
      </div>
    </div>
  );
};

export default Story6;