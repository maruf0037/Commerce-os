import React from 'react';
import { Command, Search, Navigation, Bell, User, Layout, ArrowRight } from 'lucide-react';

interface Props {
  darkMode: boolean;
  onOpenCommand: () => void;
}

export const NavigationSection: React.FC<Props> = ({ darkMode, onOpenCommand }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Navigation Architecture & Command Palette (⌘K)</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Linear & Vercel-inspired modal command engine for instantaneous POS counter actions, inventory lookups, and weaver payouts.
        </p>
      </div>

      {/* Interactive Command Palette Trigger Demo */}
      <div className={`p-8 rounded-2xl border text-center space-y-4 ${
        darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-950/40 text-amber-300 border border-amber-500/30 flex items-center justify-center">
          <Command className="w-6 h-6" />
        </div>

        <h2 className="text-xl font-serif font-bold">Try the Living Command Palette</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          Press <kbd className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border font-mono text-[10px]">⌘ K</kbd> or click the button below to simulate instantaneous global searching across sarees, weavers, orders, and system settings.
        </p>

        <button
          onClick={onOpenCommand}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#5C061C] hover:bg-[#7A0825] text-amber-200 font-medium text-xs shadow-lg shadow-rose-950/20 transition-all"
        >
          <Search className="w-4 h-4" />
          <span>Launch Command Palette Modal</span>
        </button>
      </div>

      {/* Sidebar & Topbar Ergonomics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-5 rounded-xl border space-y-3 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex items-center space-x-2 text-rose-800 dark:text-rose-400 font-bold text-xs uppercase tracking-wider font-mono">
            <Layout className="w-4 h-4" />
            <span>Navigation Sidebar Rules</span>
          </div>
          <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
            <li>• Fixed 256px desktop width with auto-collapse icon mode for tablet POS terminals.</li>
            <li>• Categorized logical groupings (Core Operations, Stock Ledgers, Financials, AI).</li>
            <li>• High-contrast active tab indicator with subtle gold inner border highlight.</li>
          </ul>
        </div>

        <div className={`p-5 rounded-xl border space-y-3 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider font-mono">
            <Bell className="w-4 h-4" />
            <span>Topbar Header & Global Search</span>
          </div>
          <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
            <li>• Sticky top bar with 64px height and CSS backdrop glass blur filter.</li>
            <li>• Real-time stock alert badge dropdown for low yarn and fitting delays.</li>
            <li>• One-click store location switcher (Mirpur 10 Store vs Dhanmondi Showroom).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
