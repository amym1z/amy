import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductDiscovery } from './components/ProductDiscovery';
import { CultureHub } from './components/CultureHub';
import { PersonalityQuiz } from './components/PersonalityQuiz';
import { Sustainability } from './components/Sustainability';
import { StoreLocator } from './components/StoreLocator';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-pepsi-blue z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Social Proof Bar */}
        <div className="bg-pepsi-blue py-6 overflow-hidden whitespace-nowrap border-y border-white/10">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-20 items-center"
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 text-2xl font-black italic uppercase tracking-tighter text-white/90">
                <span>#PepsiPulse</span>
                <div className="w-2 h-2 bg-white rounded-full" />
                <span>Live For Now</span>
                <div className="w-2 h-2 bg-white rounded-full" />
                <span>Taste The Moment</span>
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            ))}
          </motion.div>
        </div>

        <ProductDiscovery />
        
        <CultureHub />
        
        <PersonalityQuiz />
        
        <Sustainability />
        
        <StoreLocator />
      </main>

      <Footer />
    </div>
  );
}
