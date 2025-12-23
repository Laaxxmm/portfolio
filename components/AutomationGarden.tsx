import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Bot } from 'lucide-react';

const AutomationGarden: React.FC = () => {
  return (
    <section id="automation" className="relative min-h-screen py-24 px-4 sm:px-6 overflow-hidden">
      {/* Background Transition handled by parent or local gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#051a0d] to-[#0A0A0A] z-0" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emeraldGreen/10 border border-emeraldGreen/40 rounded-full text-emeraldGreen mb-6"
          >
            <Bot size={18} />
            <span className="text-sm font-semibold tracking-wide">THE AUTOMATION GARDEN</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6"
          >
            <span className="text-emeraldGreen">Growth</span> on Autopilot.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Where manual chaos transforms into automated harmony.
            My AI workflows don't just save time; they create abundance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            
            {/* The Manual Way (Left) */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8 }}
                className="bg-neutral-900/50 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all hover:scale-[1.02] hover:shadow-2xl"
            >
                <div className="flex items-center justify-between mb-6 md:mb-8">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-300">The Old Way</h3>
                    <XCircle className="text-red-500" />
                </div>
                <ul className="space-y-4">
                    {["Manual Data Entry", "Siloed Communication", "Human Error Risks", "Static Interfaces", "Hours Lost/Week"].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-500 line-through decoration-red-500/50 text-sm md:text-base">
                            <span className="w-2 h-2 rounded-full bg-red-900 shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            </motion.div>

            {/* The Automated Way (Right) */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(80,200,120,0.2)" }}
                className="bg-emerald-950/30 border border-emeraldGreen/30 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(80,200,120,0.1)] relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-emeraldGreen/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex items-center justify-between mb-6 md:mb-8 relative z-10">
                    <h3 className="text-xl md:text-2xl font-bold text-white">The AI Driven Future</h3>
                    <CheckCircle2 className="text-emeraldGreen" />
                </div>
                <ul className="space-y-4 relative z-10">
                    {[
                        "Instant Data Sync", 
                        "Unified Workflows", 
                        "Predictive Analytics", 
                        "Adaptive UI", 
                        "20+ Hours Saved/Week"
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-white font-medium text-sm md:text-base">
                            <div className="p-1 rounded-full bg-emeraldGreen/20 shrink-0">
                                <CheckCircle2 size={14} className="text-emeraldGreen" />
                            </div>
                            {item}
                        </li>
                    ))}
                </ul>

                <button className="mt-8 w-full py-4 bg-emeraldGreen text-obsidian font-bold rounded hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(80,200,120,0.4)]">
                    Start Your Transformation <ArrowRight size={18} />
                </button>
            </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AutomationGarden;