import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="intel" className="relative min-h-screen w-full flex flex-col md:flex-row pt-16 px-8 pb-8 bg-obsidian">
      {/* Sticky Content Side */}
      <div className="w-full md:w-1/2 flex flex-col justify-center relative md:sticky md:top-0 h-auto md:h-[calc(100vh-64px)] z-10 p-4 md:p-12 border-r border-slate/20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="font-inter text-cobalt tracking-[0.2em] text-xs font-bold uppercase mb-4 block">
            Case File: 00-ALPHA
          </span>
          <h2 className="font-syne font-extrabold text-5xl md:text-7xl leading-[0.9] text-cloud mb-8">
            VICTORY IS AN<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cloud to-gray-600">
              ARCHITECTURAL
            </span><br />
            FEAT.
          </h2>
          <p className="font-inter text-gray-400 text-lg max-w-md leading-relaxed mb-12 border-l-2 border-cobalt pl-6">
            We engineer legal frameworks that protect your evolution. 
            High-stakes strategy for the modern enterprise.
          </p>
          
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-gray-700"></div>
             <span className="font-inter text-xs text-gray-500 uppercase">Scroll to declassify</span>
          </div>
        </motion.div>
      </div>

      {/* Visual Side */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden group">
        <div className="absolute inset-0 bg-cobalt/10 mix-blend-overlay z-10 pointer-events-none"></div>
        <img 
          src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=1600&auto=format&fit=crop" 
          alt="Lady Justice with Scales" 
          className="w-full h-full object-cover grayscale contrast-125 brightness-75 transition-transform duration-[2s] ease-in-out group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <div className="bg-obsidian/80 backdrop-blur-sm border border-cobalt px-6 py-2">
            <span className="font-syne text-cloud uppercase tracking-widest text-sm">View Intel</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;