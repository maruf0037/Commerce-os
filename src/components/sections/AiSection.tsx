import React from 'react';
import { Sparkles, Bot, Send, Zap, CheckCircle2, RefreshCw } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const AiSection: React.FC<Props> = ({ darkMode }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Katan AI Assistant Architecture</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Embedded AI co-pilot for automatic silk cataloging, weaver commission calculations, and bridal order recommendations.
        </p>
      </div>

      {/* AI Widget Interface Demonstration */}
      <div className={`p-6 rounded-2xl border max-w-2xl mx-auto shadow-xl space-y-4 ${
        darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="flex items-center justify-between border-b pb-3 border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5C061C] to-amber-600 flex items-center justify-center text-amber-200 shadow">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm">Katan AI Co-Pilot</h3>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">Online | Gemini 2.5 Server-Side</span>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
            Commerce OS Intelligence
          </span>
        </div>

        {/* Conversation Stream */}
        <div className="space-y-3 text-xs">
          {/* User Prompt */}
          <div className="flex justify-end">
            <div className="max-w-xs p-3 rounded-xl bg-[#5C061C] text-amber-200 shadow">
              Calculate total weaver advance due for Mirpur Loom #04 and predict required gold zari thread rolls for next week.
            </div>
          </div>

          {/* AI Response Card */}
          <div className="flex justify-start">
            <div className={`max-w-md p-4 rounded-xl border space-y-2 ${
              darkMode ? 'bg-[#0F1115] border-slate-700' : 'bg-[#FAF8F5] border-[#E5DEC9]'
            }`}>
              <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-bold text-[11px]">
                <Zap className="w-3.5 h-3.5" />
                <span>Katan AI Intelligence Summary</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                1. Master Weaver Jalaluddin has completed 14.2m of Regal Katan. Outstanding settlement balance: <strong>৳ 45,440 BDT</strong>.
                <br />
                2. Recommended order: <strong>6 rolls of 22k Gold Metallic Thread</strong> to avoid loom bottleneck before Friday wedding deliveries.
              </p>

              <div className="pt-2 border-t flex space-x-2 dark:border-slate-800">
                <button className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-medium text-[10px] shadow">
                  Auto-Generate Payout
                </button>
                <button className="px-3 py-1 rounded-lg border text-slate-600 dark:text-slate-300 font-medium text-[10px] dark:border-slate-700">
                  Re-Stock Threads
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Input Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Ask Katan AI about yarn stock, custom fittings, or revenue..."
            className={`w-full pl-3 pr-10 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-rose-800/40 ${
              darkMode ? 'bg-[#0F1115] border-slate-700 text-slate-100' : 'bg-[#FAF8F5] border-[#E5DEC9] text-slate-900'
            }`}
          />
          <button className="absolute right-2 top-2 p-1 rounded-lg bg-[#5C061C] text-amber-200 shadow">
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
