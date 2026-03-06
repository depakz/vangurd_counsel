import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const practices = [
  { id: '01', title: 'Venture Capital', sub: 'Funding Architecture' },
  { id: '02', title: 'Crisis Litigation', sub: 'Reputation Defense' },
  { id: '03', title: 'IP Strategy', sub: 'Asset Fortification' },
  { id: '04', title: 'Regulatory', sub: 'Compliance Engineering' },
];

const PracticeMatrix: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-obsidian border-t border-slate/20">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute top-12 left-12 z-20">
             <h3 className="font-syne text-xl text-cobalt uppercase tracking-widest">Sectors of Influence</h3>
        </div>
        
        <motion.div style={{ x }} className="flex gap-0">
          {practices.map((practice) => (
            <div
              key={practice.id}
              className="group relative h-screen w-screen flex-shrink-0 flex items-center justify-center bg-obsidian border-r border-slate/20"
            >
              {/* Background Number */}
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vh] font-syne font-bold text-slate/40 select-none z-0">
                {practice.id}
              </span>

              {/* Content */}
              <div className="relative z-10 text-center mix-blend-difference">
                <h2 className="text-6xl md:text-9xl font-syne font-bold text-cloud uppercase mb-4 tracking-tighter">
                  {practice.title}
                </h2>
                <p className="font-inter text-xl md:text-2xl text-cobalt uppercase tracking-[0.3em]">
                  {practice.sub}
                </p>
              </div>

              {/* Image Overlay on Hover (Simulated) */}
               <div className="absolute inset-0 bg-cobalt/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PracticeMatrix;
