import React from 'react';
import { Mail, Phone, Linkedin, ArrowUpCircle } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-obsidian border-t border-white/10 pt-20 pb-10 px-6 relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electricViolet/10 blur-[100px] -z-10" />
            
            <div className="max-w-4xl mx-auto text-center mb-16">
                 <h2 className="text-4xl font-bold text-white mb-8">Ready to start the journey?</h2>
                 <p className="text-gray-400 mb-10">Reach out for collaborations, questions, or just to say hello.</p>
                 
                 <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                    <a href="mailto:lakshmanan@indefine.in" className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group w-full md:w-auto justify-center">
                        <Mail className="text-violet-400 group-hover:scale-110 transition-transform" />
                        <span className="text-gray-300 group-hover:text-white font-medium">lakshmanan@indefine.in</span>
                    </a>
                    <a href="tel:9686635304" className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group w-full md:w-auto justify-center">
                        <Phone className="text-radiantGold group-hover:scale-110 transition-transform" />
                        <span className="text-gray-300 group-hover:text-white font-medium">9686635304</span>
                    </a>
                 </div>
            </div>

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 border-t border-white/5 pt-10">
                <p>&copy; {new Date().getFullYear()} Lakshmanan. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0 items-center">
                    <a href="https://www.linkedin.com/in/lakshmanan-annamalai/" target="_blank" rel="noopener noreferrer" className="hover:text-electricViolet transition-colors flex items-center gap-2">
                        <Linkedin size={18} /> LinkedIn
                    </a>
                    <button 
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                        className="hover:text-white transition-colors ml-4"
                        aria-label="Scroll to top"
                    >
                        <ArrowUpCircle size={24} />
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer;