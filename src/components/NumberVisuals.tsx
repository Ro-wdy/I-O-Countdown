import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface VisualProps {
  color: string;
}

// 10: Minimal Origin - Pulsing Glow with Rotating Ring and Light Sweeps
export const Visual10: React.FC<VisualProps> = ({ color }) => (
  <motion.div 
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    className="relative flex items-center justify-center"
  >
    <motion.div
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute w-[40vw] h-[40vw] rounded-full blur-[80px]"
      style={{ backgroundColor: color }}
    />
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      className="absolute w-[30vw] h-[30vw] border border-white/5 rounded-full"
    />
    <motion.div 
      animate={{ rotate: -360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      className="absolute w-[35vw] h-[35vw] border border-white/5 rounded-full border-dashed"
    />
    <h1 className="text-[20vw] font-display font-light leading-none z-10 drop-shadow-2xl tracking-tighter">10</h1>
  </motion.div>
);

// 9: Flow - Data Streams (Canvas)
export const Visual9: React.FC<VisualProps> = ({ color }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: any[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 0.5 + Math.random() * 1.5,
        size: 0.5 + Math.random() * 1.5,
        opacity: 0.1 + Math.random() * 0.4
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      particles.forEach(p => {
        p.x += p.speed;
        if (p.x > canvas.width) p.x = 0;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />
      <h1 className="text-[20vw] font-display font-light leading-none z-10 italic drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]">9</h1>
    </div>
  );
};

// 8: Infinity - Loop Animation
export const Visual8: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
      <motion.svg 
        viewBox="0 0 100 100" 
        className="absolute w-[40vw] h-[40vw] opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <path 
          d="M30 50 Q30 30 50 30 T70 50 Q70 70 50 70 T30 50" 
          fill="none" 
          stroke={color} 
          strokeWidth="0.5"
          strokeDasharray="2 1"
        />
      </motion.svg>
      <h1 className="text-[20vw] font-display font-medium leading-none z-10">8</h1>
    </div>
  );
};

// 7: Neural - Nodes and Connections
export const Visual7: React.FC<VisualProps> = ({ color }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const resize = () => {
          canvas.width = 600;
          canvas.height = 600;
        };
        resize();
        const nodes = Array.from({length: 20}, () => ({
            x: Math.random() * 600,
            y: Math.random() * 600,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
        }));
        let frame: number;
        const draw = () => {
            ctx.clearRect(0,0,600,600);
            nodes.forEach(n => {
                n.x += n.vx;
                n.y += n.vy;
                if(n.x < 0 || n.x > 600) n.vx *= -1;
                if(n.y < 0 || n.y > 600) n.vy *= -1;
                
                // Draw node with glow
                ctx.beginPath();
                ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = color;
                ctx.fill();
                ctx.shadowBlur = 0;
            });
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.5;
            for(let i=0; i<nodes.length; i++) {
                for(let j=i+1; j<nodes.length; j++) {
                    const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
                    if(dist < 150) {
                        ctx.globalAlpha = (1 - (dist / 150)) * 0.3;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            }
            frame = requestAnimationFrame(draw);
        };
        draw();
        return () => cancelAnimationFrame(frame);
    }, [color]);

    return (
        <div className="relative flex items-center justify-center">
            <canvas ref={canvasRef} className="absolute w-[80vw] h-[80vw] opacity-30" />
            <h1 className="text-[20vw] font-display font-bold leading-none z-10 text-red-500">7</h1>
        </div>
    );
};

// 6: Voice - Reactive Waveform (Microphone Enhanced)
export const Visual6: React.FC<VisualProps> = ({ color }) => {
  const [volumes, setVolumes] = useState<number[]>(new Array(12).fill(40));
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startAudio = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        const source = audioContextRef.current.createMediaStreamSource(stream);
        source.connect(analyserRef.current);
        analyserRef.current.fftSize = 64;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        
        const update = () => {
          if (analyserRef.current) {
            analyserRef.current.getByteFrequencyData(dataArray);
            const newVolumes = Array.from(dataArray.slice(0, 12)).map(v => Math.max(20, v / 2));
            setVolumes(newVolumes);
          }
          animationRef.current = requestAnimationFrame(update);
        };
        update();
      } catch (err) {
        console.log("Microphone access denied or not available", err);
        // Fallback to auto-animation is handled by the initial state and lack of analyser
      }
    };

    startAudio();

    return () => {
      if (stream) stream.getTracks().forEach(t => t.stop());
      if (audioContextRef.current) audioContextRef.current.close();
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute flex gap-2 items-center justify-center h-48">
        {volumes.map((vol, i) => (
          <motion.div
            key={i}
            animate={{
              height: analyserRef.current ? vol : [20, 100, 40, 120, 20],
            }}
            transition={analyserRef.current ? { type: "spring", stiffness: 300, damping: 30 } : {
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
            className="w-2 rounded-full"
            style={{ backgroundColor: color, opacity: 0.6 }}
          />
        ))}
      </div>
      <h1 className="text-[20vw] font-display font-medium leading-none z-10 drop-shadow-[0_0_20px_rgba(251,188,5,0.3)]">6</h1>
    </div>
  );
};

// 5: Entropy - Glitchy Chaos
export const Visual5: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        animate={{
          x: [-2, 2, -3, 3, 0],
          y: [1, -1, 2, -2, 0],
          filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
        }}
        transition={{ duration: 0.2, repeat: Infinity }}
      >
        <h1 className="text-[20vw] font-display font-black leading-none z-10 tracking-widest text-purple-500">5</h1>
      </motion.div>
      <motion.div
        className="absolute text-[20vw] font-display font-black leading-none opacity-50 text-cyan-400"
        animate={{ x: [5, -5, 5], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 0.1, repeat: Infinity }}
      >5</motion.div>
    </div>
  );
};

