import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export const StoreLocator = () => {
  return (
    <section className="py-24 bg-pepsi-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#005CB9_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-pepsi-blue rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-[0_0_50px_rgba(0,92,185,0.3)]">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black italic mb-6 text-white">Find Your <br /> Refreshment</h2>
            <p className="text-white/80 text-lg mb-0">Enter your location to find the nearest Pepsi retailer. Cold cans are just a click away.</p>
          </div>
          
          <div className="w-full lg:w-auto flex-1">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Enter Postcode or City..."
                className="w-full h-20 bg-white rounded-full px-10 pr-40 text-pepsi-black font-bold text-lg focus:outline-none focus:ring-4 focus:ring-white/20"
              />
              <button className="absolute right-3 top-3 bottom-3 px-8 bg-pepsi-black text-white rounded-full font-bold uppercase tracking-widest hover:bg-pepsi-black/80 transition-all flex items-center gap-2">
                <Navigation size={18} /> Find
              </button>
            </div>
            <div className="mt-6 flex justify-center lg:justify-start gap-8">
              <div className="flex items-center gap-2 text-white/70 text-sm font-bold uppercase tracking-wider">
                <MapPin size={16} /> 2,400+ Locations
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm font-bold uppercase tracking-wider">
                <Navigation size={16} /> Use My Location
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
