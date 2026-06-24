import { motion } from 'motion/react';
import { personalInfo } from '../data';

export function Marquee() {
  return (
    <div className="w-full bg-card border-y border-white/5 py-6 overflow-hidden flex relative z-10">
      <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-background to-transparent z-10" />
      
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {[...personalInfo.techStack, ...personalInfo.techStack, ...personalInfo.techStack].map((tech, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="text-xl md:text-2xl font-display font-medium text-gray-500 hover:text-white transition-colors cursor-default">
              {tech}
            </span>
            <span className="mx-8 text-accent opacity-50">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {personalInfo.stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center group hover:bg-white/[0.02] transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
