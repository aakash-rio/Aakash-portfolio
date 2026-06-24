import { motion } from 'motion/react';
import { personalInfo } from '../data';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden text-center">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-dark/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-black/10 glass mb-8 shadow-sm">
            <span className="text-accent animate-pulse">✦</span>
            <span className="text-xs font-bold text-black/80 uppercase tracking-widest">Crafting the Future with AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
            Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-700 font-medium mb-6 leading-relaxed">
            {personalInfo.role}
          </h2>
          
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            {personalInfo.bio}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#projects" className="px-8 py-4 bg-white text-black border border-black/10 rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center group shadow-sm">
              View Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
