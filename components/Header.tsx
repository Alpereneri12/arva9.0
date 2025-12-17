import React from 'react';
import { Feather, ShieldCheck, PenTool } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-gray-800 bg-gray-950/80 backdrop-blur-xl">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
            <div className="relative bg-gray-900 rounded-lg p-2 border border-gray-800">
              <PenTool className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
              ARVA 9.0
            </h1>
            <p className="text-[10px] text-gray-400 tracking-wider font-mono">ARCHITECT & EDITOR FINAL</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800">
            <Feather className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Architect</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Auto-Editor</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;