// 4: Structure - Geometry
export const Visual4: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute grid grid-cols-2 gap-4 w-96 h-96 opacity-20">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              rotate: [0, 90, 180, 270, 360],
              borderRadius: ["20%", "50%", "20%"]
            }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
            className="border-2 border-cyan-400"
          />
        ))}
      </div>
      <h1 className="text-[20vw] font-display font-medium leading-none z-10">4</h1>
    </div>
  );
};

// 3: Velocity - Motion Trails
export const Visual3: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
       <div className="absolute flex flex-col gap-4 w-full items-center">
         {[...Array(5)].map((_, i) => (
            <motion.div
                key={i}
                initial={{ x: -500, opacity: 0 }}
                animate={{ x: 500, opacity: [0, 0.5, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="h-[2px] w-full bg-orange-500 blur-sm"
            />
         ))}
       </div>
      <h1 className="text-[20vw] font-display font-black italic leading-none z-10 text-orange-600 drop-shadow-[10px_10px_0px_rgba(0,0,0,0.5)]">3</h1>
    </div>
  );
};

// 2: Synthesis - Merging
export const Visual2: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        animate={{ x: [-100, 0, -100] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-40 h-40 rounded-full bg-pink-500/20 blur-xl"
      />
      <motion.div
        animate={{ x: [100, 0, 100] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-40 h-40 rounded-full bg-blue-500/20 blur-xl"
      />
      <h1 className="text-[20vw] font-display font-medium leading-none z-10">2</h1>
    </div>
  );
};

// 1: Singularity - Light Collapse with Shockwave
export const Visual1: React.FC<VisualProps> = ({ color }) => {
  return (
    <div className="relative flex items-center justify-center">
       {/* Collapsing Rings */}
       {[...Array(3)].map((_, i) => (
         <motion.div
            key={i}
            initial={{ scale: 4, opacity: 0 }}
            animate={{ scale: 0, opacity: [0, 0.3, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "circIn",
              delay: i * 0.5 
            }}
            className="absolute w-[60vw] h-[60vw] rounded-full border border-white/30"
          />
       ))}
       
       <motion.div
        animate={{
            boxShadow: ["0 0 40px #fff", "0 0 140px #fff", "0 0 40px #fff"],
            scale: [1, 1.4, 1]
        }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        className="bg-white w-6 h-6 rounded-full z-20 shadow-[0_0_60px_rgba(255,255,255,0.8)]"
      />
      
      {/* Shockwave */}
      <motion.div
        animate={{
          scale: [0, 1.5],
          opacity: [0.8, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeOut"
        }}
        className="absolute w-[40vw] h-[40vw] rounded-full border-2 border-white/20 blur-sm"
      />

      <h1 className="text-[20vw] font-display font-black leading-none z-10 italic mr-8">1</h1>
    </div>
  );
};
