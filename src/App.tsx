/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee, Stats } from './components/StatsAndMarquee';
import { About, Skills } from './components/AboutAndSkills';
import { Experience, Projects } from './components/ExperienceAndProjects';
import { Services, Testimonials } from './components/ServicesAndTestimonials';
import { Contact, Footer } from './components/ContactAndFooter';
import { WelcomeScreen } from './components/WelcomeScreen';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  // Prevent scrolling while welcome screen is active
  useEffect(() => {
    if (showWelcome) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showWelcome]);

  return (
    <div className="min-h-screen bg-background selection:bg-accent selection:text-black">
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen onComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {/* Global Background Noise / Grain overlay for texture */}
      <div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      <div className={`transition-opacity duration-1000 ${showWelcome ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />
        
        <main>
          <Hero />
          <Marquee />
          <Stats />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Services />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
