import React from 'react';
import { Sparkles, Moon, Sun, Command, Search, ShieldCheck, Layers, Cpu } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenCommand: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onToggleAi?: () => void;
  aiOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenCommand,
  activeTab,
  setActiveTab,
  onToggleAi,
  aiOpen
}) => {
  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
      darkMode 
        ? 'bg-[#09090b]/90 border-zinc-800/80 text-zinc-100' 
        : 'bg-[#FAF8F5]/90 border-[#E5DEC9] text-[#181716]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 border border-indigo-400/30">
              <span className="font-serif text-lg tracking-wider">C</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base tracking-tight italic font-serif">Commerce OS</span>
                <span className={`text-[10px] uppercase tracking-widest font-mono px-2 py-0.5 rounded-full border ${
                  darkMode ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800/50' : 'bg-rose-100 text-rose-900 border-rose-300'
                }`}>
                  Benaroshi Polli
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:block">
                Unified Enterprise UI/UX Design System Specification
              </p>
            </div>
          </div>

          {/* Quick Search & Natural Language AI Command trigger */}
          <div className="flex-1 max-w-md mx-6 hidden md:block">
            <button
              onClick={onOpenCommand}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs border transition-all group ${
                darkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-indigo-500/50 hover:text-zinc-200' 
                  : 'bg-white border-[#E5DEC9] text-slate-500 hover:border-indigo-400 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Ask Commerce AI or Command + K...</span>
              </div>
              <div className="flex items-center space-x-1 font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-indigo-300 border border-zinc-700">
                <Command className="w-2.5 h-2.5" />
                <span>K</span>
              </div>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {onToggleAi && (
              <button
                onClick={onToggleAi}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                  aiOpen
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20'
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Panel</span>
              </button>
            )}

            <div className="hidden lg:flex items-center space-x-2 text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>WCAG 2.1 AAA Compliant</span>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-amber-400 hover:bg-zinc-800' 
                  : 'bg-white border-[#E5DEC9] text-slate-700 hover:bg-slate-50'
              }`}
              title="Toggle Light / Dark Theme Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
