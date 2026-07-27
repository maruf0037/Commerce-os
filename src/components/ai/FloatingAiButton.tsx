import React from 'react';
import { Bot, Sparkles, Zap, BrainCircuit } from 'lucide-react';

interface FloatingAiButtonProps {
  onClick: () => void;
  isOpen: boolean;
  activeTab: string;
}

export const FloatingAiButton: React.FC<FloatingAiButtonProps> = ({
  onClick,
  isOpen,
  activeTab
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3">
      {/* Context Badge */}
      {!isOpen && (
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-zinc-900/90 backdrop-blur-md border border-indigo-500/30 text-xs font-mono text-zinc-300 shadow-xl animate-bounce">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
          <span className="text-indigo-300 font-bold">AI Context Active:</span>
          <span className="capitalize text-zinc-100">{activeTab}</span>
        </div>
      )}

      {/* Main Floating Trigger */}
      <button
        onClick={onClick}
        className={`group relative p-4 rounded-2xl flex items-center justify-center text-white font-bold shadow-2xl transition-all duration-300 ${
          isOpen
            ? 'bg-rose-600 hover:bg-rose-500 scale-90 ring-4 ring-rose-500/20'
            : 'bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 hover:scale-105 ring-4 ring-indigo-500/30 shadow-indigo-600/40'
        }`}
        title="Toggle Omnipresent AI Assistant (Ctrl+J)"
      >
        <div className="flex items-center space-x-2">
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="hidden md:inline font-mono text-xs tracking-wider">AI ASSISTANT</span>
        </div>

        {/* Glow Halo */}
        {!isOpen && (
          <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-30 blur-md group-hover:opacity-75 transition-all -z-10"></span>
        )}
      </button>
    </div>
  );
};
