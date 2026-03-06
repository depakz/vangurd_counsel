import React from 'react';
import { Menu, Plus } from 'lucide-react';

interface NavigationProps {
  onOpenWarRoom: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onOpenWarRoom }) => {
  return (
    <>
      {/* Structural Border Frame */}
      <div className="fixed top-0 left-0 w-full h-4 bg-obsidian z-40 border-b border-slate/30" />
      <div className="fixed bottom-0 left-0 w-full h-4 bg-obsidian z-40 border-t border-slate/30" />
      <div className="fixed top-0 left-0 h-full w-4 bg-obsidian z-40 border-r border-slate/30" />
      <div className="fixed top-0 right-0 h-full w-4 bg-obsidian z-40 border-l border-slate/30" />

      {/* Top Bar Elements */}
      <div className="fixed top-8 left-8 z-40 flex items-center gap-4 mix-blend-difference">
        <h1 className="font-syne font-bold text-2xl tracking-tighter text-cloud uppercase">
          Vanguard<span className="text-cobalt">.</span>
        </h1>
      </div>

      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-40 hidden md:flex gap-8 mix-blend-difference">
        {['Intel', 'Matrix', 'Brief'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="font-inter text-sm font-medium tracking-wide text-cloud/70 hover:text-cobalt transition-colors uppercase">
            {item}
          </a>
        ))}
      </nav>

      {/* Persistent CTA Trigger */}
      <button 
        onClick={onOpenWarRoom}
        className="fixed top-8 right-8 z-50 group flex items-center gap-3"
      >
        <div className="flex flex-col items-end mr-2">
          <span className="font-syne font-bold text-sm text-cloud uppercase tracking-wider group-hover:text-cobalt transition-colors">
            Initiate Consultation
          </span>
          <span className="font-inter text-[10px] text-gray-500">
            Secure connection ready
          </span>
        </div>
        <div className="w-10 h-10 bg-slate border border-slate-light flex items-center justify-center group-hover:bg-cobalt group-hover:border-cobalt transition-all duration-300">
          <Plus className="w-5 h-5 text-cloud" />
        </div>
      </button>
    </>
  );
};

export default Navigation;
