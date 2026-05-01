import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Deep Space Base */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Dynamic Gradients */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute -top-[200px] -left-[200px] w-[600px] h-[600px] rounded-full blur-[120px] bg-blue-900/40"
      />
      
      <motion.div 
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute -bottom-[100px] -right-[100px] w-[500px] h-[500px] rounded-full blur-[100px] bg-emerald-900/30"
      />

      {/* Floating Shards */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            rotate: Math.random() * 360,
            opacity: 0
          }}
          animate={{
            x: [null, (Math.random() - 0.5) * 200 + 'vw'],
            y: [null, (Math.random() - 0.5) * 200 + 'vh'],
            rotate: [null, Math.random() * 720],
            opacity: [0, 0.05, 0]
          }}
          transition={{
            duration: 30 + Math.random() * 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute w-64 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm"
        />
      ))}

      {/* Spotlight following cursor (handled in App, but base layer here) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.4)_100%)] opacity-60" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Grain / Noise Filter */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </div>
  );
};
