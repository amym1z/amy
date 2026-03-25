import React from 'react';
import { motion } from 'motion/react';
import { Music, Trophy, Gamepad2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const CultureHub = () => {
  const items = [
    {
      title: "Pepsi Music Lab",
      category: "Music",
      icon: <Music />,
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
      color: "from-purple-600"
    },
    {
      title: "Game Ready",
      category: "Gaming",
      icon: <Gamepad2 />,
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      color: "from-blue-600"
    },
    {
      title: "Stadium Pulse",
      category: "Sports",
      icon: <Trophy />,
      image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800",
      color: "from-red-600"
    }
  ];

  return (
    <section id="culture" className="py-24 bg-pepsi-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black italic mb-6">Culture <span className="text-pepsi-blue">Unleashed</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">We don't just follow the beat—we create it. Explore the intersection of music, sports, and gaming with Pepsi.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className={cn(
                "absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-80",
                item.color
              )} />
              <div className="absolute inset-0 bg-pepsi-black/40 group-hover:bg-pepsi-black/20 transition-colors duration-300" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                <div className="flex items-center gap-3 text-pepsi-blue mb-4">
                  {item.icon}
                  <span className="font-bold uppercase tracking-widest text-sm">{item.category}</span>
                </div>
                <h3 className="text-3xl font-black italic mb-6">{item.title}</h3>
                <button className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs group-hover:text-pepsi-blue transition-colors">
                  Explore Hub <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
