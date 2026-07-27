import React from 'react';
import { BRAND_IDENTITY } from '../../data/designTokens';
import { Shield, Sparkles, Gem, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  darkMode: boolean;
  onNavigate: (tab: string) => void;
}

export const OverviewSection: React.FC<Props> = ({ darkMode, onNavigate }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className={`relative overflow-hidden rounded-2xl border p-8 ${
        darkMode 
          ? 'bg-gradient-to-br from-zinc-900 via-[#0d0d10] to-indigo-950/40 border-zinc-800 text-zinc-100 ring-1 ring-white/5' 
          : 'bg-gradient-to-br from-white via-[#FAF8F5] to-[#FFF8F0] border-[#E5DEC9] text-[#181716]'
      }`}>
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 mb-4">
            <Gem className="w-3.5 h-3.5 text-indigo-400" />
            <span>Master Enterprise Design Specification</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mb-3">
            {BRAND_IDENTITY.name} Design System
          </h1>
          <p className="text-base text-zinc-400 font-sans leading-relaxed mb-6">
            {BRAND_IDENTITY.tagline}. Synthesizing the refined ergonomics of Apple, Stripe, Linear, Shopify, Notion, Framer, Figma, and Oracle Fusion into a unified visual and interactive architecture tailored for traditional luxury weaving, high-volume POS, and artisanal wholesale ledgers.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('colors')}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
            >
              <span>Explore Color Tokens</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('pos')}
              className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border font-medium text-xs transition-all ${
                darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700' : 'bg-white border-[#E5DEC9] text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>Inspect POS Terminal UI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Core Principles */}
      <div>
        <h2 className="text-lg font-serif font-bold mb-4 flex items-center space-x-2 text-zinc-100">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span>Architectural Foundations</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BRAND_IDENTITY.corePrinciples.map((principle, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-xl border transition-all ${
                darkMode ? 'bg-zinc-900 border-zinc-800/80 hover:border-zinc-700 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9] hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <h3 className="font-semibold text-sm text-zinc-100">{principle.title}</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Inspiration Palette Grid */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <h3 className="text-xs font-semibold mb-2 text-zinc-400 font-mono uppercase tracking-wider">
          Design Language Synthesis
        </h3>
        <p className="text-xs text-zinc-400 mb-4">
          Commerce OS marries 8 iconic design paradigms into a cohesive Benaroshi Polli operating system:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/80">
            <span className="font-bold text-indigo-400 block mb-1">Apple</span>
            <span className="text-[11px] text-zinc-400">Fluid spring physics, glass blur headers & depth overlays.</span>
          </div>
          <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/80">
            <span className="font-bold text-sky-400 block mb-1">Stripe</span>
            <span className="text-[11px] text-zinc-400">Subtle 1px borders, tabular figures & financial precision.</span>
          </div>
          <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/80">
            <span className="font-bold text-emerald-400 block mb-1">Linear</span>
            <span className="text-[11px] text-zinc-400">⌘K Command Palette, keyboard shortcuts & dense status badges.</span>
          </div>
          <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/80">
            <span className="font-bold text-amber-400 block mb-1">Shopify</span>
            <span className="text-[11px] text-zinc-400">Multi-channel inventory, variant matrix & POS counter speed.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
