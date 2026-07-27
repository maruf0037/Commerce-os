import React from 'react';
import { TYPOGRAPHY_SCALE } from '../../data/designTokens';
import { Type, Sparkles } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const TypographySection: React.FC<Props> = ({ darkMode }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Typography Architecture & Scales</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Pairing elegant Serif Display typography for heritage brand titles with high-legibility Tabular Figures for POS and accounting metrics.
        </p>
      </div>

      {/* Font Pairing Overview */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl border ${
        darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Heritage Display Font
          </span>
          <h3 className="text-2xl font-serif font-bold tracking-tight">Playfair Display / Serif</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Used for high-tier section headers, store overview titles, and brand banners. Evokes the century-old craftsmanship of Benaroshi Polli zardozi weavers.
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
            Enterprise Body & Numeric Font
          </span>
          <h3 className="text-2xl font-sans font-medium tracking-tight">Inter / Plus Jakarta Sans</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Used for dense data tables, POS counter receipts, SKU tags, and form fields. Utilizes tabular numeric lining (`tnum`) to eliminate shifting column numbers.
          </p>
        </div>
      </div>

      {/* Typography Scale Inspector */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          Scale & Hierarchy Inspector
        </h2>

        <div className="space-y-4">
          {TYPOGRAPHY_SCALE.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all ${
                darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b pb-3 mb-3 border-slate-100 dark:border-slate-800">
                <div>
                  <span className="font-bold text-xs text-rose-800 dark:text-rose-400 font-mono">
                    {item.level}
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.useCase}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Size: {item.size}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Leading: {item.lineHeight}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Weight: {item.weight}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Tracking: {item.tracking}</span>
                </div>
              </div>

              {/* Sample Render */}
              <div className="py-2">
                <p className={`${
                  item.level.includes('Display') || item.level.includes('Heading 1') ? 'font-serif' : 'font-sans'
                } text-[#181716] dark:text-slate-100 tracking-tight leading-snug truncate`}>
                  {item.sample}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
