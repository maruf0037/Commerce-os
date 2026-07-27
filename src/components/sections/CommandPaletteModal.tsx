import React, { useState } from 'react';
import { Search, Command, X, ArrowRight, Palette, Terminal, Table, Sparkles, BookOpen, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  darkMode: boolean;
}

export const CommandPaletteModal: React.FC<Props> = ({ isOpen, onClose, onNavigate, darkMode }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const items = [
    { id: 'colors', label: 'Color System & Palette Swatches', icon: Palette, category: 'Design Tokens' },
    { id: 'typography', label: 'Typography Scale Inspector', icon: BookOpen, category: 'Design Tokens' },
    { id: 'pos', label: 'Launch POS Counter Terminal UI', icon: Terminal, category: 'Operations' },
    { id: 'templates', label: 'View Weaver Stock Ledger Table', icon: Table, category: 'Page Templates' },
    { id: 'ai', label: 'Katan AI Assistant System', icon: Sparkles, category: 'Intelligence' },
    { id: 'constitution', label: 'Commerce OS Design Constitution', icon: ShieldCheck, category: 'Governance' }
  ];

  const filtered = items.filter(i => i.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden ${
        darkMode ? 'bg-[#181B22] border-slate-700 text-slate-100' : 'bg-white border-[#E5DEC9] text-slate-900'
      }`}>
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search tokens, POS, weavers..."
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-slate-400 font-sans"
          />
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 space-y-1 max-h-80 overflow-y-auto text-xs">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-slate-400 font-mono">No matching design system tokens found.</div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                    darkMode ? 'hover:bg-rose-950/40 hover:text-amber-300' : 'hover:bg-[#F3EFEA] hover:text-[#5C061C]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-amber-500" />
                    <span className="font-semibold">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono text-slate-400">{item.category}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center text-[10px] text-slate-400 font-mono">
          <span>Navigate with Arrow keys</span>
          <span>Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
