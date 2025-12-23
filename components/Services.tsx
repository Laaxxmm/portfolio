import React from 'react';
import { motion } from 'framer-motion';
import { Globe, AppWindow, Smartphone, Bot, Terminal, Zap } from 'lucide-react';

const services = [
  {
    title: "Web Development",
    description: "High-performance, SEO-optimized websites built with modern frameworks tailored to your brand identity.",
    icon: Globe,
    color: "text-blue-400",
    border: "group-hover:border-blue-500/50",
    bg: "group-hover:bg-blue-500/10"
  },
  {
    title: "Web App Development",
    description: "Scalable, interactive web applications with complex logic, ensuring smooth user experiences and robust functionality.",
    icon: AppWindow,
    color: "text-violet-400",
    border: "group-hover:border-violet-500/50",
    bg: "group-hover:bg-violet-500/10"
  },
  {
    title: "App Development",
    description: "Native and cross-platform mobile applications for iOS and Android, designed for performance and engagement.",
    icon: Smartphone,
    color: "text-pink-400",
    border: "group-hover:border-pink-500/50",
    bg: "group-hover:bg-pink-500/10"
  },
  {
    title: "AI & N8N Automations",
    description: "Intelligent workflows using N8N and AI integrations to automate repetitive tasks and streamline business logic.",
    icon: Bot,
    color: "text-emerald-400",
    border: "group-hover:border-emerald-500/50",
    bg: "group-hover:bg-emerald-500/10"
  },
  {
    title: "Tools Development",
    description: "Custom internal tools, scripts, and dashboards developed to accelerate operational efficiency and solve specific problems.",
    icon: Terminal,
    color: "text-radiantGold",
    border: "group-hover:border-radiantGold/50",
    bg: "group-hover:bg-radiantGold/10"
  }
];

const Services: React.FC = () => {
    return (
        <section id="services" className="py-24 px-6 bg-obsidian relative overflow-hidden">
             {/* Background accents */}
             <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-violet-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-emerald-900/10 rounded-full blur-[100px]" />
             </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What I Build</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Tailored solutions bridging the gap between creative design and technical excellence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            className={`group p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 ${service.border}`}
                        >
                            <div className={`p-4 rounded-xl bg-white/5 w-fit mb-6 ${service.color} ${service.bg} transition-colors ring-1 ring-white/10`}>
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white transition-colors">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                    
                    {/* Decorative placeholder card to fill grid if needed, or just let it flow naturally. 
                        For 5 items, the last row will have 2 items centered if we use flex/grid tricks, 
                        but standard grid alignment is also fine. */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="hidden lg:flex items-center justify-center p-8 rounded-2xl border border-dashed border-white/10"
                    >
                         <p className="text-gray-500 text-center text-sm">Have a custom request?<br/>Let's discuss it.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Services;