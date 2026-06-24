import { motion } from 'motion/react';
import { services, testimonials } from '../data';
import { Quote } from 'lucide-react';

export function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Offerings</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">How I Can Help</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-2xl border border-white/5 hover:border-white/20 hover:bg-white/[0.02] transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-gradient-accent transition-all">
                  <Icon className="w-6 h-6 text-gray-300 group-hover:text-white" />
                </div>
                <h4 className="text-xl font-display font-bold mb-3">{service.title}</h4>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 relative z-10 bg-card/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium tracking-widest text-accent uppercase mb-4">Feedback</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">What Clients Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl border border-white/5 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5" />
              <p className="text-gray-300 text-lg leading-relaxed mb-8 italic relative z-10">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center font-bold text-sm mr-4 text-black">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <h5 className="font-display font-bold">{testimonial.author}</h5>
                  <span className="text-sm text-accent">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
