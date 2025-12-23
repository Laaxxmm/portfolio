import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import RoughPatch from './components/RoughPatch';
import TechConstellation from './components/TechConstellation';
import Services from './components/Services';
import AutomationGarden from './components/AutomationGarden';
import Footer from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState('hero');

  // Optimized Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'experience', 'stack', 'services', 'automation'];
      
      // Find the section that is currently most visible
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if the element is within the middle of the viewport
          return rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Start', color: 'bg-violet-500', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.6)]' },
    { id: 'experience', label: 'Experience', color: 'bg-radiantGold', text: 'text-obsidian', glow: 'shadow-[0_0_20px_rgba(255,215,0,0.6)]' },
    { id: 'stack', label: 'Stack', color: 'bg-blue-500', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.6)]' },
    { id: 'services', label: 'Services', color: 'bg-pink-500', glow: 'shadow-[0_0_20px_rgba(236,72,153,0.6)]' },
    { id: 'automation', label: 'Automation', color: 'bg-emeraldGreen', text: 'text-obsidian', glow: 'shadow-[0_0_20px_rgba(80,200,120,0.6)]' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-obsidian min-h-screen text-white selection:bg-violet-500 selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-radiantGold to-emeraldGreen origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation - Optimized for Mobile */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 p-1.5 rounded-full bg-obsidian/85 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 w-[92%] md:w-auto max-w-2xl">
        <div className="overflow-x-auto no-scrollbar flex items-center md:justify-center">
            {/* Inner container to ensure flex behavior works well with scroll */}
            <div className="flex gap-1 md:gap-2 px-1 min-w-full md:min-w-0 justify-between md:justify-center">
                {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`relative px-3 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-mono transition-all duration-300 whitespace-nowrap flex-shrink-0
                                ${isActive 
                                    ? (item.text || 'text-white') + ' font-extrabold' 
                                    : 'text-gray-400 hover:text-white font-medium'
                                }
                            `}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-pill"
                                    className={`absolute inset-0 rounded-full ${item.color} ${item.glow} -z-10`}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className={`relative z-10 tracking-wide ${isActive ? 'drop-shadow-sm' : ''}`}>
                                {item.label.toUpperCase()}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
      </nav>

      <main>
        <Hero />
        <RoughPatch />
        <TechConstellation />
        <Services />
        <AutomationGarden />
      </main>

      <Footer />
    </div>
  );
}

export default App;