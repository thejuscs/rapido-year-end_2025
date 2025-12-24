
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface StoryLayoutProps {
  children: React.ReactNode;
  currentIndex: number;
  totalStories: number;
  onNext: () => void;
  onPrev: () => void;
  currentDuration: number;
}

export const StoryLayout: React.FC<StoryLayoutProps> = ({
  children,
  currentIndex,
  totalStories,
  onNext,
  onPrev,
  currentDuration,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set volume strictly to 50%
    audio.volume = 0.5;
    audio.loop = true;

    // Browser policy: Audio must be triggered by a user interaction
    const startAudio = () => {
      if (audio && !hasStartedRef.current) {
        // Double-check volume before playing
        audio.volume = 0.5;
        audio.play()
          .then(() => {
            hasStartedRef.current = true;
          })
          .catch((err) => {
            console.warn("Audio play blocked by browser. Retrying on next interaction.", err);
          });
      }
    };

    window.addEventListener('click', startAudio, { once: true });
    window.addEventListener('touchstart', startAudio, { once: true });
    window.addEventListener('keydown', startAudio, { once: true });

    return () => {
      window.removeEventListener('click', startAudio);
      window.removeEventListener('touchstart', startAudio);
      window.removeEventListener('keydown', startAudio);
    };
  }, []);

  // Handle Mute/Unmute without pausing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      // Re-enforce 50% volume just in case browser resets it on mute toggle
      audioRef.current.volume = 0.5;
    }
  }, [isMuted]);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(prev => !prev);
  };
  
  const handleTap = (e: React.MouseEvent | React.TouchEvent, type: 'left' | 'right') => {
    e.stopPropagation();
    
    // Fallback trigger for audio on tap
    if (audioRef.current && !hasStartedRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().then(() => {
        hasStartedRef.current = true;
      }).catch(() => {});
    }

    if (type === 'left') onPrev();
    else onNext();
  };

  return (
    <div className="relative w-full h-full max-w-[450px] mx-auto bg-rapido-black overflow-hidden shadow-2xl flex flex-col">
      <audio 
        ref={audioRef} 
        src="https://d30a1bfupaeobl.cloudfront.net/images/6KK-496-964Z/editor_images/new-year-s-anthem_a9J9pOpU.mp3"
        preload="auto"
      />

      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 pt-6 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <div className="flex gap-1 mb-3">
          {Array.from({ length: totalStories }).map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                key={`${idx}-${currentIndex === idx}`} // Reset animation for active bar
                className="h-full bg-white"
                initial={{ width: idx < currentIndex ? "100%" : "0%" }}
                animate={{ width: idx <= currentIndex ? "100%" : "0%" }}
                transition={{ 
                  duration: idx === currentIndex ? (currentDuration > 0 ? currentDuration / 1000 : 0) : 0,
                  ease: "linear"
                }}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center text-white pointer-events-auto">
          <div className="flex items-center gap-2">
            <img 
              src="https://d30a1bfupaeobl.cloudfront.net/images/6KK-496-964Z/editor_images/logo.png" 
              alt="Rapido" 
              className="h-8 w-auto bg-white rounded-full p-1 shadow-lg"
            />
            <span className="font-bold text-sm tracking-wide shadow-black drop-shadow-md">Year Wrap 2025</span>
          </div>
          <div className="flex items-center gap-4">
             <button 
                onClick={toggleAudio}
                className="p-1.5 bg-black/20 rounded-full backdrop-blur-sm hover:bg-black/40 transition-colors"
                aria-label={isMuted ? "Unmute" : "Mute"}
             >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
             </button>
          </div>
        </div>
      </div>

      <div className="flex-1 relative w-full h-full bg-rapido-black">
        {/* Invisible Tap Zones (50/50 Split for intuitive navigation) */}
        <div 
          className="absolute top-0 left-0 w-1/2 h-full z-20 cursor-w-resize" 
          onClick={(e) => handleTap(e, 'left')} 
        />
        <div 
          className="absolute top-0 right-0 w-1/2 h-full z-20 cursor-e-resize" 
          onClick={(e) => handleTap(e, 'right')} 
        />

        <AnimatePresence mode='wait'>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full absolute top-0 left-0"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset }) => {
              const swipeThreshold = 50;
              if (offset.x < -swipeThreshold) {
                onNext();
              } else if (offset.x > swipeThreshold) {
                onPrev();
              }
            }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
