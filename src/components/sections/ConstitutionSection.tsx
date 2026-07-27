import React, { useState } from 'react';
import { 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  Layers, 
  Cpu, 
  Scale, 
  Activity, 
  Lock, 
  Eye, 
  Clock, 
  Workflow, 
  FileText, 
  CheckSquare, 
  ChevronRight, 
  Award, 
  Search,
  Box,
  Layout,
  Terminal,
  MousePointer,
  Sliders,
  AlertCircle,
  Server,
  ShoppingBag,
  Boxes,
  CreditCard,
  Calculator,
  Megaphone,
  BarChart3,
  GitBranch,
  Tag,
  Network
} from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const ConstitutionSection: React.FC<Props> = ({ darkMode }) => {
  const [activePillar, setActivePillar] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive Checklist State
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    'check-1': true,
    'check-2': true,
    'check-3': true,
    'check-4': false,
    'check-5': true,
    'check-6': true,
    'check-7': false,
    'check-8': true,
    'check-9': true,
    'check-10': true,
    'check-11': true,
    'check-12': false,
  });

  const toggleCheck = (id: string) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const pillars = [
    { id: 'philosophy', num: '01', title: 'Product Philosophy', icon: BookOpen, tag: 'Core Culture' },
    { id: 'principles', num: '02', title: 'Design Principles', icon: Award, tag: 'Visual DNA' },
    { id: 'laws', num: '03', title: 'UX Laws & Human Factors', icon: Scale, tag: 'Cognitive' },
    { id: 'ia', num: '04', title: 'Information Architecture', icon: Layers, tag: 'Structure' },
    { id: 'components', num: '05', title: 'Component Standards', icon: Box, tag: 'Design Tokens' },
    { id: 'statemachine', num: '06', title: 'Business State Machine', icon: Workflow, tag: 'Governance' },
    { id: 'a11y', num: '07', title: 'Accessibility Standards', icon: Eye, tag: 'WCAG AAA' },
    { id: 'motion', num: '08', title: 'Motion Guidelines', icon: Activity, tag: '60 FPS' },
    { id: 'ai', num: '09', title: 'AI Behavior Rules', icon: Sparkles, tag: 'Copilot Governance' },
    { id: 'performance', num: '10', title: 'Performance Budget', icon: Zap, tag: '<2.0s Boot' },
    { id: 'security', num: '11', title: 'Security Principles', icon: Lock, tag: 'Zero Trust' },
    { id: 'checklist', num: '12', title: 'Design Review Checklist', icon: CheckSquare, tag: 'QA Protocol' }
  ];

  const filteredPillars = pillars.filter(p => 
    activePillar === 'all' || activePillar === p.id
  ).filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden space-y-6 ${
        darkMode ? 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950/40 border-zinc-800' : 'bg-gradient-to-br from-white via-amber-50/40 to-rose-50 border-[#E5DEC9]'
      }`}>
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Status: Production Ready
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Architecture Status: Frozen
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Version: 1.0
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Governance: Active
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-zinc-100">
            Commerce OS Constitution
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            The definitive architectural blueprint, cognitive laws, state machine protocols, and design review standards governing Commerce OS Enterprise UI/UX.
          </p>

          <div className="pt-1 text-[11px] font-mono text-zinc-500 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            <span>Next Review: After first production deployment or Version 2.0 planning.</span>
          </div>
        </div>

        {/* Core Immutable Constitutional Directive Box */}
        <div className="p-4 rounded-2xl bg-zinc-950/90 border border-amber-500/30 font-mono text-xs space-y-2 relative z-10">
          <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase tracking-wider text-[11px]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Core Principle (Immutable Software Law)</span>
          </div>
          <div className="space-y-1 text-zinc-200 text-[11px] pl-6 border-l-2 border-amber-500/40">
            <p className="font-bold text-amber-200">1. Implementation must follow the Constitution.</p>
            <p className="text-zinc-300">2. The Constitution does not change to fit implementation.</p>
            <p className="font-bold text-emerald-400">3. Implementation changes to comply with the Constitution.</p>
          </div>
        </div>
      </div>

      {/* Interactive Navigation Filter & Search Bar */}
      <div className={`p-4 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 ${
        darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto text-xs font-mono pb-2 md:pb-0">
          <button
            onClick={() => setActivePillar('all')}
            className={`px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
              activePillar === 'all'
                ? 'bg-indigo-600 text-white font-bold border-indigo-500 shadow-md'
                : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800 border-zinc-800'
            }`}
          >
            All 12 Pillars
          </button>
          {pillars.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePillar(p.id)}
              className={`px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                activePillar === p.id
                  ? 'bg-indigo-600 text-white font-bold border-indigo-500 shadow-md'
                  : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800 border-zinc-800'
              }`}
            >
              <span className="text-[10px] opacity-70">{p.num}</span>
              <span>{p.title}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter constitution rules..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500 font-mono"
          />
        </div>
      </div>

      {/* 12 PILLARS DETAILED CONTENT GRID */}
      <div className="space-y-8">

        {/* PILLAR 01: PRODUCT PHILOSOPHY */}
        {(activePillar === 'all' || activePillar === 'philosophy') && (
          <section id="philosophy" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono font-bold">
                  01
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Product Philosophy</h2>
                  <p className="text-xs text-zinc-400">Human-centered retail dignity & heritage preservation</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                Core Culture
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-indigo-400">1. Heritage Honor</h3>
                <p className="text-zinc-300 font-sans leading-relaxed text-[11px]">
                  Benaroshi Polli weavers and Jamdani artisans are masters of intangible heritage. Every workflow must dignity their craftsmanship with high-resolution texture specs and transparent yarn costing.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-amber-400">2. Anti-Clutter Density</h3>
                <p className="text-zinc-300 font-sans leading-relaxed text-[11px]">
                  High information density is not clutter when organized with mathematical rhythm. Retail operators need high-yield tables, quick barcode inputs, and zero artificial whitespace.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h3 className="font-serif font-bold text-sm text-emerald-400">3. Immediate Business Clarity</h3>
                <p className="text-zinc-300 font-sans leading-relaxed text-[11px]">
                  Zero vanity metrics. Every chart, KPI card, and ledger entry must directly illuminate cashflow, inventory stock turn, or gross profit margins.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 02: DESIGN PRINCIPLES */}
        {(activePillar === 'all' || activePillar === 'principles') && (
          <section id="principles" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-mono font-bold">
                  02
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Design Principles</h2>
                  <p className="text-xs text-zinc-400">Optical luxury aesthetics & zero-latency feedback</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Visual DNA
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-amber-400 font-bold text-sm block">Principle A</span>
                <h4 className="font-bold text-zinc-100">Operational Precision First</h4>
                <p className="text-[11px] text-zinc-400 font-sans">Controls scale to fit labels without truncation. Form inputs feature explicit keyboard focus rings.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-indigo-400 font-bold text-sm block">Principle B</span>
                <h4 className="font-bold text-zinc-100">Benaroshi Silk & Gold Palette</h4>
                <p className="text-[11px] text-zinc-400 font-sans">Rich Crimson (`#5C061C`), Antique Gold (`#E5DEC9`), and Deep Obsidian (`#09090B`) palette.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-cyan-400 font-bold text-sm block">Principle C</span>
                <h4 className="font-bold text-zinc-100">Anti-Slop Discipline</h4>
                <p className="text-[11px] text-zinc-400 font-sans">Banned patterns: No arbitrary glassmorphism, no fake hero numbers, no 1px left side accent borders.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-emerald-400 font-bold text-sm block">Principle D</span>
                <h4 className="font-bold text-zinc-100">Contextual Copilot AI</h4>
                <p className="text-[11px] text-zinc-400 font-sans">AI assists silently in side drawers; human operators retain absolute authorization over money & stock.</p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 03: UX LAWS & HUMAN FACTORS */}
        {(activePillar === 'all' || activePillar === 'laws') && (
          <section id="laws" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono font-bold">
                  03
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">UX Laws & Human Factors</h2>
                  <p className="text-xs text-zinc-400">Psychological laws adapted for retail terminal ergonomics</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                Cognitive Ergonomics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-center text-cyan-400 font-bold">
                  <span>Fitts's Law (POS Touch Targets)</span>
                  <span className="text-[10px] bg-cyan-500/10 px-2 py-0.5 rounded">Target ≥ 48px</span>
                </div>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Primary POS action buttons ("Pay Cash", "Print Invoice", "Scan Barcode") occupy bottom screen thumb zones and guarantee target sizes over 48px to eliminate misclicks during rush counter hours.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-center text-amber-400 font-bold">
                  <span>Hick's Law (Progressive Disclosure)</span>
                  <span className="text-[10px] bg-amber-500/10 px-2 py-0.5 rounded">Browse → View → Edit → Create</span>
                </div>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Decision time grows logarithmically with options. Information is presented across 4 progressive tiers: Browse (Ledgers) → View (Inspection Modals) → Edit (Inline) → Create (Drawers).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-center text-emerald-400 font-bold">
                  <span>Doherty Threshold (Response Time)</span>
                  <span className="text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded">&lt; 400ms Sync</span>
                </div>
                <p className="text-zinc-300 font-sans text-[11px]">
                  System responses under 400ms ensure high operator engagement and flow state. Key barcode lookups respond in under 50ms locally.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-center text-indigo-400 font-bold">
                  <span>Miller's Law (Chunking Engine)</span>
                  <span className="text-[10px] bg-indigo-500/10 px-2 py-0.5 rounded">7 ± 2 Items</span>
                </div>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Complex financial ledgers and product attributes are broken into digestible clusters of 5 to 7 logical metrics per view card.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 04: INFORMATION ARCHITECTURE */}
        {(activePillar === 'all' || activePillar === 'ia') && (
          <section id="ia" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono font-bold">
                  04
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Information Architecture</h2>
                  <p className="text-xs text-zinc-400">7-Layer System Stack & Operational Pyramid</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                Structure
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
              <span className="font-bold text-indigo-400 uppercase tracking-wider block">7-Layer Full-Stack Architectural Governance</span>
              <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-sky-400">01. Experience</div>
                  <div className="text-[9px] text-zinc-400">Tailwind UI</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-indigo-400">02. Workspace</div>
                  <div className="text-[9px] text-zinc-400">POS / Reports</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-purple-400">03. Business</div>
                  <div className="text-[9px] text-zinc-400">Double Entry</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-amber-400">04. Automation</div>
                  <div className="text-[9px] text-zinc-400">Auto Reorder</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-emerald-400">05. AI Copilot</div>
                  <div className="text-[9px] text-zinc-400">Gemini Flash</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-cyan-400">06. Integration</div>
                  <div className="text-[9px] text-zinc-400">bKash / Courier</div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                  <div className="text-[10px] font-bold text-rose-400">07. Data Storage</div>
                  <div className="text-[9px] text-zinc-400">Firestore / SQL</div>
                </div>
              </div>
            </div>

            {/* Core Operational Value Stream Pipeline Flow */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-amber-400" /> Core Operational Value Stream Engine
                </span>
                <span className="text-[11px] font-bold text-zinc-500">6-Module End-to-End Business Lifecycle</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-center text-[10px]">
                <div className="p-3 rounded-xl bg-gradient-to-b from-indigo-950/60 to-zinc-900 border border-indigo-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-indigo-300">01. Purchase</div>
                  <div className="text-zinc-400 text-[9px]">Supplier POs & Yarn Inwarding</div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-b from-emerald-950/60 to-zinc-900 border border-emerald-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Boxes className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-emerald-300">02. Inventory</div>
                  <div className="text-zinc-400 text-[9px]">Weaver Stock & SKU Ledger</div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-b from-amber-950/60 to-zinc-900 border border-amber-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-amber-300">03. POS</div>
                  <div className="text-zinc-400 text-[9px]">Counter Checkout & Invoicing</div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-b from-purple-950/60 to-zinc-900 border border-purple-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-purple-300">04. Accounting</div>
                  <div className="text-zinc-400 text-[9px]">Double-Entry Ledger Sync</div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-b from-rose-950/60 to-zinc-900 border border-rose-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <Megaphone className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-rose-300">05. Marketing</div>
                  <div className="text-zinc-400 text-[9px]">AI Copy, SMS & Customer VIP</div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-b from-cyan-950/60 to-zinc-900 border border-cyan-500/30 space-y-1.5 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-cyan-300">06. Reports</div>
                  <div className="text-zinc-400 text-[9px]">Executive Cashflow & Margin Analytics</div>
                </div>
              </div>
            </div>

            {/* Integration Gateway Pipeline Flow */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <Server className="w-4 h-4 text-cyan-400" /> Enterprise Integration Gateway Pipeline
                </span>
                <span className="text-[11px] font-bold text-zinc-500">8-Step Resilient Execution Flow</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-[10px]">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-cyan-500/30 space-y-1">
                  <div className="font-bold text-cyan-400">01. Integration Layer</div>
                  <div className="text-zinc-400 text-[9px]">API Gateway Entry</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-indigo-500/30 space-y-1">
                  <div className="font-bold text-indigo-400">02. Official Connector</div>
                  <div className="text-zinc-400 text-[9px]">bKash / Courier / Bank</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-purple-500/30 space-y-1">
                  <div className="font-bold text-purple-400">03. Adapter Layer</div>
                  <div className="text-zinc-400 text-[9px]">JSON Schema Mapping</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-amber-500/30 space-y-1">
                  <div className="font-bold text-amber-400">04. Validation Layer</div>
                  <div className="text-zinc-400 text-[9px]">Payload Sanity Check</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-orange-500/30 space-y-1">
                  <div className="font-bold text-orange-400">05. Retry Queue</div>
                  <div className="text-zinc-400 text-[9px]">Exponential Backoff</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-emerald-500/30 space-y-1">
                  <div className="font-bold text-emerald-400">06. Audit Log</div>
                  <div className="text-zinc-400 text-[9px]">Immutable Hash Record</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-rose-500/30 space-y-1">
                  <div className="font-bold text-rose-400">07. Business Event</div>
                  <div className="text-zinc-400 text-[9px]">Pub/Sub Ledger Trigger</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-sky-500/30 space-y-1">
                  <div className="font-bold text-sky-400">08. Commerce OS</div>
                  <div className="text-zinc-400 text-[9px]">Double-Entry Post</div>
                </div>
              </div>
            </div>

            {/* Commerce OS Domains Bounded Context Architecture Hierarchy */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                  <Network className="w-4 h-4 text-indigo-400" /> Commerce OS Bounded Contexts & Domain Architecture
                </span>
                <span className="text-[11px] font-bold text-zinc-500">6 Core Domains & Sub-System Hierarchy</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Commerce Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-indigo-950/40 via-zinc-900 to-zinc-950 border border-indigo-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-indigo-500/20 pb-2">
                    <span className="font-bold text-indigo-300 text-sm flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-indigo-400" /> Commerce Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">Sales & Checkout</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-indigo-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Products</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">SKUs & Variants</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-indigo-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Pricing</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Tiers & Discounts</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-indigo-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Customers</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">CRM & Profiles</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-indigo-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">Orders</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">POS & Cart Sync</span>
                    </div>
                  </div>
                </div>

                {/* Procurement Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-sky-950/40 via-zinc-900 to-zinc-950 border border-sky-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-sky-500/20 pb-2">
                    <span className="font-bold text-sky-300 text-sm flex items-center gap-2">
                      <Boxes className="w-4 h-4 text-sky-400" /> Procurement Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">Sourcing & Inward</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-sky-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Suppliers</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Vendors & Weavers</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-sky-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Purchase</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">POs & Contracts</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-sky-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">Receiving</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">QC & Yarn Inward</span>
                    </div>
                  </div>
                </div>

                {/* Inventory Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-emerald-950/40 via-zinc-900 to-zinc-950 border border-emerald-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                    <span className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                      <Box className="w-4 h-4 text-emerald-400" /> Inventory Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Stock Control</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-emerald-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Warehouses</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Locations & Bins</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-emerald-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Stock</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Master Ledger</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-emerald-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Transfers</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Inter-store Transit</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-emerald-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">Damage</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Wastage & Claims</span>
                    </div>
                  </div>
                </div>

                {/* Finance Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-purple-950/40 via-zinc-900 to-zinc-950 border border-purple-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
                    <span className="font-bold text-purple-300 text-sm flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-purple-400" /> Finance Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">Accounting & Ledger</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-purple-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Ledger</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Double-Entry Sync</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-purple-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Payments</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">bKash, Cash & Cards</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-purple-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Due</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Customer Credit</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-purple-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">Reports</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">P&L & Cashflow</span>
                    </div>
                  </div>
                </div>

                {/* Marketing Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-rose-950/40 via-zinc-900 to-zinc-950 border border-rose-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
                    <span className="font-bold text-rose-300 text-sm flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-rose-400" /> Marketing Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">Growth & AI Studio</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-rose-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Campaigns</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">SMS & VIP Outreach</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-rose-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">AI Studio</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Copywriter & Banners</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-rose-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">SEO</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Meta & Schema Tags</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-rose-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">Analytics</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Attribution & Funnels</span>
                    </div>
                  </div>
                </div>

                {/* Platform Domain */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-amber-950/40 via-zinc-900 to-zinc-950 border border-amber-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                    <span className="font-bold text-amber-300 text-sm flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-amber-400" /> Platform Domain
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">System Infrastructure</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-300 font-sans text-[11px]">
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Users</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Auth & Sessions</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Roles</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">RBAC Permissions</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">API</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">REST Gateway</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[10px]">├──</span>
                      <span className="font-medium text-zinc-200">Settings</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Store Prefs</span>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900/80 border border-zinc-800 flex items-center gap-2">
                      <span className="text-amber-400 font-mono text-[10px]">└──</span>
                      <span className="font-medium text-zinc-200">AI Providers</span>
                      <span className="text-[9px] text-zinc-400 ml-auto font-mono">Gemini Flash SDK</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Domain Event Bus Matrix */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" /> Domain Event Bus & Async Event Matrix
                </span>
                <span className="text-[11px] font-bold text-zinc-500">Event-Driven Architecture Routing</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800 text-[11px] font-mono font-bold text-zinc-400 uppercase bg-zinc-900/50">
                      <th className="p-3 pl-4 rounded-l-lg">Event Name</th>
                      <th className="p-3">Producer Domain</th>
                      <th className="p-3 pr-4 rounded-r-lg">Consumer Domains</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 font-mono">
                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        PurchaseReceived
                      </td>
                      <td className="p-3 text-sky-400 font-bold">Procurement</td>
                      <td className="p-3 pr-4 text-zinc-300">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 mr-1.5 text-[10px]">Inventory</span>
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px]">Finance</span>
                      </td>
                    </tr>

                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        StockTransferred
                      </td>
                      <td className="p-3 text-emerald-400 font-bold">Inventory</td>
                      <td className="p-3 pr-4 text-zinc-300">
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px]">Reports</span>
                      </td>
                    </tr>

                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        SaleCompleted
                      </td>
                      <td className="p-3 text-amber-400 font-bold">POS</td>
                      <td className="p-3 pr-4 text-zinc-300 space-x-1.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px]">Inventory</span>
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px]">Finance</span>
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[10px]">Marketing</span>
                      </td>
                    </tr>

                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        ReturnProcessed
                      </td>
                      <td className="p-3 text-amber-400 font-bold">POS</td>
                      <td className="p-3 pr-4 text-zinc-300 space-x-1.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px]">Inventory</span>
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px]">Finance</span>
                      </td>
                    </tr>

                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        PaymentReceived
                      </td>
                      <td className="p-3 text-purple-400 font-bold">Finance</td>
                      <td className="p-3 pr-4 text-zinc-300">
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px]">Reports</span>
                      </td>
                    </tr>

                    <tr className="hover:bg-zinc-900/40 transition-colors">
                      <td className="p-3 pl-4 font-bold text-indigo-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                        ProductPublished
                      </td>
                      <td className="p-3 text-indigo-400 font-bold">Commerce</td>
                      <td className="p-3 pr-4 text-zinc-300 space-x-1.5">
                        <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300 text-[10px]">E-Commerce</span>
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[10px]">Marketing</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 05: COMPONENT STANDARDS */}
        {(activePillar === 'all' || activePillar === 'components') && (
          <section id="components" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-mono font-bold">
                  05
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Component Standards</h2>
                  <p className="text-xs text-zinc-400">Mathematical padding rules & nested border radius geometry</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Design Tokens
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-emerald-400">Padding Math Rule</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Button horizontal padding = exactly 2x vertical padding (`px-4 py-2`). Container outer padding always exceeds inner child padding (`p-6` outer vs `p-4` inner).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-indigo-400">Nested Corner Formula</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  `Inner Radius = Outer Radius - Padding`. For an outer container with `rounded-2xl` (16px) and `p-4` (16px padding), child cards use `rounded-xl` or `rounded-lg`.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-amber-400">Single-Line Label Rule</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Text inside buttons, pills, chips, and tabs sits strictly on ONE line with `white-space: nowrap` — zero awkward line wrapping inside badges.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 06: BUSINESS STATE MACHINE */}
        {(activePillar === 'all' || activePillar === 'statemachine') && (
          <section id="statemachine" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-mono font-bold">
                  06
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Business State Machine</h2>
                  <p className="text-xs text-zinc-400">Strict deterministic stage progressions for Sales, Stock, and Procurement</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Deterministic Lifecycles
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-indigo-400 font-bold uppercase text-[10px] block">Sales Order Lifecycle (5 Stages)</span>
                <div className="flex items-center justify-between text-zinc-200 overflow-x-auto gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700">01. Draft</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">02. Confirmed</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">03. Paid</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">04. Delivered</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800">05. Returned</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-emerald-400 font-bold uppercase text-[10px] block">Inventory Stock Lifecycle (6 Stages)</span>
                <div className="flex items-center justify-between text-zinc-200 overflow-x-auto gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">01. Available</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">02. Reserved</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">03. Allocated</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800">04. Transferred</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800">05. Damaged</span>
                  <span>→</span>
                  <span className="px-2.5 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">06. Archived</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 07: ACCESSIBILITY STANDARDS */}
        {(activePillar === 'all' || activePillar === 'a11y') && (
          <section id="a11y" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 font-mono font-bold">
                  07
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Accessibility Standards</h2>
                  <p className="text-xs text-zinc-400">WCAG 2.1 AAA Compliance, Contrast Ratios & Keyboard Traps</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-rose-500/10 text-rose-300 border border-rose-500/20">
                WCAG AAA
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-rose-400">Contrast Ratio ≥ 7:1</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  All body copy passes strict WCAG AAA contrast limits against dark background canvases (`#09090B`). Text is never pure white or faint gray on light panels.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-amber-400">Keyboard Focus Traps</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Modals and command palettes isolate keyboard focus via `Tab` cycles, ESC key dismissals, and visible `ring-2 ring-indigo-500` outlines.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-cyan-400">Screen Reader Live Regions</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  POS barcode additions announce totals via `aria-live="polite"` regions so sight-impaired cashiers receive auditory/tactile feedback.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 08: MOTION GUIDELINES */}
        {(activePillar === 'all' || activePillar === 'motion') && (
          <section id="motion" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-mono font-bold">
                  08
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Motion Guidelines</h2>
                  <p className="text-xs text-zinc-400">60 FPS Spring physics & purposeful transition curves</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-sky-500/10 text-sky-300 border border-sky-500/20">
                60 FPS Physics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-sky-400">Duration Budget: 150ms - 250ms</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Micro-interactions (button presses, tab switches) take exactly 150ms. Complex drawers slide in over 250ms using `cubic-bezier(0.16, 1, 0.3, 1)`.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-emerald-400">Prefers-Reduced-Motion</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Animations automatically degrade gracefully to instant state toggles for users with vestibular sensitivities or `prefers-reduced-motion` flags.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 09: AI BEHAVIOR RULES */}
        {(activePillar === 'all' || activePillar === 'ai') && (
          <section id="ai" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono font-bold">
                  09
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">AI Behavior Rules</h2>
                  <p className="text-xs text-zinc-400">Non-intrusive copilot governance & confidence transparency</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                Copilot Governance
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-indigo-400">1. Silent Sidekick</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  AI never interrupts active sales checkout or accounting entry with unprompted popups. AI suggestions reside in dedicated drawers (⌘J).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-cyan-400">2. Confidence Scores</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Every AI prediction (e.g. "94% Reorder Confidence") presents explicit mathematical factors and historical sales signals.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-amber-400">3. Human Authorization</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  The AI can generate purchase order drafts, but ONLY a human store manager can click "Authorize Ledger Transfer".
                </p>
              </div>
            </div>

            {/* Official AI Guardrails & Governance Principles */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <span className="font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" /> AI Guardrails & Safety Governance Principles
                </span>
                <span className="text-[11px] font-bold text-zinc-500">6 Non-Negotiable AI Rules</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-sans text-xs">
                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-purple-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-purple-300 font-bold font-mono text-[11px]">
                    <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>01. Financial Safeguard</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    AI never executes irreversible financial actions without explicit user approval.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-cyan-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-[11px]">
                    <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>02. Evidence Grounding</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    AI recommendations must include confidence scores and supporting evidence.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-rose-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-[11px]">
                    <Megaphone className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>03. Pre-Publish Review</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    AI-generated marketing content is always editable before publishing.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-amber-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-[11px]">
                    <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>04. Record Immutability</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    AI cannot silently modify inventory quantities, prices, or accounting records.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-indigo-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-indigo-300 font-bold font-mono text-[11px]">
                    <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>05. Action Auditing</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Every AI action is strictly audit logged in the immutable event stream.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-emerald-500/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono text-[11px]">
                    <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>06. Visual Provenance</span>
                  </div>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">
                    Users can always distinguish AI-generated content from human-entered content.
                  </p>
                </div>
              </div>
            </div>

            {/* Protected Branch & Merge Governance Flowchart */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-amber-400" /> Main Branch Protection & Merge Release Pipeline
                </span>
                <span className="text-[11px] font-bold text-zinc-500">Strict Governance Gateways</span>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 font-sans text-xs">
                {/* Step 1: Protected Branch */}
                <div className="flex-1 w-full p-3.5 rounded-xl bg-zinc-950 border border-amber-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-mono text-[10px] font-bold">
                    <Lock className="w-3 h-3 text-amber-400" /> Protected Branch
                  </div>
                  <div className="font-mono text-sm font-bold text-zinc-100">main</div>
                  <p className="text-[10px] text-zinc-400">Direct pushes strictly blocked</p>
                </div>

                {/* Arrow */}
                <div className="text-zinc-600 font-mono font-bold text-sm hidden md:block">↓</div>
                <div className="text-zinc-600 font-mono font-bold text-sm md:hidden">↓</div>

                {/* Step 2: Architecture Review Required */}
                <div className="flex-1 w-full p-3.5 rounded-xl bg-zinc-950 border border-sky-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-300 font-mono text-[10px] font-bold">
                    <Workflow className="w-3 h-3 text-sky-400" /> Gateway 01
                  </div>
                  <div className="font-medium text-zinc-200 text-[11px]">Architecture Review Required</div>
                  <p className="text-[10px] text-zinc-400">System lead verification</p>
                </div>

                {/* Arrow */}
                <div className="text-zinc-600 font-mono font-bold text-sm hidden md:block">↓</div>
                <div className="text-zinc-600 font-mono font-bold text-sm md:hidden">↓</div>

                {/* Step 3: ADR Approval Required */}
                <div className="flex-1 w-full p-3.5 rounded-xl bg-zinc-950 border border-purple-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono text-[10px] font-bold">
                    <FileText className="w-3 h-3 text-purple-400" /> Gateway 02
                  </div>
                  <div className="font-medium text-zinc-200 text-[11px]">ADR Approval Required</div>
                  <p className="text-[10px] text-zinc-400">Sign-off on decision record</p>
                </div>

                {/* Arrow */}
                <div className="text-zinc-600 font-mono font-bold text-sm hidden md:block">↓</div>
                <div className="text-zinc-600 font-mono font-bold text-sm md:hidden">↓</div>

                {/* Step 4: Constitution Compliance Check */}
                <div className="flex-1 w-full p-3.5 rounded-xl bg-zinc-950 border border-indigo-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-mono text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3 text-indigo-400" /> Gateway 03
                  </div>
                  <div className="font-medium text-zinc-200 text-[11px]">Constitution Compliance Check</div>
                  <p className="text-[10px] text-zinc-400">10-Pillar rules audit</p>
                </div>

                {/* Arrow */}
                <div className="text-zinc-600 font-mono font-bold text-sm hidden md:block">↓</div>
                <div className="text-zinc-600 font-mono font-bold text-sm md:hidden">↓</div>

                {/* Step 5: Merge Allowed */}
                <div className="flex-1 w-full p-3.5 rounded-xl bg-gradient-to-b from-emerald-950/60 to-zinc-950 border border-emerald-500/50 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Release Gate
                  </div>
                  <div className="font-mono text-xs font-bold text-emerald-300">Merge Allowed</div>
                  <p className="text-[10px] text-emerald-400/80">Deployed to production</p>
                </div>
              </div>
            </div>

            {/* End-to-End Architecture Lifecycle Pipeline */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <span className="font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-sky-400" /> End-to-End Architecture Lifecycle Pipeline
                </span>
                <span className="text-[11px] font-bold text-zinc-500">14-Stage Sequential Delivery Model</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 font-sans">
                {[
                  { stage: '01', title: 'Vision', desc: 'Strategic North Star & Intent', color: 'indigo', tag: 'Strategy' },
                  { stage: '02', title: 'Constitution', desc: 'Immutable System Laws & Budget', color: 'amber', tag: 'Governance' },
                  { stage: '03', title: 'Business Requirements (BRS)', desc: 'Stakeholder & Market Objectives', color: 'sky', tag: 'Requirements' },
                  { stage: '04', title: 'Functional Specification (FSD)', desc: 'Detailed Capability Specs', color: 'sky', tag: 'Specs' },
                  { stage: '05', title: 'Domain Model', desc: 'Bounded Contexts & Entities', color: 'purple', tag: 'DDD' },
                  { stage: '06', title: 'Database Model', desc: 'Schema, Relational & Indexing', color: 'purple', tag: 'Data' },
                  { stage: '07', title: 'API Contract', desc: 'REST, Types & Event Schemas', color: 'cyan', tag: 'Interface' },
                  { stage: '08', title: 'UI/UX Specification', desc: 'Design Tokens & Flow Specs', color: 'rose', tag: 'Design' },
                  { stage: '09', title: 'Implementation', desc: 'Surgical Code Construction', color: 'emerald', tag: 'Build' },
                  { stage: '10', title: 'Quality Assurance', desc: 'Automated Suite & Load Tests', color: 'amber', tag: 'QA' },
                  { stage: '11', title: 'User Acceptance Testing', desc: 'Stakeholder Validation', color: 'indigo', tag: 'UAT' },
                  { stage: '12', title: 'Production Release', desc: 'Canary & Immutable Deploy', color: 'emerald', tag: 'Deploy' },
                  { stage: '13', title: 'Monitoring', desc: 'Realtime Telemetry & Health', color: 'rose', tag: 'Ops' },
                  { stage: '14', title: 'Continuous Improvement', desc: 'Telemetry Feedback Loop', color: 'cyan', tag: 'Evolve' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 relative group hover:border-zinc-700 transition-colors">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-zinc-500">STAGE {item.stage}</span>
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-medium text-[9px]">{item.tag}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-100 text-xs flex items-center gap-1.5">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{item.desc}</p>
                    </div>
                    {idx < 13 && (
                      <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-10 text-[10px] text-zinc-600 font-mono hidden sm:block">
                        ↓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Governance & Architectural Dependency Stack Pyramid */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" /> Strategic Governance & Architectural Dependency Pyramid
                </span>
                <span className="text-[11px] font-bold text-zinc-500">7-Layer Top-Down Directive Flow</span>
              </div>

              <div className="flex flex-col items-center max-w-2xl mx-auto space-y-2 font-sans">
                {/* 1. Strategy */}
                <div className="w-full sm:w-2/3 p-3 rounded-xl bg-gradient-to-r from-amber-500/20 via-zinc-900 to-amber-500/20 border border-amber-500/50 text-center space-y-0.5 shadow-lg shadow-amber-500/5">
                  <div className="font-mono text-[10px] font-bold text-amber-400 uppercase tracking-widest">Level 01 • Apex</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Strategy</div>
                  <p className="text-[10px] text-zinc-400">Enterprise Vision, Market Intent & Business Mandates</p>
                </div>

                <div className="text-amber-400 font-mono text-xs font-bold animate-pulse">▲</div>

                {/* 2. Constitution */}
                <div className="w-full sm:w-3/4 p-3 rounded-xl bg-gradient-to-r from-indigo-500/20 via-zinc-900 to-indigo-500/20 border border-indigo-500/50 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Level 02 • Core Law</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Constitution</div>
                  <p className="text-[10px] text-zinc-400">Immutable System Laws, Cognitive Limits & AI Guardrails</p>
                </div>

                <div className="text-indigo-400 font-mono text-xs font-bold">▲</div>

                {/* 3. Architecture */}
                <div className="w-full sm:w-4/5 p-3 rounded-xl bg-gradient-to-r from-sky-500/20 via-zinc-900 to-sky-500/20 border border-sky-500/40 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-sky-400 uppercase tracking-widest">Level 03 • Blueprint</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Architecture</div>
                  <p className="text-[10px] text-zinc-400">Bounded Contexts, Domain Models & Async Event Bus</p>
                </div>

                <div className="text-sky-400 font-mono text-xs font-bold">▲</div>

                {/* 4. Design */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-rose-500/20 via-zinc-900 to-rose-500/20 border border-rose-500/40 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-rose-400 uppercase tracking-widest">Level 04 • Interface System</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Design</div>
                  <p className="text-[10px] text-zinc-400">Typography Scales, Color Tokens & Interaction Specs</p>
                </div>

                <div className="text-rose-400 font-mono text-xs font-bold">▲</div>

                {/* 5. Implementation */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-emerald-500/20 via-zinc-900 to-emerald-500/20 border border-emerald-500/40 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Level 05 • Construction</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Implementation</div>
                  <p className="text-[10px] text-zinc-400">TypeScript, React, State Machines & Server API Gateway</p>
                </div>

                <div className="text-emerald-400 font-mono text-xs font-bold">▲</div>

                {/* 6. Testing */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-purple-500/20 via-zinc-900 to-purple-500/20 border border-purple-500/40 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-widest">Level 06 • Verification</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Testing</div>
                  <p className="text-[10px] text-zinc-400">Unit Tests, E2E Automation & Performance Benchmarks</p>
                </div>

                <div className="text-purple-400 font-mono text-xs font-bold">▲</div>

                {/* 7. Operations */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-cyan-500/20 via-zinc-900 to-cyan-500/20 border border-cyan-500/40 text-center space-y-0.5">
                  <div className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Level 07 • Runtime & Telemetry</div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Operations</div>
                  <p className="text-[10px] text-zinc-400">CI/CD Pipeline, Realtime Telemetry & Health Monitoring</p>
                </div>
              </div>
            </div>

            {/* Decision Authority & Conflict Resolution Precedence Chain */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" /> Decision Authority & Conflict Precedence Chain
                </span>
                <span className="text-[11px] font-bold text-zinc-500">Strict Resolution Override Order</span>
              </div>

              <div className="flex flex-col items-center max-w-xl mx-auto space-y-2 font-sans">
                {/* 1. Commerce OS Constitution */}
                <div className="w-full p-3.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-zinc-900 to-amber-500/20 border border-amber-500/60 text-center space-y-1 shadow-md shadow-amber-500/10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3 text-amber-400" /> Tier 01 • Supreme Authority
                  </div>
                  <div className="text-sm font-bold text-amber-200 font-serif">Commerce OS Constitution</div>
                  <p className="text-[10px] text-zinc-400">Overrides all downstream decisions without exception</p>
                </div>

                <div className="text-amber-400 font-mono text-xs font-bold">↓</div>

                {/* 2. Architecture Decisions (ADR) */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-purple-500/20 via-zinc-900 to-purple-500/20 border border-purple-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Tier 02 • System Decisions
                  </div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Architecture Decisions (ADR)</div>
                  <p className="text-[10px] text-zinc-400">Formal system architecture records & design tradeoffs</p>
                </div>

                <div className="text-purple-400 font-mono text-xs font-bold">↓</div>

                {/* 3. Business Requirements */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-sky-500/20 via-zinc-900 to-sky-500/20 border border-sky-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Tier 03 • Product Scope
                  </div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Business Requirements</div>
                  <p className="text-[10px] text-zinc-400">Stakeholder goals, commercial outcomes & compliance mandates</p>
                </div>

                <div className="text-sky-400 font-mono text-xs font-bold">↓</div>

                {/* 4. Functional Specifications */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-indigo-500/20 via-zinc-900 to-indigo-500/20 border border-indigo-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Tier 04 • Functional Specs
                  </div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Functional Specifications</div>
                  <p className="text-[10px] text-zinc-400">Detailed component contracts, state transitions & error flows</p>
                </div>

                <div className="text-indigo-400 font-mono text-xs font-bold">↓</div>

                {/* 5. Implementation Details */}
                <div className="w-full p-3 rounded-xl bg-gradient-to-r from-emerald-500/20 via-zinc-900 to-emerald-500/20 border border-emerald-500/40 text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Tier 05 • Tactical Code
                  </div>
                  <div className="text-sm font-bold text-zinc-100 font-serif">Implementation Details</div>
                  <p className="text-[10px] text-zinc-400">Concrete module structure, functions, APIs & unit tests</p>
                </div>

                <div className="text-emerald-400 font-mono text-xs font-bold">↓</div>

                {/* 6. Developer Preference */}
                <div className="w-full p-3 rounded-xl bg-zinc-900/90 border border-zinc-700/60 text-center space-y-1 opacity-80">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Tier 06 • Lowest Precedence
                  </div>
                  <div className="text-sm font-bold text-zinc-300 font-serif">Developer Preference</div>
                  <p className="text-[10px] text-zinc-500">Personal style, syntactic choices & localized refactoring</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 10: PERFORMANCE BUDGET */}
        {(activePillar === 'all' || activePillar === 'performance') && (
          <section id="performance" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-mono font-bold">
                  10
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Performance Budget</h2>
                  <p className="text-xs text-zinc-400">&lt;2.0s Boot Time, 60fps Scrolling &amp; Memory Bounds</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Performance Rules
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-zinc-500 text-[10px]">App Cold Boot</span>
                <div className="text-lg font-bold text-emerald-400">&lt; 1.8 Seconds</div>
                <p className="text-[10px] text-zinc-400 font-sans">Initial JS bundle execution</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-zinc-500 text-[10px]">Local Search Filter</span>
                <div className="text-lg font-bold text-cyan-400">&lt; 35 Milliseconds</div>
                <p className="text-[10px] text-zinc-400 font-sans">Real-time table queries</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-zinc-500 text-[10px]">Frame Rate</span>
                <div className="text-lg font-bold text-indigo-400">60 FPS Constant</div>
                <p className="text-[10px] text-zinc-400 font-sans">Zero dropped frames on scroll</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-zinc-500 text-[10px]">Bundle Footprint</span>
                <div className="text-lg font-bold text-amber-400">&lt; 280 KB Gzip</div>
                <p className="text-[10px] text-zinc-400 font-sans">Tree-shaken dependencies</p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 11: SECURITY PRINCIPLES */}
        {(activePillar === 'all' || activePillar === 'security') && (
          <section id="security" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-mono font-bold">
                  11
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Security & Governance Principles</h2>
                  <p className="text-xs text-zinc-400">Zero-Trust Audit Logging & Server-Side Key Masking</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Zero Trust
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-purple-400">Immutable Audit Event Stream</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Every cash entry, discount override, or yarn price modification writes an immutable log event tagged with ISO timestamp, operator ID, and IP address.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h4 className="font-bold text-emerald-400">Server-Side Secret API Routes</h4>
                <p className="text-zinc-300 font-sans text-[11px]">
                  Gemini API keys and payment secrets strictly proxy through server routes (`/api/*`) — zero keys exposed to browser DevTools.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PILLAR 12: DESIGN REVIEW CHECKLIST */}
        {(activePillar === 'all' || activePillar === 'checklist') && (
          <section id="checklist" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono font-bold">
                  12
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-zinc-100">Design Review Checklist</h2>
                  <p className="text-xs text-zinc-400">Interactive quality assurance protocol before release</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                Interactive QA Protocol
              </span>
            </div>

            {/* Architecture Decision Records (ADR) Registry */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" /> Architecture Decision Records (ADR Log)
                </span>
                <span className="text-[11px] font-bold text-zinc-500">Official Architecture Governance Log</span>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-zinc-900 to-zinc-950 border border-amber-500/30 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px] border border-amber-500/30">
                      ADR-001
                    </span>
                    <h4 className="font-bold text-zinc-100 text-sm">Single Master Inventory Architecture</h4>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Status: Accepted
                    </span>
                    <span className="text-zinc-400">v1.0</span>
                    <span className="text-zinc-500">•</span>
                    <span className="text-zinc-400">Owner: Architecture Team</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-sans">
                  <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-1">
                    <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">Reason</span>
                    <p className="text-zinc-200">Avoid duplicate stock calculations across fragmented sub-modules.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 space-y-1">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block">Consequences</span>
                    <p className="text-zinc-200">All modules (POS, Procurement, Storefront) MUST strictly consume the Master Inventory Service API.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Semantic Versioning Release Governance Policy */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-indigo-400" /> Semantic Release Versioning & Scope Governance
                </span>
                <span className="text-[11px] font-bold text-zinc-500">SemVer 3-Tier Policy Rules</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* v1.x Scope */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-sky-950/50 to-zinc-900 border border-sky-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-sky-500/20 pb-2">
                    <span className="font-bold text-sky-300 text-sm flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-sky-400" /> v1.x Scope
                    </span>
                    <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">Patch & Polish</span>
                  </div>
                  <ul className="space-y-2 text-[11px] text-zinc-300 font-sans">
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                      <span><strong>Bug Fixes:</strong> Edge-case fixes & zero regression maintenance.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                      <span><strong>Minor UX:</strong> Polish micro-interactions, spacing & padding.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                      <span><strong>Performance:</strong> Bundle optimization & memory tuning.</span>
                    </li>
                  </ul>
                </div>

                {/* v2.x Scope */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-indigo-950/50 to-zinc-900 border border-indigo-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-indigo-500/20 pb-2">
                    <span className="font-bold text-indigo-300 text-sm flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-indigo-400" /> v2.x Scope
                    </span>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">Feature Expansion</span>
                  </div>
                  <ul className="space-y-2 text-[11px] text-zinc-300 font-sans">
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                      <span><strong>New Module:</strong> POS, Procurement, Accounting features.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                      <span><strong>New AI:</strong> Gemini Flash Copilot models & marketing agents.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                      <span><strong>New Integration:</strong> bKash, Courier or SMS gateway connectors.</span>
                    </li>
                  </ul>
                </div>

                {/* v3.x Scope */}
                <div className="p-4 rounded-xl bg-gradient-to-b from-rose-950/50 to-zinc-900 border border-rose-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
                    <span className="font-bold text-rose-300 text-sm flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-rose-400" /> v3.x Scope
                    </span>
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">Major Shift</span>
                  </div>
                  <ul className="space-y-2 text-[11px] text-zinc-300 font-sans">
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                      <span><strong>Architecture Change:</strong> Cloud SQL ledger migration.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                      <span><strong>Major Workflow:</strong> Multi-tenant enterprise rebuilds.</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                      <span><strong>Breaking Changes:</strong> Database schema & API contract shifts.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Feature & API Deprecation Lifecycle Governance Pipeline */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-rose-400" /> Feature & API Deprecation Lifecycle Governance
                </span>
                <span className="text-[11px] font-bold text-zinc-500">6-Stage Sunset Protocol</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2 text-center text-[10px]">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-purple-500/30 space-y-1">
                  <div className="font-bold text-purple-400">01. Experimental</div>
                  <div className="text-zinc-400 text-[9px]">Alpha feature flag</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-cyan-500/30 space-y-1">
                  <div className="font-bold text-cyan-400">02. Beta</div>
                  <div className="text-zinc-400 text-[9px]">Opt-in preview</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-emerald-500/30 space-y-1">
                  <div className="font-bold text-emerald-400">03. Stable</div>
                  <div className="text-zinc-400 text-[9px]">Production SLA</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-amber-500/30 space-y-1">
                  <div className="font-bold text-amber-400">04. Deprecated</div>
                  <div className="text-zinc-400 text-[9px]">Warning logged</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-orange-500/30 space-y-1">
                  <div className="font-bold text-orange-400">05. Removal Candidate</div>
                  <div className="text-zinc-400 text-[9px]">Final grace period</div>
                </div>

                <div className="p-2.5 rounded-xl bg-zinc-900 border border-rose-500/30 space-y-1">
                  <div className="font-bold text-rose-400">06. Removed</div>
                  <div className="text-zinc-400 text-[9px]">Purged from codebase</div>
                </div>
              </div>
            </div>

            {/* Definition of Done Official Release Protocol */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center text-xs border-b border-zinc-800 pb-3">
                <span className="font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-emerald-400" /> Official Release Definition of Done (DoD)
                </span>
                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {Object.values(checklist).filter(Boolean).length} / 12 Verified
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { id: 'dod-1', text: 'Constitution Compliant', desc: 'Strict alignment with non-negotiable software laws' },
                  { id: 'dod-2', text: 'UX Review Passed', desc: 'Design math, padding ratios & 48px touch targets' },
                  { id: 'dod-3', text: 'Accessibility Passed', desc: 'WCAG AAA contrast, ARIA labels & focus indicators' },
                  { id: 'dod-4', text: 'Performance Budget Passed', desc: 'Sub-50ms query execution & low latency builds' },
                  { id: 'dod-5', text: 'Security Review Passed', desc: 'Zero key leakages, server-side env proxying' },
                  { id: 'dod-6', text: 'Audit Logging Verified', desc: 'Immutable action traces & hash chaining' },
                  { id: 'dod-7', text: 'AI Behavior Verified', desc: 'Grounding checks, explicit confidence scores' },
                  { id: 'dod-8', text: 'Mobile Review Passed', desc: 'Compact viewport ergonomics & touch response' },
                  { id: 'dod-9', text: 'Tablet Review Passed', desc: 'Medium breakpoint grid fluidity & density' },
                  { id: 'dod-10', text: 'Responsive Review Passed', desc: 'Ultrawide container constraints & zero clipping' },
                  { id: 'dod-11', text: 'Documentation Updated', desc: 'Inline schemas, architecture records & API docs' },
                  { id: 'dod-12', text: 'Release Notes Written', desc: 'Changelog entries with semantic release tag' },
                ].map((item, idx) => {
                  const checkId = `check-${idx + 1}`;
                  const isChecked = checklist[checkId] ?? true;

                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleCheck(checkId)}
                      className={`p-3 rounded-xl border text-left flex items-start space-x-3 transition-all ${
                        isChecked 
                          ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border font-bold text-xs shrink-0 ${
                        isChecked ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-zinc-700 bg-zinc-950'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <span className="text-xs font-bold font-sans block truncate text-zinc-100">{item.text}</span>
                        <span className="text-[10px] font-sans text-zinc-400 block leading-tight">{item.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
