import React from 'react';
import { Instagram, Twitter, Youtube, Facebook, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-pepsi-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-full pepsi-gradient" />
              <span className="text-2xl font-black tracking-tighter uppercase italic">Pepsi</span>
            </div>
            <p className="text-white/40 mb-8 max-w-xs">Stay in the pulse. Join the Pepsi community and never miss a beat of flavor or culture.</p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-pepsi-blue hover:border-pepsi-blue transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Products</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Pepsi Classic</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pepsi Zero Sugar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pepsi Mango</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Diet Pepsi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Explore</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Music Hub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sports</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gaming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-full h-14 px-6 focus:outline-none focus:border-pepsi-blue transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-pepsi-blue rounded-full text-xs font-bold uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
          
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            © 2026 PepsiCo, Inc. All Rights Reserved.
          </div>

          <button 
            onClick={scrollToTop}
            className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};
