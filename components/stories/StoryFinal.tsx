
import React from 'react';
import { WrapData } from '../../types';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

interface Props {
  data: WrapData;
}

const StoryFinal: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col items-center justify-center p-8 pt-24 pb-32 font-sans">
      
      {/* Celebration Background: Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`firework-${i}`}
            initial={{ scale: 0, opacity: 0, x: "50%", y: "50%" }}
            animate={{ 
              scale: [0, 1.5, 0], 
              opacity: [0, 0.4, 0],
              x: [`${20 + Math.random() * 60}%`, `${10 + Math.random() * 80}%`],
              y: [`${20 + Math.random() * 60}%`, `${10 + Math.random() * 80}%`]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: i * 1.2,
              ease: "easeOut" 
            }}
            className="absolute w-40 h-40 rounded-full bg-[radial-gradient(circle,_#F9C935_0%,_transparent_70%)] blur-2xl"
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center w-full">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-12"
        >
          <div className="bg-white/10 p-5 rounded-full backdrop-blur-md border border-white/20">
            <Sparkles size={48} className="text-rapido-yellow fill-rapido-yellow/20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-5xl font-black italic uppercase leading-[0.85] tracking-tighter">
            THANK YOU FOR<br/>
            RIDING WITH<br/>
            <span className="text-rapido-yellow">RAPIDO IN 2025</span>
          </h1>
          
          <div className="h-0.5 w-16 bg-white/20 mx-auto rounded-full my-4" />
          
          <p className="text-zinc-400 font-bold italic text-xl px-4 leading-tight">
            "Let’s make <span className="text-white">2026</span> even<br/>
            better together."
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
          className="mt-16"
        >
          <div className="text-4xl font-black italic text-white uppercase tracking-tighter bg-rapido-yellow/10 border border-rapido-yellow/20 px-8 py-4 rounded-[40px] backdrop-blur-sm relative">
            HAPPY NEW YEAR! 🎇
            <motion.div 
               animate={{ opacity: [0, 1, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute -top-2 -right-2"
            >
               <Heart size={24} className="text-rose-500 fill-rose-500" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2 }}
          className="mt-20"
        >
          <img 
            src="https://d30a1bfupaeobl.cloudfront.net/images/6KK-496-964Z/editor_images/logo.png" 
            alt="Rapido" 
            className="h-6 w-auto grayscale invert"
          />
        </motion.div>
      </div>
      
      {/* Decorative bike silhouette lifted to avoid clashing with nav */}
      <motion.div 
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 opacity-10 pointer-events-none"
      >
        <div className="text-[200px] leading-none select-none">🛵</div>
      </motion.div>
    </div>
  );
};

export default StoryFinal;
