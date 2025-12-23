import React from 'react';
import { motion } from 'framer-motion';
import { Figma, Code, Database, Smartphone, Layout, Box, Globe, Cpu } from 'lucide-react';

const TechConstellation: React.FC = () => {
  const container = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        duration: 0.8
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  const hoverEffect = {
    scale: 1.02,
    y: -5,
    boxShadow: "0px 10px 30px -10px rgba(75, 0, 130, 0.5)",
    transition: { type: "spring" as const, stiffness: 300 }
  };

  return (
    <section id="stack" className="relative min-h-screen bg-obsidian py-24 px-4 md:px-12 flex flex-col items-center">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electricViolet/10 rounded-full blur-[150px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 max-w-3xl relative z-10"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">The Tech Constellation</h2>
        <p className="text-gray-400 text-sm sm:text-base">
          A universe of tools orbiting a central core of problem-solving.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-3 gap-4 w-full max-w-6xl h-auto md:h-[600px]"
      >
        
        {/* Large Card: Frontend Core */}
        <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-2 row-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 md:p-8 flex flex-col justify-between hover:border-radiantGold/50 transition-colors duration-500 min-h-[250px]"
        >
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
                <Code size={120} className="w-20 h-20 md:w-32 md:h-32" />
            </div>
            <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Frontend Engineering</h3>
                <p className="text-gray-400 text-sm md:text-base">React, TypeScript, Next.js, Tailwind.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                 <span className="px-3 py-1 bg-white/10 rounded-full text-xs">React 18</span>
                 <span className="px-3 py-1 bg-white/10 rounded-full text-xs">HTML5/CSS3</span>
                 <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Framer Motion</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-electricViolet/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </motion.div>

        {/* Medium Card: Design */}
        <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-1 row-span-1 relative group rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 flex flex-col items-center justify-center hover:bg-white/10 transition-all min-h-[200px]"
        >
            <Figma size={48} className="text-pink-500 mb-4" />
            <h4 className="text-lg md:text-xl font-bold">Figma & XD</h4>
            <p className="text-xs text-gray-400 mt-2 text-center">High-fidelity Prototyping</p>
        </motion.div>

         {/* Medium Card: Mobile */}
         <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-1 row-span-1 md:row-span-2 relative group rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 flex flex-col justify-end overflow-hidden min-h-[200px]"
        >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/20 rounded-full blur-xl" />
            <Smartphone size={40} className="text-blue-400 mb-4 relative z-10" />
            <h4 className="text-lg md:text-xl font-bold relative z-10">Mobile Native</h4>
            <ul className="text-sm text-gray-400 mt-2 space-y-1 relative z-10">
                <li>• Flutter</li>
                <li>• React Native</li>
                <li>• Xcode / Swift</li>
            </ul>
        </motion.div>

        {/* Small Card: CMS */}
        <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-1 row-span-1 relative group rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 flex items-center gap-4 hover:border-blue-500/50 transition-colors min-h-[120px]"
        >
            <Layout size={32} className="text-blue-300" />
            <div>
                <h4 className="font-bold text-lg">WordPress</h4>
                <p className="text-xs text-gray-400">Headless & Custom</p>
            </div>
        </motion.div>

        {/* Wide Card: Backend */}
        <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-2 row-span-1 relative group rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 flex items-center justify-between overflow-hidden min-h-[150px]"
        >
             <div className="z-10">
                <h3 className="text-xl md:text-2xl font-bold text-radiantGold">Backend Logic</h3>
                <p className="text-xs md:text-sm text-gray-300 mt-1">Node.js, Express, Postgres, MongoDB</p>
             </div>
             <Database size={64} className="text-gray-700 group-hover:text-radiantGold transition-colors duration-300 z-10 w-12 h-12 md:w-16 md:h-16" />
             <div className="absolute inset-0 bg-radiantGold/5 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
        </motion.div>

        {/* Tall Card: AI */}
        <motion.div 
            variants={item} 
            whileHover={hoverEffect}
            className="col-span-1 md:col-span-2 row-span-1 relative group rounded-3xl bg-gradient-to-r from-emerald-900/40 to-obsidian border border-emerald-500/30 backdrop-blur-xl p-6 flex items-center justify-between min-h-[150px]"
        >
            <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-full">
                    <Cpu size={32} className="text-emeraldGreen" />
                </div>
                <div>
                    <h3 className="text-lg md:text-xl font-bold text-emeraldGreen">AI Integration</h3>
                    <p className="text-xs md:text-sm text-gray-400">Gemini, OpenAI, Automation</p>
                </div>
            </div>
             <Globe className="text-emerald-800 opacity-20 group-hover:opacity-50 group-hover:rotate-180 transition-all duration-700 w-16 h-16 md:w-20 md:h-20" />
        </motion.div>

      </motion.div>
    </section>
  );
};

export default TechConstellation;