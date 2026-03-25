import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video/Motion Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-pepsi-black/40 via-pepsi-black/20 to-pepsi-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=2000" 
          alt="Pepsi Splash"
          className="w-full h-full object-cover scale-110 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-pepsi-blue text-pepsi-blue text-xs font-bold uppercase tracking-[0.3em] mb-6 bg-pepsi-blue/10 backdrop-blur-md">
            The New Era of Flavor
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] mb-8 italic">
            TASTE THE <br />
            <span className="text-pepsi-blue">MOMENT</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 mb-12 font-medium">
            Turn up the volume on your day. Bold flavor, electric energy, and the pulse of pop culture in every drop.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary flex items-center gap-3 w-full sm:w-auto justify-center">
              Explore Flavors <ArrowRight size={20} />
            </button>
            <button className="btn-outline flex items-center gap-3 w-full sm:w-auto justify-center">
              <Play size={20} fill="currentColor" /> See What's New
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-20 bottom-20 w-64 h-64 bg-pepsi-blue/20 blur-[100px] rounded-full z-10"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-40 w-80 h-80 bg-pepsi-red/10 blur-[120px] rounded-full z-10"
      />
    </section>
  );
};
