import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import PracticeMatrix from './components/PracticeMatrix';
import WarRoomModal from './components/WarRoomModal';
import CustomCursor from './components/CustomCursor';

function App() {
  const [isWarRoomOpen, setIsWarRoomOpen] = useState(false);

  return (
    <div className="bg-obsidian min-h-screen overflow-x-hidden selection:bg-cobalt selection:text-white">
      <CustomCursor />
      
      <Navigation onOpenWarRoom={() => setIsWarRoomOpen(true)} />
      
      <main className="relative z-10 pt-4 px-4 pb-4">
        {/* Content wrapper inside the Fixed Frame */}
        <div className="bg-obsidian min-h-full border border-slate/10">
          <Hero />
          <div id="matrix">
            <BentoGrid />
          </div>
          <PracticeMatrix />
          
          <footer className="bg-obsidian border-t border-slate/20 py-24 px-12 text-center">
            <h2 className="font-syne text-[10vw] leading-none text-slate-light font-bold select-none">
              VANGUARD
            </h2>
            <div className="mt-12 flex justify-center gap-8 font-inter text-sm text-gray-500 uppercase tracking-widest">
              <a href="#" className="hover:text-cobalt transition-colors">Legal Notice</a>
              <a href="#" className="hover:text-cobalt transition-colors">Privacy Protocol</a>
              <a href="#" className="hover:text-cobalt transition-colors">Credits</a>
            </div>
          </footer>
        </div>
      </main>

      <WarRoomModal 
        isOpen={isWarRoomOpen} 
        onClose={() => setIsWarRoomOpen(false)} 
      />
    </div>
  );
}

export default App;
