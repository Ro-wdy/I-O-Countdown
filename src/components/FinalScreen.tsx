import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, RefreshCcw, ArrowRight } from 'lucide-react';

interface FinalScreenProps {
  onReplay: () => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({ onReplay }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full relative overflow-hidden px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 text-center"
      >
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex items-center justify-center gap-2 mb-8"
        >
            <Sparkles className="text-blue-400 w-5 h-5 animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.4em] uppercase opacity-60">The Future is Autonomous</span>
            <Sparkles className="text-blue-400 w-5 h-5 animate-pulse" />
        </motion.div>

        <h1 className="text-7xl md:text-9xl font-display font-black mb-10 leading-none tracking-tighter">
            Welcome to <br />
            <span className="text-gradient drop-shadow-[0_0_80px_rgba(66,133,244,0.2)]">the Future</span>
        </h1>

        <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light tracking-wide text-blue-100/80"
        >
            Google I/O 2026 | May 19–20 <br />
            Architecting the shift from generative tools to agentic systems.
        </motion.p>
        
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
            <button 
                onClick={onReplay}
                className="px-12 py-5 bg-white text-black rounded-full font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all cursor-pointer group shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
                <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                Replay Experience
            </button>
        </motion.div>
      </motion.div>

      {/* Atmospheric Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1px] h-[1px] bg-blue-400 rounded-full"
            initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: 0 
            }}
            animate={{ 
                y: [null, "-=100px"],
                opacity: [0, 0.8, 0]
            }}
            transition={{ 
                duration: 10 + Math.random() * 20, 
                repeat: Infinity,
                delay: Math.random() * 5
            }}
          />
        ))}
      </div>
    </div>
  );
};
