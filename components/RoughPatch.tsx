import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const RoughPatch: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Transform values for the "glitch" to "gold" effect
  const wireframeOpacity = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);
  const goldOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.8, 1]);
  
  const textX = useTransform(scrollYProgress, [0.1, 0.5], [-50, 0]);

  return (
    <section id="experience" ref={targetRef} className="relative min-h-[120vh] bg-obsidian py-20 overflow-hidden">
      
      {/* Narrative Text */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 mb-20 relative z-20"
      >
        <motion.div style={{ x: textX }} className="border-l-4 border-violet-500 pl-6">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">The Rough Patch</h2>
            <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-xl">
                Every project begins in chaos. Loose wires, broken logic, and the void of the blank canvas.
                I thrive in this noise, assembling order from entropy.
            </p>
        </motion.div>
      </motion.div>

      {/* The Metamorphosis Centerpiece */}
      <div className="sticky top-24 h-[60vh] md:h-screen flex items-center justify-center w-full">
        
        {/* Adjusted aspect ratio for mobile to ensure height */}
        <motion.div style={{ scale }} className="relative w-full max-w-4xl h-[400px] md:h-auto md:aspect-video mx-4 sm:mx-6">
            
            {/* Layer 1: The Wireframe Glitch (Violet) */}
            <motion.div 
                style={{ opacity: wireframeOpacity }}
                className="absolute inset-0 border border-violet-500/50 bg-violet-900/10 backdrop-blur-sm z-10 flex items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 grid grid-cols-6 md:grid-cols-12 gap-2 opacity-30">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="h-full border-r border-violet-500/30" />
                    ))}
                </div>
                <div className="text-center z-10 px-4">
                    {/* Updated to text-violet-400 for better visibility */}
                    <h3 className="text-violet-400 font-mono text-3xl md:text-5xl animate-pulse tracking-widest drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">
                        ERROR_404
                    </h3>
                    <p className="text-violet-300 font-mono mt-4 text-sm md:text-base">INITIALIZING_SYSTEMS...</p>
                </div>
                {/* Random Glitch Bars */}
                <div className="absolute top-10 left-0 w-full h-2 bg-violet-500/40 animate-pulse" />
                <div className="absolute bottom-20 left-0 w-full h-1 bg-violet-500/40" />
            </motion.div>

            {/* Layer 2: The Golden Interface (Gold) */}
            <motion.div 
                style={{ opacity: goldOpacity }}
                className="absolute inset-0 border-2 border-radiantGold bg-obsidian shadow-[0_0_50px_rgba(255,215,0,0.2)] z-20 flex flex-col overflow-hidden"
            >
                {/* Header Mockup */}
                <div className="h-14 border-b border-radiantGold/20 flex items-center px-4 md:px-6 justify-between bg-white/5 shrink-0">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="h-2 w-24 md:w-32 bg-radiantGold/20 rounded-full" />
                </div>
                
                {/* Body Mockup */}
                <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row gap-6 overflow-hidden">
                    <div className="w-full md:w-1/3 space-y-4 hidden sm:block">
                        <div className="h-24 md:h-32 w-full bg-radiantGold/10 rounded-lg border border-radiantGold/20 flex items-center justify-center">
                            <span className="text-radiantGold text-4xl font-light">Aa</span>
                        </div>
                        <div className="h-4 w-full bg-white/10 rounded" />
                        <div className="h-4 w-3/4 bg-white/10 rounded" />
                    </div>
                    <div className="w-full md:w-2/3 space-y-4 flex flex-col h-full">
                         <div className="flex-1 bg-gradient-to-br from-radiantGold/20 to-transparent rounded-lg border border-radiantGold/10 relative p-6 flex flex-col justify-center">
                            <h4 className="text-xl md:text-2xl text-radiantGold font-bold mb-2">Pixel Perfection</h4>
                            <p className="text-white/60 text-sm">Transformed into a seamless user experience.</p>
                            
                            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 px-3 py-1.5 md:px-4 md:py-2 bg-radiantGold text-obsidian font-bold text-xs md:text-sm rounded">
                                SYSTEM OPTIMIZED
                            </div>
                         </div>
                    </div>
                </div>
            </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default RoughPatch;