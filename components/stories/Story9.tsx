import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';

interface Props {
  data: WrapData;
}

const Story9: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] relative overflow-hidden flex flex-col pb-32">
       
       {/* Top Half - Peak Time */}
       <div className="flex-1 bg-zinc-950 flex flex-col justify-center px-8 relative border-b border-white/5 pt-12">
          <motion.div 
             initial={{ x: -50, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             className="relative z-10"
          >
             <div className="inline-flex items-center gap-2 text-rapido-yellow font-black uppercase text-[10px] tracking-widest mb-4">
                <Clock size={14} /> Your Prime Time
             </div>
             
             <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6, ease: "circOut" }}
                  className="text-6xl font-black text-white leading-none tracking-tighter uppercase italic"
                >
                    {data.favoriteTime}
                </motion.div>
             </div>
             
             <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 1 }}
                className="text-zinc-500 text-sm mt-4 font-bold"
             >
                The hours you truly owned the road.
             </motion.p>
          </motion.div>

          {/* Large Background Icon */}
          <motion.div 
             className="absolute right-[-40px] top-1/2 -translate-y-1/2 text-white/5"
             animate={{ rotate: 360 }}
             transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
             <Clock size={240} />
          </motion.div>
       </div>

       {/* Bottom Half - Week Segment */}
       <div className="flex-1 bg-zinc-900 text-white flex flex-col justify-center px-8 relative overflow-hidden">
           <motion.div 
             initial={{ x: 50, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="text-right relative z-10"
          >
             <div className="inline-flex items-center justify-end gap-2 text-rapido-yellow font-black uppercase text-[10px] tracking-widest mb-4">
                 Weekend or Weekday? <Calendar size={14} />
             </div>
             <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="text-6xl font-black text-white leading-none tracking-tighter uppercase"
             >
                {data.favoriteWeekendWeekday}
             </motion.div>
             <p className="text-zinc-500 text-sm mt-4 font-bold italic">Consistency is your superpower.</p>
          </motion.div>

          <div className="absolute left-[-20px] top-1/2 -translate-y-1/2 text-white/5">
             <Calendar size={200} />
          </div>
       </div>
    </div>
  );
};

export default Story9;