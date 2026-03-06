import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Zap, Lock, Activity, Layers } from 'lucide-react';

const methodologies = [
  {
    icon: Target,
    title: "Precision",
    desc: "Surgical execution of legal maneuvers. We don't guess; we calculate.",
    colSpan: "md:col-span-2",
  },
  {
    icon: Zap,
    title: "Agility",
    desc: "Rapid response protocols for crisis mitigation.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Shield,
    title: "Fortification",
    desc: "Building impenetrable IP defenses for intangible assets.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Activity,
    title: "Impact",
    desc: "Maximum leverage with minimum exposure.",
    colSpan: "md:col-span-2",
  },
];

const BentoGrid: React.FC = () => {
  return (
    <section className="bg-obsidian py-24 px-8 md:px-12 relative border-t border-slate/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h3 className="font-syne font-bold text-4xl md:text-5xl text-cloud mb-4">
            STRATEGIC LOGIC. <br />
            <span className="text-cobalt">REDEFINED.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {methodologies.map((item, index) => (
            <motion.div
              key={index}
              className={`${item.colSpan} bg-slate p-8 relative overflow-hidden group border border-transparent hover:border-cobalt/50 transition-colors duration-500`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Grid Line Animation */}
              <motion.div 
                className="absolute top-0 left-0 w-full h-[1px] bg-cobalt"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
              <motion.div 
                className="absolute bottom-0 right-0 w-[1px] h-full bg-cobalt"
                initial={{ scaleY: 0, originY: 1 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              />

              <div className="relative z-10">
                <item.icon className="w-8 h-8 text-cobalt mb-6" />
                <h4 className="font-syne font-bold text-2xl text-cloud mb-3 uppercase">
                  {item.title}
                </h4>
                <p className="font-inter text-gray-400 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
              
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cobalt/5 rounded-full blur-3xl group-hover:bg-cobalt/10 transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
