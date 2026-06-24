import { motion } from 'motion/react';
import { personalInfo } from '../data';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Get In Touch</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold mb-6">Let's Build Something Great.</h3>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Whether you need cloud architecture, a robust CI/CD pipeline, or AI integrations, I'm here to help. Reach out via email or phone.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center space-x-4 p-6 glass rounded-2xl border border-white/5 hover:border-accent transition-all group w-full md:w-auto min-w-[300px]">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                <Mail className="text-gray-300 group-hover:text-accent transition-colors" />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400">Email</div>
                <div className="font-medium">{personalInfo.email}</div>
              </div>
            </a>
            
            <a href={`tel:${personalInfo.phone}`} className="flex items-center space-x-4 p-6 glass rounded-2xl border border-white/5 hover:border-accent transition-all group w-full md:w-auto min-w-[300px]">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                <Phone className="text-gray-300 group-hover:text-accent transition-colors" />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400">Phone</div>
                <div className="font-medium">{personalInfo.phone}</div>
              </div>
            </a>
          </div>

          <div className="flex justify-center space-x-6 pt-12">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full glass border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full glass border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 relative z-10 bg-card">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Built with React & Tailwind</p>
      </div>
    </footer>
  );
}
