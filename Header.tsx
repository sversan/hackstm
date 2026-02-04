
import React from 'react';

interface HeaderProps {
  isAdmin: boolean;
  onToggleMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ isAdmin, onToggleMode }) => {
  return (
    <header className="sticky top-0 z-40 bg-hacks-dark/80 backdrop-blur-md border-b border-hacks-orange/30 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-hacks-orange rounded flex items-center justify-center shadow-neon-orange">
          <span className="font-mono font-bold text-black text-xl">H</span>
        </div>
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tighter text-white">
            Hacks<span className="text-hacks-orange">TM</span>
          </h1>
          <p className="text-[10px] font-mono text-hacks-neon-green uppercase tracking-[0.2em]">
            {isAdmin ? 'System Administrator' : 'Global Services Platform'}
          </p>
        </div>
      </div>
      
      <button 
        onClick={onToggleMode}
        className="px-4 py-2 border border-hacks-orange/50 text-hacks-orange font-mono text-sm hover:bg-hacks-orange hover:text-black transition-all rounded"
      >
        GO TO {isAdmin ? 'CLIENT' : 'ADMIN'}
      </button>
    </header>
  );
};

export default Header;
