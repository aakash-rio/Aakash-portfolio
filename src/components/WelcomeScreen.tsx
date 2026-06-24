import { motion } from 'motion/react';
import { useEffect } from 'react';

export function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // Show the welcome screen for a set duration before triggering exit
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="welcome-screen"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-card border-x-4 border-accent"
    >
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
          className="text-4xl md:text-7xl font-display font-bold text-accent tracking-widest uppercase"
        >
          Welcome
        </motion.h1>
      </div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '200px' }}
        transition={{ delay: 1, duration: 0.6, ease: 'easeOut' }}
        className="h-0.5 bg-accent-dark mt-6"
      />
    </motion.div>
  );
}
