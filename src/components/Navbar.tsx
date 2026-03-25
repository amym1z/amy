import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search, MapPin, ShoppingBag } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Campaigns', href: '#campaigns' },
    { name: 'Culture', href: '#culture' },
    { name: 'Sustainability', href: '#impact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "glass-nav py-4" : "bg-transparent py-8"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="relative group">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
               <div className="w-full h-full pepsi-gradient rounded-full scale-90" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Pepsi</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest hover:text-pepsi-blue transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pepsi-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="p-2 hover:text-pepsi-blue transition-colors">
            <Search size={20} />
          </button>
          <button className="flex items-center gap-2 px-6 py-2 border border-white/20 rounded-full hover:bg-white hover:text-pepsi-black transition-all duration-300">
            <MapPin size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Find Pepsi</span>
          </button>
          <button className="p-2 bg-pepsi-blue rounded-full hover:scale-110 transition-transform">
            <ShoppingBag size={20} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-pepsi-black border-b border-white/10 lg:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-xl font-bold uppercase tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/10" />
              <div className="flex items-center justify-between">
                <button className="flex items-center gap-2">
                  <MapPin size={20} />
                  <span className="font-bold uppercase">Store Locator</span>
                </button>
                <button className="p-3 bg-pepsi-blue rounded-full">
                  <ShoppingBag size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
