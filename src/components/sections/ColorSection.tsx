import React, { useState } from 'react';
import { COLOR_PALETTES, ColorToken } from '../../data/designTokens';
import { Check, Copy, Shield, Info } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const ColorSection: React.FC<Props> = ({ darkMode }) => {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedToken(hex);
    setTimeout(() => setCopiedToken(null), 1800);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Color System & Palette Tokens</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Curated specifically for Benaroshi Polli luxury silk retail. High contrast ratios (WCAG AAA), warm neutral surfaces, and royal silk accents.
        </p>
      </div>

      {COLOR_PALETTES.map((categoryGroup, idx) => (
        <div key={idx} className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono flex items-center justify-between border-b pb-2 dark:border-slate-800">
            <span>{categoryGroup.category}</span>
            <span className="text-[10px] font-normal text-slate-400">Click swatch to copy HEX</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryGroup.tokens.map((token, tIdx) => (
              <div
                key={tIdx}
                onClick={() => handleCopy(token.hex)}
                className={`group cursor-pointer rounded-xl border overflow-hidden transition-all duration-200 hover:shadow-lg ${
                  darkMode ? 'bg-[#181B22] border-slate-800 hover:border-slate-700' : 'bg-white border-[#E5DEC9] hover:border-slate-300'
                }`}
              >
                {/* Color Block */}
                <div
                  className="h-24 w-full relative p-3 flex flex-col justify-between transition-transform duration-200 group-hover:scale-[1.02]"
                  style={{ backgroundColor: token.hex }}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 text-white backdrop-blur-sm">
                      {token.hex}
                    </span>
                    {copiedToken === token.hex && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500 text-white shadow">
                        <Check className="w-3 h-3" />
                        <span>Copied</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-3.5 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-xs truncate">{token.name}</h3>
                  </div>
                  <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                    {token.role}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">
                    {token.description}
                  </p>

                  <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>RGB: {token.rgb}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{token.wcagLight}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
