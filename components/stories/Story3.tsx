import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';

interface Props {
  data: WrapData;
}

const Story3: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-[#050505] text-white relative overflow-hidden flex flex-col items-center justify-center p-8 pt-24 pb-32">
      
      {/* Background Dots */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <motion.div 
         initial={{ scale: 0, rotate: -45 }}
         animate={{ scale: 1, rotate: 0 }}
         transition={{ type: 'spring', stiffness: 50, damping: 12 }}
         className="w-48 h-48 bg-zinc-900 border border-white/5 rounded-full flex items-center justify-center mb-10 relative shadow-[0_0_50px_rgba(255,255,255,0.05)]"
      >
        <div className="absolute inset-0 border-2 border-rapido-yellow/30 rounded-full opacity-50 animate-ping"></div>
        <Globe size={80} className="text-rapido-yellow" />
      </motion.div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center w-full"
      >
         <div className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-2">The Explorer</div>
         <div className="text-9xl font-black mb-2 text-white leading-none tracking-tighter">{data.uniqueCities}</div>
         <div className="text-2xl font-black uppercase tracking-widest mb-12 text-rapido-yellow">Cities</div>

         <div className="bg-zinc-900/80 backdrop-blur-lg rounded-3xl p-6 border border-white/5 shadow-2xl mx-4">
            <div className="flex items-center justify-center gap-2 text-zinc-500 font-bold uppercase text-[10px] tracking-widest mb-2">
               <MapPin size={12} className="text-red-500" /> But your heart belongs to
            </div>
            <div className="text-3xl font-black text-white uppercase tracking-tight">{data.favouriteCity}</div>
         </div>
      </motion.div>
    </div>
  );
};

export default Story3;