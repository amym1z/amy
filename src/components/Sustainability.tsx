import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Recycle, Droplets, ArrowRight } from 'lucide-react';

export const Sustainability = () => {
  const stats = [
    { icon: <Recycle className="text-green-400" />, label: "Recycled Plastic", value: "100%", desc: "Target for all our bottles by 2030." },
    { icon: <Droplets className="text-blue-400" />, label: "Water Restored", value: "2.5B", desc: "Liters of water restored to local communities." },
    { icon: <Leaf className="text-emerald-400" />, label: "Carbon Neutral", value: "2040", desc: "Our commitment to a net-zero future." }
  ];

  return (
    <section id="impact" className="py-24 bg-pepsi-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-green-400 font-bold uppercase tracking-widest text-sm mb-4 block">Pepsi Positive</span>
            <h2 className="text-5xl md:text-7xl font-black italic mb-8">Better for the <br /> <span className="text-green-400">Planet</span></h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              We're transforming how we source, make, and sell our products to create a circular economy. From sustainable farming to innovative packaging, we're committed to a future that tastes better for everyone.
            </p>
            <button className="flex items-center gap-3 text-white font-bold uppercase tracking-widest group">
              Our Impact Story <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <div className="grid gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 flex items-start gap-6 group hover:bg-white/10 transition-all"
              >
                <div className="p-4 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-black italic">{stat.value}</span>
                    <span className="text-sm font-bold uppercase tracking-widest text-white/40">{stat.label}</span>
                  </div>
                  <p className="text-white/50 text-sm">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
