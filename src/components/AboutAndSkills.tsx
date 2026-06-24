import { motion } from 'motion/react';
import { personalInfo, skills, certifications } from '../data';
import { CheckCircle, Award } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">About Me</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">Building Bridges Between Tech & Business</h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            {personalInfo.about}
          </p>
          
          <div className="space-y-4">
            {certifications.map((cert, i) => (
              <div key={i} className="flex items-center space-x-3 text-gray-300">
                <Award className="text-accent-dark w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-accent rounded-3xl blur-[30px] opacity-20" />
          <div className="glass border border-white/10 rounded-3xl p-8 relative">
            {/* Simulated GitHub Activity Graph */}
            <h4 className="text-lg font-medium mb-6 flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2" />
              Recent Activity
            </h4>
            <div className="grid grid-cols-12 gap-2 opacity-80">
              {Array.from({ length: 60 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-full aspect-square rounded-sm ${
                    Math.random() > 0.7 
                      ? 'bg-accent/80' 
                      : Math.random() > 0.4 
                        ? 'bg-accent/40' 
                        : 'bg-white/5'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4 text-center">Simulated contribution graph</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Skills() {
  const categories = [
    { title: "Cloud Architecture", data: skills.cloud },
    { title: "DevOps & Automation", data: skills.devops },
    { title: "AI & Development", data: skills.development },
    { title: "Monitoring & OS", data: skills.monitoring }
  ];

  return (
    <section id="skills" className="py-24 relative z-10 bg-card/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">Technical Arsenal</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <h4 className="text-xl font-display font-semibold mb-6 text-white group-hover:text-accent transition-colors">
                {cat.title}
              </h4>
              <ul className="space-y-4">
                {cat.data.map((skill, i) => (
                  <li key={i} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors">
                    <CheckCircle className="w-4 h-4 text-accent-dark mr-3 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
