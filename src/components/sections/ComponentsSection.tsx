import React, { useState } from 'react';
import { 
  Check, 
  ChevronDown, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  Filter, 
  Download, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  X,
  CreditCard,
  User,
  ShoppingBag,
  Sparkles
} from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const ComponentsSection: React.FC<Props> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedSKU, setSelectedSKU] = useState('Bridal Pure Silk Katan Saree');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-10 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Core UI Components Library</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Precision interactive components designed for Benaroshi Polli inventory management, weaver payout ledgers, and fast counter checkout.
        </p>
      </div>

      {/* Buttons System */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          1. Button Hierarchy & Actions
        </h2>

        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Primary Action */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-zinc-400 block">Primary Action</span>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-xs shadow-md shadow-indigo-600/20 transition-all">
                <Plus className="w-3.5 h-3.5" />
                <span>Create Weaver Order</span>
              </button>
            </div>

            {/* Secondary Action */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-zinc-400 block">Secondary Neutral</span>
              <button className={`w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border font-medium text-xs transition-all ${
                darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700' : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
              }`}>
                <Download className="w-3.5 h-3.5" />
                <span>Export Stock Ledger</span>
              </button>
            </div>

            {/* Outline Accent */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-zinc-400 block">Indigo Accent Tier</span>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-indigo-500/50 bg-indigo-500/10 text-indigo-400 font-medium text-xs hover:bg-indigo-500/20 transition-all">
                <Sparkles className="w-3.5 h-3.5" />
                <span>VIP Custom Weave</span>
              </button>
            </div>

            {/* Destructive Action */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-zinc-400 block">Destructive</span>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs shadow transition-all">
                <Trash2 className="w-3.5 h-3.5" />
                <span>Cancel Commission</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Forms & Inputs */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          2. Form Controls, Inputs & Select Dropdowns
        </h2>

        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Standard Text Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Saree Barcode / SKU Scanner
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Scan SKU barcode (e.g., SKU-BPM-2026-K9)..."
                  className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-rose-800/40 transition-all ${
                    darkMode ? 'bg-[#0F1115] border-slate-700 text-slate-100 placeholder:text-slate-500' : 'bg-[#FAF8F5] border-[#E5DEC9] text-slate-900 placeholder:text-slate-400'
                  }`}
                />
              </div>
            </div>

            {/* Currency Input with Prefix */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Artisanal Advance Settlement
              </label>
              <div className="relative flex rounded-xl border overflow-hidden focus-within:ring-2 focus-within:ring-rose-800/40">
                <span className={`px-3 py-2 text-xs font-bold font-mono border-r flex items-center ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-[#E5DEC9] text-amber-800'
                }`}>
                  ৳ BDT
                </span>
                <input
                  type="text"
                  defaultValue="25,000"
                  className={`w-full px-3 py-2 text-xs font-mono font-semibold focus:outline-none ${
                    darkMode ? 'bg-[#0F1115] text-slate-100' : 'bg-[#FAF8F5] text-slate-900'
                  }`}
                />
              </div>
            </div>

            {/* Custom Dropdown */}
            <div className="space-y-1.5 relative">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Select Silk Category
              </label>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs border transition-all ${
                  darkMode ? 'bg-[#0F1115] border-slate-700 text-slate-200' : 'bg-[#FAF8F5] border-[#E5DEC9] text-slate-800'
                }`}
              >
                <span>{selectedSKU}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {dropdownOpen && (
                <div className={`absolute top-full left-0 right-0 mt-1 z-30 rounded-xl border shadow-xl p-1 space-y-0.5 ${
                  darkMode ? 'bg-[#181B22] border-slate-700 text-slate-200' : 'bg-white border-[#E5DEC9] text-slate-800'
                }`}>
                  {[
                    'Bridal Pure Silk Katan Saree',
                    'Traditional Mirpur Jamdani 100 Count',
                    'Zardozi Gold Embroidered Tissue Saree',
                    'Soft Silk Handloom Opera Weave'
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setSelectedSKU(item);
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-rose-950/20 hover:text-amber-400 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Badges & Status Indicators */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          3. Badges, Chips & Status Indicators
        </h2>

        <div className={`p-6 rounded-2xl border ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
              <CheckCircle className="w-3 h-3" />
              <span>In Stock (18 Units)</span>
            </span>

            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
              <AlertTriangle className="w-3 h-3" />
              <span>Low Yardage Alert (2m)</span>
            </span>

            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/30">
              <X className="w-3 h-3" />
              <span>Out of Stock</span>
            </span>

            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-rose-950/40 text-amber-300 border border-amber-500/40 font-serif">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Zardozi Gold Certified</span>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Modal & Drawer Triggers */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          4. Overlay Components (Modal Dialog & Side Drawer)
        </h2>

        <div className={`p-6 rounded-2xl border flex flex-wrap gap-4 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-medium hover:bg-slate-700 transition-all"
          >
            Open Settlement Confirmation Modal
          </button>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#5C061C] text-amber-200 text-xs font-medium hover:bg-[#7A0825] transition-all"
          >
            Open Weaver Detail Side Drawer
          </button>
        </div>
      </section>

      {/* Guided Empty States System */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono border-b pb-2 dark:border-slate-800">
          5. Guided Empty State Directives & Accelerated Onboarding
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
          {/* Empty State 1: No Purchase */}
          <div className={`p-6 rounded-2xl border space-y-4 text-center ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-zinc-100">No Purchase Orders Found</h3>
              <p className="text-[11px] text-zinc-400 mt-1 font-sans">You have not raised any raw material or yarn POs yet.</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-2">
                <Plus className="w-3.5 h-3.5" />
                <span>Quick Action: Create First PO</span>
              </button>

              <button className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-cyan-300 font-medium text-[11px] flex items-center justify-center space-x-1.5 border border-zinc-700">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Suggestion: Auto-Replenish Silk</span>
              </button>

              <div className="flex justify-between items-center text-[10px] text-zinc-400 pt-1 font-sans">
                <button className="hover:underline text-indigo-400">📺 Watch Tutorial</button>
                <button className="hover:underline text-amber-400">⚡ Load Sample Data</button>
              </div>
            </div>
          </div>

          {/* Empty State 2: No Inventory */}
          <div className={`p-6 rounded-2xl border space-y-4 text-center ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <CreditCard className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-zinc-100">No Inventory Items</h3>
              <p className="text-[11px] text-zinc-400 mt-1 font-sans">Your stock ledger is empty. Add products to enable POS.</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <button className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2">
                <Plus className="w-3.5 h-3.5" />
                <span>Create New Product</span>
              </button>

              <button className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-300 font-medium text-[11px] flex items-center justify-center space-x-1.5 border border-zinc-700">
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>Import Excel / CSV Catalog</span>
              </button>

              <div className="flex justify-between items-center text-[10px] text-zinc-400 pt-1 font-sans">
                <button className="hover:underline text-emerald-400">📹 Watch Stock Guide</button>
                <button className="hover:underline text-cyan-400">🤖 AI Help Categorize</button>
              </div>
            </div>
          </div>

          {/* Empty State 3: No Customer */}
          <div className={`p-6 rounded-2xl border space-y-4 text-center ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-zinc-100">No Customers Registered</h3>
              <p className="text-[11px] text-zinc-400 mt-1 font-sans">Build your VIP bridal client database for targeted marketing.</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <button className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center justify-center space-x-2">
                <Plus className="w-3.5 h-3.5" />
                <span>Add VIP Client Record</span>
              </button>

              <button className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 font-medium text-[11px] flex items-center justify-center space-x-1.5 border border-zinc-700">
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>Import Customer CSV</span>
              </button>

              <div className="flex justify-between items-center text-[10px] text-zinc-400 pt-1 font-sans">
                <button className="hover:underline text-emerald-400">💬 WhatsApp Import</button>
                <button className="hover:underline text-indigo-400">📋 View CRM Guide</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Dialog Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-md p-6 rounded-2xl border shadow-2xl space-y-4 ${
            darkMode ? 'bg-[#181B22] border-slate-700 text-slate-100' : 'bg-white border-[#E5DEC9] text-slate-900'
          }`}>
            <div className="flex justify-between items-center border-b pb-3 border-slate-200 dark:border-slate-800">
              <h3 className="font-serif font-bold text-base">Confirm Weaver Settlement</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Are you sure you want to release ৳ 45,000 commission to Master Weaver Jalaluddin for Handloom Katan Batch #802?
            </p>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700 shadow"
              >
                Release Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
          <div className={`w-full max-w-md h-full p-6 border-l shadow-2xl flex flex-col justify-between ${
            darkMode ? 'bg-[#181B22] border-slate-800 text-slate-100' : 'bg-white border-[#E5DEC9] text-slate-900'
          }`}>
            <div>
              <div className="flex justify-between items-center border-b pb-4 mb-4 border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="font-serif font-bold text-lg">Master Weaver Profile</h3>
                  <p className="text-xs text-slate-500">Artisan ID: WVR-MIRPUR-041</p>
                </div>
                <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <span className="font-bold text-amber-700 dark:text-amber-400 block mb-1">Active Loom Assignment</span>
                  <p className="text-slate-600 dark:text-slate-300">Loom #04: Pure Silk Regal Katan with Gold Zari Border (Target: 14 meters)</p>
                </div>

                <div className="space-y-2">
                  <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px] block">Historical Output</span>
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-between">
                    <span>Total Saree Weaves</span>
                    <span className="font-bold font-mono">142 Units</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsDrawerOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#5C061C] text-amber-200 font-medium text-xs shadow"
            >
              Close Profile Drawer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
