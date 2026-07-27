import React, { useState } from 'react';
import { Accessibility, Eye, Smartphone, Zap, ShieldCheck, BookOpen, Scale, Sparkles, CheckCircle2, Award, Terminal, Cpu, Layers, Monitor, Layout, Briefcase, Workflow, Bot, Server, Database } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const GuidelinesSection: React.FC<Props> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<'principles' | 'laws' | 'manifesto' | 'accessibility'>('laws');

  const designLaws = [
    { num: '01', title: 'The 3-Second Rule', desc: 'Every workspace must answer within 3s: Where am I? What can I do? What should I do next?' },
    { num: '02', title: 'One Screen → One Primary Goal', desc: 'Expose one visually dominant business objective per view. Never overload with competing CTAs.' },
    { num: '03', title: 'Single Source of Truth', desc: 'Every entity (Product, Customer, Ledger) exists once. Modules synchronize automatically.' },
    { num: '04', title: 'Predict Before Asking', desc: 'Predict user intent with intelligent defaults (e.g., "Low stock detected. Create Purchase?")' },
    { num: '05', title: 'Omnipresent AI Intelligence (⌘J)', desc: 'AI observes silently and assists on-demand inside every workspace, never as an isolated chatbot.' },
    { num: '06', title: 'Universal Command Center (⌘K)', desc: 'Keyboard-first OS launcher for zero-mouse navigation, record lookup, and natural language search.' },
    { num: '07', title: 'Three-Click Action Completion', desc: 'Any core business transaction must complete in 3 clicks or fewer from any screen.' },
    { num: '08', title: 'Every Metric Leads to Action', desc: 'KPI cards are never static numbers—each offers a direct drill-down or recommended action.' },
    { num: '09', title: 'Explainable AI Transparency', desc: 'AI recommendations always provide confidence scores, business signals, and reasoning.' },
    { num: '10', title: 'Never Show a Blank Dashboard', desc: 'Empty states provide guided onboardings, sample data previews, or actionable quick starts.' },
    { num: '11', title: 'Event-Driven Synchronization', desc: 'Business events (Sales, Returns, Procurement) update all dependent ledgers and stocks live.' },
    { num: '12', title: 'Progressive Complexity Disclosure (Browse → View → Edit → Create)', desc: 'Information & functionality unfold across 4 structured levels: Browse (High-level ledger) → View (Deep inspection) → Edit (Inline modifications) → Create (Full record creation).' },
    { num: '13', title: 'Zero-Friction Performance', desc: '<150ms page transitions, <100ms search, instant barcode scans, <2s app boot time.' },
    { num: '14', title: 'Immutable Auditability', desc: 'Every monetary change or price edit is logged with timestamp, user ID, and IP address.' },
    { num: '15', title: 'Human-Centered Financial Language', desc: 'Display human business impact (e.g., "Cash Outflow") alongside formal debit/credit accounting.' },
    { num: '16', title: 'WCAG 2.2 AAA Universal Access', desc: 'Minimum 7:1 contrast ratios, 44px touch targets, full keyboard navigation, and ARIA roles.' },
    { num: '17', title: 'Purposeful Motion (150-250ms)', desc: 'Animations communicate status or context shift—never decorative delay.' },
    { num: '18', title: 'Whitespace as a Functional Element', desc: 'Padding communicates grouping and hierarchy without relying on heavy borders or cards.' },
    { num: '19', title: 'Mobile-First Operational Speed', desc: 'POS and stock audits are optimized for touch ergonomics on handheld devices.' },
    { num: '20', title: 'Calm & Trustworthy Experience', desc: 'Design reduces cognitive stress so the user feels like they have a trusted business partner.' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      {/* HEADER BANNER */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20">
              System Constitution & UX Architecture
            </span>
            <span className="text-xs text-zinc-500">• Commerce OS v3.0 Specification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Design Philosophy & 20 Immutable Design Laws
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Combining Apple Human Interface clarity, Stripe financial precision, SAP enterprise depth, and Linear workflow speed.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-amber-400">
          <Award className="w-4 h-4 text-amber-400" />
          <span>WCAG 2.2 AAA Certified</span>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center space-x-2 border-b border-zinc-800 pb-2 text-xs font-medium">
        {[
          { id: 'laws', label: '20 Immutable Design Laws', icon: Scale },
          { id: 'principles', label: 'System Principles v3.0', icon: BookOpen },
          { id: 'manifesto', label: 'Manifesto Comparison', icon: Terminal },
          { id: 'accessibility', label: 'Accessibility & Motion', icon: Accessibility }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/20'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. 20 IMMUTABLE DESIGN LAWS */}
      {activeTab === 'laws' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {designLaws.map((law) => (
            <div
              key={law.num}
              className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 transition-all space-y-2 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  LAW #{law.num}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-zinc-600 group-hover:text-amber-400 transition-all" />
              </div>
              <h3 className="font-serif font-bold text-sm text-zinc-100">{law.title}</h3>
              <p className="text-xs font-mono text-zinc-400 leading-relaxed">{law.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* 2. SYSTEM PRINCIPLES V3.0 */}
      {activeTab === 'principles' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="border-b border-zinc-800 pb-4">
            <h2 className="text-lg font-serif font-bold text-zinc-100">System Architecture Principles v3.0</h2>
            <p className="text-xs text-zinc-400">Core engineering directives governing the Commerce OS unified business engine.</p>
          </div>

          {/* 7-Layer System Architecture Stack */}
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" /> Enterprise Commerce OS System Architecture Stack
              </span>
              <span className="text-[11px] font-bold text-zinc-500">7-Layer Full-Stack System Model</span>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-gradient-to-r from-sky-950/60 to-zinc-900 border border-sky-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Monitor className="w-4 h-4 text-sky-400" />
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">01. EXPERIENCE LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Responsive Web UI, Tailwind Micro-Interactions & Design Token Design System</span>
                </div>
                <span className="text-[10px] text-sky-400 font-bold">Presentation Tier</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/60 to-zinc-900 border border-indigo-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Layout className="w-4 h-4 text-indigo-400" />
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">02. WORKSPACE LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">POS Terminal, Procurement, Accounting, Inventory & AI Marketing Workspaces</span>
                </div>
                <span className="text-[10px] text-indigo-400 font-bold">Application Tier</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-950/60 to-zinc-900 border border-purple-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">03. BUSINESS LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Double-Entry Accounting Engine, Order Lifecycles & Material Costing Rules</span>
                </div>
                <span className="text-[10px] text-purple-400 font-bold">Domain Logic Tier</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/60 to-zinc-900 border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Workflow className="w-4 h-4 text-amber-400" />
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">04. AUTOMATION LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Scheduled Cron Jobs, Auto PO Generation, Real-Time Webhooks & Notifications</span>
                </div>
                <span className="text-[10px] text-amber-400 font-bold">Process Orchestration</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/60 to-zinc-900 border border-emerald-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bot className="w-4 h-4 text-emerald-400" />
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">05. AI INTELLIGENCE LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Gemini Flash Models, Smart Marketing Copilot & Predictive Demand Analytics</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">Cognitive Engine</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/60 to-zinc-900 border border-cyan-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Server className="w-4 h-4 text-cyan-400" />
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">06. INTEGRATION LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Courier APIs (Steadfast, Pathao, DHL), bKash Payment Gateways & External REST APIs</span>
                </div>
                <span className="text-[10px] text-cyan-400 font-bold">API Gateway Tier</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-rose-950/60 to-zinc-900 border border-rose-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Database className="w-4 h-4 text-rose-400" />
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">07. DATA LAYER</span>
                  <span className="text-xs text-zinc-200 font-bold">Firestore NoSQL Storage, Cloud SQL Relational Ledger & Local Cache Persistence</span>
                </div>
                <span className="text-[10px] text-rose-400 font-bold">Persistence Tier</span>
              </div>
            </div>
          </div>

          {/* Operational Workspace Pyramid */}
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" /> Operational Workspace Pyramid
              </span>
              <span className="text-[11px] font-bold text-zinc-500">5-Tier Business OS Intelligence Stack</span>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-950/60 to-zinc-900 border border-purple-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">05. PREDICTION</span>
                  <span className="text-xs text-zinc-200 font-bold">Forecasted demand, seasonal trend modeling & margin optimization</span>
                </div>
                <span className="text-[10px] text-purple-400 font-bold">Apex Layer</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/60 to-zinc-900 border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">04. AUTOMATION</span>
                  <span className="text-xs text-zinc-200 font-bold">Scheduled reordering, automated ledger postings & AI inventory sync</span>
                </div>
                <span className="text-[10px] text-amber-400 font-bold">Autonomous Layer</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/60 to-zinc-900 border border-emerald-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">03. ACTION</span>
                  <span className="text-xs text-zinc-200 font-bold">One-click PO approval, POS barcode checkout & dispatch generation</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">Execution Layer</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/60 to-zinc-900 border border-cyan-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">02. DECISION</span>
                  <span className="text-xs text-zinc-200 font-bold">Contextual AI recommendations, KPI variance alerts & margin analysis</span>
                </div>
                <span className="text-[10px] text-cyan-400 font-bold">Intelligence Layer</span>
              </div>

              <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/60 to-zinc-900 border border-indigo-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">01. INFORMATION</span>
                  <span className="text-xs text-zinc-200 font-bold">Real-time stock ledger telemetry, POS transactions & cashflow feeds</span>
                </div>
                <span className="text-[10px] text-indigo-400 font-bold">Foundation Layer</span>
              </div>
            </div>
          </div>

          {/* Progressive Complexity Disclosure Pipeline Card */}
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-400 uppercase tracking-wider">
                Progressive Complexity Disclosure Architecture
              </span>
              <span className="text-[11px] font-bold text-zinc-500">4-Level UX Hierarchy</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-[10px] text-indigo-400 font-bold uppercase">
                  <span>Level 01</span>
                  <span>Browse</span>
                </div>
                <p className="text-[11px] text-zinc-300 font-sans">High-level ledger tables, search bars, and filtering parameters.</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-[10px] text-cyan-400 font-bold uppercase">
                  <span>Level 02</span>
                  <span>View</span>
                </div>
                <p className="text-[11px] text-zinc-300 font-sans">Detail modals, timeline audit logs, and item specs.</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-[10px] text-amber-400 font-bold uppercase">
                  <span>Level 03</span>
                  <span>Edit</span>
                </div>
                <p className="text-[11px] text-zinc-300 font-sans">Inline field edits, status progression, and stock adjustments.</p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-[10px] text-emerald-400 font-bold uppercase">
                  <span>Level 04</span>
                  <span>Create</span>
                </div>
                <p className="text-[11px] text-zinc-300 font-sans">Full modal/drawer creation workflows and new transaction creation.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="font-bold text-indigo-400">3-Second Operational Rule</h3>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Every screen answers: Where am I? What can I do? What should I do next?
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="font-bold text-cyan-400">Omnipresent AI Intelligence</h3>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Shortcut ⌘J activates a context-aware assistant embedded inside every module.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="font-bold text-emerald-400">Universal Command Center</h3>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Shortcut ⌘K triggers natural language search, navigation, and execution.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. MANIFESTO COMPARISON TABLE */}
      {activeTab === 'manifesto' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="border-b border-zinc-800 pb-4">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Commerce OS vs Traditional ERP Manifesto</h2>
            <p className="text-xs text-zinc-400">A side-by-side comparison of old enterprise software vs modern Business OS.</p>
          </div>

          <div className="overflow-x-auto border border-zinc-800 rounded-xl">
            <table className="w-full text-left text-xs font-mono text-zinc-300">
              <thead className="bg-zinc-950 text-[10px] text-zinc-500 uppercase border-b border-zinc-800">
                <tr>
                  <th className="p-3">Design Dimension</th>
                  <th className="p-3 text-rose-400">Traditional ERP</th>
                  <th className="p-3 text-emerald-400">Commerce OS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {[
                  { dim: 'Information Density', trad: 'Data Heavy / Overloaded', os: 'Information First / Clear Hierarchy' },
                  { dim: 'Learning Curve', trad: 'Weeks of Training', os: 'Less than 1 Day Onboarding' },
                  { dim: 'AI Experience', trad: 'Separate Chatbot Popup', os: 'Embedded Context Intelligence' },
                  { dim: 'Workflow Speed', trad: 'Multi-Step Submenus', os: 'Maximum 3 Clicks to Complete' },
                  { dim: 'Search Navigation', trad: 'Basic Form Search', os: 'Universal Command Center (⌘K)' },
                  { dim: 'Accessibility', trad: 'Partial WCAG Support', os: 'WCAG 2.2 AAA Aligned' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-zinc-800/50">
                    <td className="p-3 font-bold text-zinc-100">{row.dim}</td>
                    <td className="p-3 text-rose-300">{row.trad}</td>
                    <td className="p-3 text-emerald-300 font-bold">{row.os}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. ACCESSIBILITY & MOTION */}
      {activeTab === 'accessibility' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold uppercase tracking-wider">
              <Accessibility className="w-4 h-4" />
              <span>WCAG 2.2 AAA Universal Standards</span>
            </div>
            <ul className="text-zinc-400 space-y-2 leading-relaxed">
              <li>• Minimum 7:1 contrast ratio for body text, 4.5:1 for headlines.</li>
              <li>• Full keyboard navigation with visible gold focus rings (`ring-2 ring-amber-500`).</li>
              <li>• Screen reader ARIA roles (`role="dialog"`, `aria-expanded`).</li>
              <li>• High-contrast tabular numeric figures for currency rendering.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex items-center space-x-2 text-rose-400 font-bold uppercase tracking-wider">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Touch & Ergonomics</span>
            </div>
            <ul className="text-zinc-400 space-y-2 leading-relaxed">
              <li>• Minimum 44px x 44px touch target padding for mobile scanners.</li>
              <li>• Desktop hover feedback states with immediate cursor response.</li>
              <li>• Fluid container responsive layout (`w-full max-w-7xl mx-auto`).</li>
              <li>• Micro-motion transitions under 150-250ms max duration.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

