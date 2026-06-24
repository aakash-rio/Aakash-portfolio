import { motion } from 'motion/react';
import { experience, projects } from '../data';
import { Briefcase, ArrowRight, ExternalLink } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Journey</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">Work Experience</h3>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {experience.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-card glass shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-accent group-hover:scale-110 transition-all">
                <Briefcase className="w-4 h-4 text-accent-dark" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl border border-white/5 group-hover:border-white/20 transition-colors">
                <div className="flex flex-col mb-4">
                  <span className="text-accent text-sm font-medium mb-1">{exp.year}</span>
                  <h4 className="text-xl font-display font-bold">{exp.role}</h4>
                  <span className="text-gray-400 text-sm">{exp.company}</span>
                </div>
                <ul className="space-y-2">
                  {exp.tasks.map((task, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-start">
                      <ArrowRight className="w-4 h-4 text-accent-dark mr-2 shrink-0 mt-0.5" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10 bg-card/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">Featured Projects</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => {
            const Icon = proj.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-accent opacity-5 blur-[50px] group-hover:opacity-20 transition-opacity" />
                
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-accent transition-all">
                  <Icon className="w-6 h-6 text-white group-hover:text-accent" />
                </div>
                
                <span className="text-xs font-medium uppercase tracking-wider text-accent-dark mb-2 block">{proj.category}</span>
                <h4 className="text-2xl font-display font-bold mb-4">{proj.title}</h4>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {proj.features.map((feature, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#" className="inline-flex items-center text-sm font-medium text-white hover:text-accent transition-colors mt-auto w-fit">
                  View Case Study
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
