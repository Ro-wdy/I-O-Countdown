/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Background } from './components/Background';
import { 
  Visual10, Visual9, Visual8, Visual7, Visual6, 
  Visual5, Visual4, Visual3, Visual2, Visual1 
} from './components/NumberVisuals';
import { FinalScreen } from './components/FinalScreen';
import { COUNTDOWN_THEMES, ThemeKey } from './types';
import { ChevronRight, Wand2, Loader2 } from 'lucide-react';
import { restyleExperience } from './services/geminiService';

export default function App() {
  const [current, setCurrent] = useState<ThemeKey>(10);
  const [isFinished, setIsFinished] = useState(false);
  const [autoProgress, setAutoProgress] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isRestyling, setIsRestyling] = useState(false);
  const [customColors, setCustomColors] = useState<string[] | null>(null);
  const [themeName, setThemeName] = useState<string | null>(null);

  const theme = COUNTDOWN_THEMES[current];
  const activeColor = customColors ? customColors[current % customColors.length] : theme?.color;

  const handleRestyle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isRestyling) return;
    
    setIsRestyling(true);
    const result = await restyleExperience(prompt);
    setCustomColors(result.colors);
    setThemeName(result.themeName);
    setIsRestyling(false);
    setPrompt("");
  };

  const next = useCallback(() => {
    if (current > 1) {
      setCurrent((prev) => (prev - 1) as ThemeKey);
    } else {
      setIsFinished(true);
    }
  }, [current]);

  useEffect(() => {
    if (autoProgress && !isFinished) {
      const timer = setTimeout(next, 3500); // 3.5s per number
      return () => clearTimeout(timer);
    }
  }, [current, autoProgress, isFinished, next]);

  const renderVisual = () => {
    if (!theme) return null;
    const props = { color: activeColor || theme.color };

    switch (current) {
      case 10: return <Visual10 {...props} />;
      case 9: return <Visual9 {...props} />;
      case 8: return <Visual8 {...props} />;
      case 7: return <Visual7 {...props} />;
      case 6: return <Visual6 {...props} />;
      case 5: return <Visual5 {...props} />;
      case 4: return <Visual4 {...props} />;
      case 3: return <Visual3 {...props} />;
      case 2: return <Visual2 {...props} />;
      case 1: return <Visual1 {...props} />;
      default: return null;
    }
  };

  const reset = () => {
    setIsFinished(false);
    setCurrent(10);
    setAutoProgress(false);
    setCustomColors(null);
    setThemeName(null);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#F5F5F5] relative flex items-center justify-center">
        <Background />
        <FinalScreen onReplay={reset} />
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-[#050505] text-[#F5F5F5] relative flex flex-col p-8 overflow-hidden select-none"
      onClick={() => {
        if (!autoProgress) setAutoProgress(true);
        next();
      }}
    >
      <Background />

      {/* Transition Flash Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
           key={current + "-flash"}
           initial={{ opacity: 0.6 }}
           animate={{ opacity: 0 }}
           transition={{ duration: 0.5, ease: "easeOut" }}
           className="fixed inset-0 bg-white z-[100] pointer-events-none"
        />
      </AnimatePresence>

      {/* Top Navigation / Brand Rail */}
      <header className="flex justify-between items-center z-20 border-b border-white/10 pb-6">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#4285F4]"></div>
            <div className="w-3 h-3 rounded-full bg-[#EA4335]"></div>
            <div className="w-3 h-3 rounded-full bg-[#FBBC05]"></div>
            <div className="w-3 h-3 rounded-full bg-[#34A853]"></div>
          </div>
          <h1 className="text-sm font-medium tracking-[0.2em] uppercase opacity-70">Google I/O 2026</h1>
        </div>
        <div className="text-[10px] font-mono opacity-50 tracking-[0.2em] uppercase hidden sm:block">
          {autoProgress ? "Agent_OS_V4.2 // SYNCHRONIZING..." : "Agent_OS_V4.2 // STANDBY"}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10">
        {/* Sidebar Widgets */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-4 hidden lg:block">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass-panel p-4 w-52"
          >
            <p className="text-[9px] uppercase tracking-widest opacity-50 mb-3">Agent Status</p>
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-medium">Coder_Node</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-medium">UI_Synthesizer</span>
                <span className={`w-2 h-2 rounded-full bg-blue-500 ${autoProgress ? 'animate-pulse' : 'opacity-40'}`}></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-medium opacity-60">QA_Observer</span>
                <span className="w-2 h-2 rounded-full bg-white/20"></span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-4 w-52"
          >
            <p className="text-[9px] uppercase tracking-widest opacity-50 mb-1">Evolution Rate</p>
            <div className="text-xl font-mono text-white/90">
              {autoProgress ? (1.24 + Math.random() * 0.05).toFixed(2) : "0.00"} 
              <span className="text-[10px] opacity-40 uppercase ml-1">Tflops</span>
            </div>
          </motion.div>
        </div>

        {/* Central Display */}
        <div className="relative w-full max-w-4xl aspect-video flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.85, z: -100, filter: "blur(20px)" }}
                    animate={{ opacity: 1, scale: 1, z: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.2, z: 100, filter: "blur(20px)" }}
                    transition={{ 
                      duration: 0.9, 
                      ease: [0.16, 1, 0.3, 1],
                      staggerChildren: 0.1
                    }}
                    className="w-full h-full flex items-center justify-center relative perspective-[1000px]"
                >
                    <div className="relative flex flex-col items-center">
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            type: "spring", 
                            stiffness: 100, 
                            damping: 20,
                            delay: 0.1 
                          }}
                          className="text-[28vw] md:text-[240px] lg:text-[320px] font-extralight tracking-tighter leading-none text-gradient drop-shadow-[0_0_80px_rgba(255,255,255,0.1)]"
                        >
                            {current}
                        </motion.div>
                        <div className="absolute -bottom-16 md:-bottom-24 text-center w-full px-4">
                            <motion.h2 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="text-xl md:text-2xl font-light tracking-[0.4em] uppercase text-blue-400 mb-2"
                            >
                                {theme?.label}
                            </motion.h2>
                            <motion.p 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.4 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="text-[10px] uppercase tracking-[0.3em] font-medium"
                            >
                                Phase {current.toString().padStart(2, '0')}: {theme?.concept}
                            </motion.p>
                        </div>
                    </div>
                    {/* Unique Visual Background Overlay */}
                    <div className="absolute inset-0 pointer-events-none opacity-40">
                        {renderVisual()}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>

        {/* Interaction Hint & AI Prompter */}
        {!autoProgress && (
          <div className="absolute bottom-10 flex flex-col items-center gap-6 w-full max-w-sm">
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              className="flex items-center gap-2 animate-bounce cursor-pointer group"
              onClick={next}
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] group-hover:text-blue-400 transition-colors">Initialize Systems</span>
              <ChevronRight className="w-4 h-4 opacity-40" />
            </motion.div>

            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onSubmit={handleRestyle}
              className="w-full relative px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <input 
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="PROMPT SYSTEM STYLE..."
                className="w-full border-b border-white/20 bg-transparent py-2 text-center text-xs font-mono tracking-widest focus:outline-none focus:border-white/60 transition-colors placeholder:opacity-20"
              />
              {isRestyling && <Loader2 className="absolute right-8 top-1/2 -translate-y-1/2 w-3 h-3 animate-spin opacity-40" />}
            </motion.form>
          </div>
        )}
      </main>

      {/* Bottom Rail / Footer */}
      <footer className="mt-auto flex items-end justify-between border-t border-white/10 pt-6 z-20">
        <div className="flex gap-8 items-center">
          <div className="flex gap-2">
            {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => (
              <div 
                key={n}
                className={`progress-dot ${
                  n === current 
                    ? 'w-8 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]' 
                    : n > current 
                      ? 'bg-white/40' 
                      : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40 hidden md:block">
            The Agentic Shift in Software Development
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-[9px] opacity-40 uppercase tracking-[0.3em] mb-1">Event Window</div>
          <div className="text-xs md:text-sm font-light tracking-widest">MAY 19–20, 2026</div>
        </div>
      </footer>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-32 h-[1px] bg-gradient-to-l from-blue-500/30 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-0 w-48 h-[1px] bg-gradient-to-r from-emerald-500/20 to-transparent pointer-events-none"></div>
    </div>
  );
}
