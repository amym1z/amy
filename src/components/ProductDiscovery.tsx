import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PEPSI_PRODUCTS } from '@/src/constants';
import { ArrowLeft, ArrowRight, Zap } from 'lucide-react';

export const ProductDiscovery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % PEPSI_PRODUCTS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + PEPSI_PRODUCTS.length) % PEPSI_PRODUCTS.length);

  const activeProduct = PEPSI_PRODUCTS[activeIndex];

  return (
    <section id="products" className="py-24 bg-pepsi-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black italic mb-4">Choose Your <br /> <span className="text-pepsi-blue">Vibe</span></h2>
            <p className="text-white/50 max-w-md">From the classic pulse to the zero-sugar edge, find the flavor that fits your rhythm.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={prev} className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-pepsi-black transition-all">
              <ArrowLeft size={24} />
            </button>
            <button onClick={next} className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-pepsi-black transition-all">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Image Display */}
          <div className="relative aspect-square flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="relative z-10 w-full max-w-md"
              >
                <img 
                  src={activeProduct.image} 
                  alt={activeProduct.name}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-6 -right-6 bg-pepsi-red p-4 rounded-full shadow-xl"
                >
                  <Zap size={32} fill="white" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            
            {/* Background Glow */}
            <div 
              className="absolute inset-0 blur-[150px] opacity-30 transition-colors duration-700"
              style={{ backgroundColor: activeProduct.color }}
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-pepsi-blue font-bold uppercase tracking-widest mb-4 block">
                  {activeProduct.vibe}
                </span>
                <h3 className="text-5xl md:text-7xl font-black mb-6 italic">{activeProduct.name}</h3>
                <p className="text-xl text-white/70 mb-8 leading-relaxed">
                  {activeProduct.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-12">
                  {activeProduct.attributes.map(attr => (
                    <span key={attr} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium">
                      {attr}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn-primary">Discover Flavor</button>
                  <button className="btn-outline">Find Near Me</button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
