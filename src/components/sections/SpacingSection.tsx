import React from 'react';
import { SPACING_SYSTEM } from '../../data/designTokens';
import { Grid, Layers, Box, Radius } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const SpacingSection: React.FC<Props> = ({ darkMode }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Spacing System & Layout Physics</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Strict 4px/8px spatial rhythm with nested corner radius mathematics: <code className="font-mono text-amber-600 dark:text-amber-400">Inner Radius = Outer Radius - Padding</code>.
        </p>
      </div>

      {/* Spatial Scale Visualizer */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          Spatial Scale
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPACING_SYSTEM.map((space, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border ${
                darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-xs font-bold text-rose-800 dark:text-rose-400">
                  {space.step}
                </span>
                <span className="font-mono text-xs text-slate-400">{space.value}</span>
              </div>

              {/* Visual Box Representation */}
              <div className="h-10 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center px-3 mb-3">
                <div
                  className="bg-rose-700/80 rounded h-4 transition-all"
                  style={{ width: space.value }}
                  title={`Width: ${space.value}`}
                />
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                {space.useCase}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Nested Radius Rule Interactive Demonstration */}
      <div className={`p-6 rounded-2xl border ${
        darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="flex items-center space-x-2 mb-3">
          <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h3 className="font-bold text-sm font-serif">Nested Corner Radius Math Rule</h3>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
          When embedding a rounded container inside another rounded card, the inner corner radius must equal the outer radius minus the intervening padding gap to maintain optical concentric harmony.
        </p>

        {/* Live Visual Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Correct Nested Radius */}
          <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
            <div className="flex items-center justify-between mb-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span>Correct Optical Nesting</span>
              <span className="font-mono text-[10px]">Outer (24px) - Padding (12px) = Inner (12px)</span>
            </div>

            {/* Outer Container: 24px radius, 16px padding */}
            <div className="p-4 bg-slate-200 dark:bg-slate-800 rounded-[24px] border border-slate-300 dark:border-slate-700">
              <div className="p-3 bg-white dark:bg-slate-900 rounded-[12px] border border-emerald-500/40 text-center text-xs font-mono">
                Concentric Corner Curves (Smooth Harmony)
              </div>
            </div>
          </div>

          {/* Incorrect Nested Radius */}
          <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/5">
            <div className="flex items-center justify-between mb-3 text-xs font-semibold text-rose-700 dark:text-rose-400">
              <span>Incorrect Mismatched Radius</span>
              <span className="font-mono text-[10px]">Outer (24px) vs Inner (24px) [Clashing]</span>
            </div>

            {/* Outer Container: 24px radius, 16px padding, Inner same 24px radius */}
            <div className="p-4 bg-slate-200 dark:bg-slate-800 rounded-[24px] border border-slate-300 dark:border-slate-700">
              <div className="p-3 bg-white dark:bg-slate-900 rounded-[24px] border border-rose-500/40 text-center text-xs font-mono text-rose-600 dark:text-rose-400">
                Visual Pinching & Distorted Padding
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
