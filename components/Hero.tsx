import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Layers, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const colors = ['#4B0082', '#FFD700', '#8B5CF6', '#ffffff'];

    class Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      opacity: number;

      constructor() {
        this.x = canvas!.width / 2;
        this.y = canvas!.height / 2;
        this.size = Math.random() * 2 + 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.5 + 0.1;
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        this.opacity = 0;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Fade in near center, fade out near edges
        const distanceFromCenter = Math.sqrt(
          Math.pow(this.x - canvas!.width / 2, 2) + Math.pow(this.y - canvas!.height / 2, 2)
        );
        const maxDist = Math.max(canvas!.width, canvas!.height) / 2;
        
        if (distanceFromCenter < 50) {
            this.opacity = Math.min(this.opacity + 0.02, 1);
        } else if (distanceFromCenter > maxDist - 100) {
            this.opacity = Math.max(this.opacity - 0.01, 0);
        } else {
            this.opacity = Math.min(this.opacity + 0.01, 1);
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity * 0.6; // Keep it subtle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 100; i++) { // Initial batch
        particles.push(new Particle());
        // Randomize start positions slightly for initial batch so they aren't all at absolute center
        const p = particles[i];
        p.x += (Math.random() - 0.5) * 200;
        p.y += (Math.random() - 0.5) * 200;
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Add new particles occasionally
      if (Math.random() < 0.1) {
          particles.push(new Particle());
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Remove particles that are off screen or transparent
        const p = particles[i];
        if (
            p.x < 0 || p.x > canvas.width || 
            p.y < 0 || p.y > canvas.height || 
            p.opacity <= 0
        ) {
            particles.splice(i, 1);
            i--;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-obsidian">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-violet-gradient opacity-60 mix-blend-screen" />
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-electricViolet/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-electricViolet/20 rounded-full blur-[100px]" />
      </div>

      {/* Particle Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 opacity-80 pointer-events-none"
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Improved Visibility: Lightened text color and added subtle background opacity */}
          <span className="inline-block py-1.5 px-4 rounded-full bg-violet-900/40 border border-violet-500/50 text-violet-200 text-xs md:text-sm font-mono tracking-widest mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            EST. 2012 • BANGALORE
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 text-white"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          12 Years. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-white">
            Chaos to Code.
          </span>
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          I am <span className="text-white font-semibold">Lakshmanan</span>. 
          Architect of <span className="text-radiantGold font-medium">30+ Websites</span>, <span className="text-radiantGold font-medium">25+ Web Apps</span>, 
          and <span className="text-emeraldGreen font-medium">20+ AI Automations</span>.
          Navigating the void between design and logic.
        </motion.p>

        {/* Floating Abstract Icons - Lightened colors for visibility */}
        <div className="absolute top-1/2 left-10 hidden lg:block opacity-40">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
             <Layers size={48} className="text-violet-400" />
          </motion.div>
        </div>
        <div className="absolute top-1/3 right-10 hidden lg:block opacity-40">
          <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5 }}>
             <Cpu size={48} className="text-radiantGold" />
          </motion.div>
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full px-4 sm:px-0"
        >
            <button 
                onClick={() => {
                  const el = document.getElementById('stack');
                  if(el) el.scrollIntoView({behavior: 'smooth'});
                }}
                className="w-full sm:w-auto group relative px-8 py-4 bg-white text-obsidian font-bold text-lg rounded-none overflow-hidden transition-all hover:bg-radiantGold hover:shadow-[0_0_20px_rgba(255,215,0,0.5)]"
            >
                <span className="relative z-10">View Skills</span>
                <div className="absolute inset-0 h-full w-full scale-0 rounded transition-all duration-300 group-hover:scale-100 group-hover:bg-radiantGold/100" />
            </button>
            <button 
                onClick={() => {
                  const el = document.getElementById('contact');
                  if(el) el.scrollIntoView({behavior: 'smooth'});
                }}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-medium hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm"
            >
                Contact Me
            </button>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;