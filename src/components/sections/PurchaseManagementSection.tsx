import React, { useState } from 'react';
import { 
  Truck, 
  Building2, 
  FileText, 
  PackageCheck, 
  Globe, 
  Coins, 
  Calculator, 
  ShieldCheck, 
  Barcode, 
  DollarSign, 
  RotateCcw, 
  CreditCard, 
  AlertTriangle, 
  FileCheck, 
  Plus, 
  Search, 
  Check, 
  Printer, 
  Download, 
  UploadCloud, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  FileSpreadsheet, 
  Layers,
  Zap,
  Filter
} from 'lucide-react';

interface PurchaseManagementProps {
  darkMode: boolean;
}

export const PurchaseManagementSection: React.FC<PurchaseManagementProps> = ({ darkMode }) => {
  const [activeSubTab, setActiveSubTab] = useState<
    | 'suppliers'
    | 'ledger'
    | 'po'
    | 'receive'
    | 'foreign'
    | 'currency'
    | 'landed'
    | 'qc'
    | 'barcode'
    | 'pricing'
    | 'returns'
    | 'payments'
    | 'dues'
    | 'invoice'
  >('po');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('Mirpur Silk Yarn Mills');

  // Sample Suppliers
  const suppliers = [
    { id: 'SUP-001', name: 'Mirpur Silk Yarn Mills', country: 'Bangladesh', phone: '+880 1711 000111', due: 180000, rating: '5.0 (Primary)' },
    { id: 'SUP-002', name: 'Kolkata Zari & Brocade Traders', country: 'India', phone: '+91 98300 22111', due: 450000, rating: '4.8 (Import)' },
    { id: 'SUP-003', name: 'Tangail Loom Artisan Guild', country: 'Bangladesh', phone: '+880 1912 333444', due: 140000, rating: '4.9 (Guild)' },
    { id: 'SUP-004', name: 'Sichuan Raw Silk Export Co.', country: 'China', phone: '+86 28 8555 9999', due: 0, rating: '4.7 (Overseas)' },
  ];

  // Purchase Order Status Lifecycle Definition
  type PoLifecycleStatus = 'Draft' | 'Submitted' | 'Approved' | 'Received' | 'Completed' | 'Cancelled';

  const LIFECYCLE_STAGES: PoLifecycleStatus[] = ['Draft', 'Submitted', 'Approved', 'Received', 'Completed', 'Cancelled'];

  // Sample Purchase Orders with full 6-stage lifecycle
  const [purchaseOrders, setPurchaseOrders] = useState<Array<{
    poNumber: string;
    supplier: string;
    items: string;
    amount: number;
    currency: string;
    status: PoLifecycleStatus;
    deliveryDate: string;
    qcStatus: string;
    createdAt: string;
    updatedAt: string;
  }>>([
    {
      poNumber: 'PO-2026-901',
      supplier: 'Mirpur Silk Yarn Mills',
      items: '50 Spools Pure Mulberry Silk Yarn (Grade A)',
      amount: 450000,
      currency: 'BDT',
      status: 'Received',
      deliveryDate: '2026-07-24',
      qcStatus: 'Passed (100%)',
      createdAt: '2026-07-20 09:30 AM',
      updatedAt: '2026-07-24 02:15 PM'
    },
    {
      poNumber: 'PO-2026-902',
      supplier: 'Kolkata Zari & Brocade Traders',
      items: '20 Rolls 24K Gold Electroplated Zari Wire',
      amount: 620000,
      currency: 'INR (৳ 850,000 equiv)',
      status: 'Approved',
      deliveryDate: '2026-07-29',
      qcStatus: 'Pending Inspection',
      createdAt: '2026-07-22 11:00 AM',
      updatedAt: '2026-07-23 04:45 PM'
    },
    {
      poNumber: 'PO-2026-903',
      supplier: 'Tangail Loom Artisan Guild',
      items: '15 Units Antique Jamdani Muslin Handloom Blankets',
      amount: 280000,
      currency: 'BDT',
      status: 'Submitted',
      deliveryDate: '2026-08-02',
      qcStatus: 'Not Started',
      createdAt: '2026-07-25 03:20 PM',
      updatedAt: '2026-07-25 03:20 PM'
    },
    {
      poNumber: 'PO-2026-904',
      supplier: 'Sichuan Raw Silk Export Co.',
      items: '100 Spools Grade AAA Silk Threads',
      amount: 1520000,
      currency: 'USD (৳ 1,520,000 equiv)',
      status: 'Draft',
      deliveryDate: '2026-08-15',
      qcStatus: 'Pending Creation',
      createdAt: '2026-07-26 10:15 AM',
      updatedAt: '2026-07-26 10:15 AM'
    },
    {
      poNumber: 'PO-2026-905',
      supplier: 'Mirpur Silk Yarn Mills',
      items: '30 Spools Crimson Red Silk Dye Compound',
      amount: 180000,
      currency: 'BDT',
      status: 'Completed',
      deliveryDate: '2026-07-15',
      qcStatus: 'Passed (100%)',
      createdAt: '2026-07-10 08:00 AM',
      updatedAt: '2026-07-18 01:00 PM'
    }
  ]);

  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [selectedPoModal, setSelectedPoModal] = useState<typeof purchaseOrders[0] | null>(null);

  const handleAdvanceStatus = (poNumber: string) => {
    setPurchaseOrders(prev => prev.map(po => {
      if (po.poNumber === poNumber) {
        const currIdx = LIFECYCLE_STAGES.indexOf(po.status);
        if (currIdx < LIFECYCLE_STAGES.length - 2) { // Cannot advance past Completed or Cancelled directly
          const nextStatus = LIFECYCLE_STAGES[currIdx + 1];
          return { ...po, status: nextStatus, updatedAt: new Date().toLocaleString() };
        }
      }
      return po;
    }));
  };

  const handleCancelPo = (poNumber: string) => {
    setPurchaseOrders(prev => prev.map(po => {
      if (po.poNumber === poNumber) {
        return { ...po, status: 'Cancelled', updatedAt: new Date().toLocaleString() };
      }
      return po;
    }));
  };

  // Landed Cost Sample Calculations
  const landedCostItems = [
    { name: 'Base FOB Raw Material Invoice', cost: 650000 },
    { name: 'Air Freight & Cargo Handling (Customs Port)', cost: 45000 },
    { name: 'Import Duty & Customs Tariff (12.5%)', cost: 81250 },
    { name: 'Insurance & Local Transport Ingress', cost: 12500 },
  ];

  const totalLandedCost = landedCostItems.reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Module Header */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Procurement & Supply Chain Engine
            </span>
            <span className="text-xs text-zinc-500">• 14 Procurement Streams Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Purchase Management System
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            End-to-end supplier ledgers, foreign import tariffs, landed cost allocation, quality checks, and automated price calculations.
          </p>
        </div>

        {/* Global Action Shortcut */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setActiveSubTab('po')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Purchase Order</span>
          </button>
          <button 
            onClick={() => setActiveSubTab('payments')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs shadow-lg shadow-emerald-600/20 transition-all"
          >
            <CreditCard className="w-4 h-4" />
            <span>Process Supplier Payment</span>
          </button>
        </div>
      </div>

      {/* Enterprise Navigation Matrix (14 Sub-Pages) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-zinc-800 text-xs font-medium scrollbar-none">
        {[
          { id: 'po', label: 'Purchase Orders', icon: FileText },
          { id: 'receive', label: 'Goods Receive Note', icon: PackageCheck },
          { id: 'suppliers', label: 'Suppliers Directory', icon: Building2 },
          { id: 'ledger', label: 'Supplier Ledger', icon: FileSpreadsheet },
          { id: 'foreign', label: 'Foreign Import', icon: Globe },
          { id: 'currency', label: 'Multi-Currency', icon: Coins },
          { id: 'landed', label: 'Landed Cost', icon: Calculator },
          { id: 'qc', label: 'Quality Check', icon: ShieldCheck },
          { id: 'barcode', label: 'GRN Barcode', icon: Barcode },
          { id: 'pricing', label: 'Price Calculator', icon: DollarSign },
          { id: 'returns', label: 'Purchase Return', icon: RotateCcw },
          { id: 'payments', label: 'Supplier Payment', icon: CreditCard },
          { id: 'dues', label: 'Payable Dues', icon: AlertTriangle },
          { id: 'invoice', label: 'Invoice Matching', icon: FileCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20'
                  : 'bg-zinc-900/60 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800/80'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. PURCHASE ORDERS PAGE */}
      {activeSubTab === 'po' && (
        <div className="space-y-4">
          {/* LIFECYCLE PIPELINE VISUAL SUMMARY */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" /> Procurement Order Lifecycle Stage Pipeline
              </span>
              <span className="text-[11px] text-zinc-400">Strict 6-Stage Governance</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-1 font-mono">
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const count = purchaseOrders.filter(po => po.status === stage).length;
                const stageColors: Record<PoLifecycleStatus, string> = {
                  Draft: 'bg-zinc-800 text-zinc-300 border-zinc-700',
                  Submitted: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                  Approved: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                  Received: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  Cancelled: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                };

                return (
                  <button
                    key={stage}
                    onClick={() => setSelectedStatusFilter(stage === selectedStatusFilter ? 'All' : stage)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${stageColors[stage]} ${
                      selectedStatusFilter === stage ? 'ring-2 ring-indigo-500 shadow-md' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                      <span>0{idx + 1}. {stage}</span>
                      <span className="px-1.5 py-0.2 rounded bg-zinc-950/60">{count}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-zinc-100">Enterprise Purchase Orders (PO)</h2>
                <p className="text-xs text-zinc-400">Streamlined material procurement workflow: Draft → Submitted → Approved → Received → Completed → Cancelled.</p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-mono">
                {['All', ...LIFECYCLE_STAGES].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg border transition-all ${
                      selectedStatusFilter === st
                        ? 'bg-indigo-600 text-white font-bold border-indigo-500 shadow-md'
                        : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800 border-zinc-800'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                  <tr>
                    <th className="p-4">PO Number</th>
                    <th className="p-4">Supplier</th>
                    <th className="p-4">Ordered Material Items</th>
                    <th className="p-4">Total Amount</th>
                    <th className="p-4">Lifecycle Status</th>
                    <th className="p-4">Delivery Due</th>
                    <th className="p-4 text-right">Workflow Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 font-mono">
                  {purchaseOrders
                    .filter(po => selectedStatusFilter === 'All' || po.status === selectedStatusFilter)
                    .map((po) => {
                      const statusBadges: Record<PoLifecycleStatus, string> = {
                        Draft: 'bg-zinc-800 text-zinc-300 border-zinc-700',
                        Submitted: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                        Approved: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                        Received: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                        Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                        Cancelled: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                      };

                      return (
                        <tr key={po.poNumber} className="hover:bg-zinc-800/30 transition-all">
                          <td className="p-4 font-mono font-bold text-indigo-400">
                            <button
                              onClick={() => setSelectedPoModal(po)}
                              className="hover:underline flex items-center gap-1"
                            >
                              <span>{po.poNumber}</span>
                              <ChevronRight className="w-3 h-3 text-zinc-500" />
                            </button>
                          </td>
                          <td className="p-4 font-semibold text-zinc-100">{po.supplier}</td>
                          <td className="p-4 text-zinc-300 font-sans">{po.items}</td>
                          <td className="p-4 font-bold text-zinc-100">৳ {po.amount.toLocaleString()}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold border uppercase tracking-wider ${statusBadges[po.status]}`}>
                              ● {po.status}
                            </span>
                          </td>
                          <td className="p-4 text-zinc-400">{po.deliveryDate}</td>
                          <td className="p-4 text-right space-x-2">
                            {po.status !== 'Completed' && po.status !== 'Cancelled' && (
                              <button
                                onClick={() => handleAdvanceStatus(po.poNumber)}
                                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shadow-sm transition-all"
                              >
                                Advance →
                              </button>
                            )}
                            {po.status !== 'Completed' && po.status !== 'Cancelled' && (
                              <button
                                onClick={() => handleCancelPo(po.poNumber)}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 text-[11px] font-bold transition-all"
                              >
                                Cancel
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PO LIFECYCLE INSPECTION MODAL */}
      {selectedPoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif font-bold text-lg text-zinc-100">{selectedPoModal.poNumber}</h3>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {selectedPoModal.supplier}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-mono mt-1">
                  Created: {selectedPoModal.createdAt} • Updated: {selectedPoModal.updatedAt}
                </p>
              </div>
              <button
                onClick={() => setSelectedPoModal(null)}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                ✕
              </button>
            </div>

            {/* Visual 6-Stage Stepper Tracker */}
            <div className="space-y-3 font-mono">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Lifecycle Stage Status Progression
              </span>
              <div className="grid grid-cols-6 gap-1">
                {LIFECYCLE_STAGES.map((stg, i) => {
                  const currentIdx = LIFECYCLE_STAGES.indexOf(selectedPoModal.status);
                  const isPast = i < currentIdx;
                  const isCurrent = i === currentIdx;
                  const isCancelled = selectedPoModal.status === 'Cancelled' && stg === 'Cancelled';

                  return (
                    <div
                      key={stg}
                      className={`p-2 rounded-xl border text-center text-[10px] space-y-1 transition-all ${
                        isCancelled
                          ? 'bg-rose-950 border-rose-500 text-rose-200'
                          : isCurrent
                          ? 'bg-indigo-600 border-indigo-400 text-white font-bold ring-2 ring-indigo-500/40'
                          : isPast
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      <div className="font-bold">0{i + 1}</div>
                      <div className="text-[9px] uppercase truncate">{stg}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono">
              <div>
                <span className="text-zinc-500 block">Ordered Item:</span>
                <span className="text-zinc-200 font-bold">{selectedPoModal.items}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Total PO Value:</span>
                <span className="text-emerald-400 font-bold">৳ {selectedPoModal.amount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Quality Status:</span>
                <span className="text-indigo-300 font-bold">{selectedPoModal.qcStatus}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Delivery Due Date:</span>
                <span className="text-zinc-200 font-bold">{selectedPoModal.deliveryDate}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2 border-t border-zinc-800">
              <button
                onClick={() => setSelectedPoModal(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. GOODS RECEIVE NOTE (GRN) */}
      {activeSubTab === 'receive' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Goods Receive Note (GRN-2026-881)</h2>
              <p className="text-xs text-zinc-400">Warehouse gate receipt verification and weight gauge logging.</p>
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
              <Check className="w-4 h-4" />
              <span>Confirm Warehouse Ingress</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 text-xs">
            <div>
              <span className="text-zinc-500 block">PO Reference:</span>
              <strong className="text-indigo-400 font-mono text-sm">PO-2026-901</strong>
            </div>
            <div>
              <span className="text-zinc-500 block">Gate Inspector:</span>
              <strong className="text-zinc-100 text-sm">Rashid Chowdhury (Mirpur Gate B)</strong>
            </div>
            <div>
              <span className="text-zinc-500 block">Receiving Status:</span>
              <strong className="text-emerald-400 text-sm">Inspected & Verified (50 Spools)</strong>
            </div>
          </div>
        </div>
      )}

      {/* 3. SUPPLIERS DIRECTORY */}
      {activeSubTab === 'suppliers' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Suppliers & Guild Directory</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Add New Supplier
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suppliers.map((sup) => (
              <div key={sup.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-bold text-zinc-100">{sup.name}</h3>
                    <span className="text-[10px] text-zinc-500">{sup.country} • {sup.phone}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {sup.rating}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 text-xs border-t border-zinc-800">
                  <span className="text-zinc-400">Current Outstanding Due:</span>
                  <strong className="font-mono text-rose-400">৳ {sup.due.toLocaleString()}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. SUPPLIER LEDGER */}
      {activeSubTab === 'ledger' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Supplier General Ledger (Mirpur Silk Yarn Mills)</h2>
              <p className="text-xs text-zinc-400">Complete debit/credit transaction history and running balance stream.</p>
            </div>
            <button className="px-3 py-2 rounded-xl bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-bold flex items-center space-x-1">
              <Printer className="w-3.5 h-3.5" />
              <span>Export Statement</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">Voucher / PO Ref</th>
                  <th className="p-3">Transaction Detail</th>
                  <th className="p-3">Debit (৳)</th>
                  <th className="p-3">Credit (৳)</th>
                  <th className="p-3">Balance (৳)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 font-mono">
                <tr>
                  <td className="p-3 text-zinc-400">2026-07-01</td>
                  <td className="p-3 text-indigo-400">OP-BAL</td>
                  <td className="p-3 font-sans text-zinc-200">Opening Balance Payable</td>
                  <td className="p-3 text-zinc-500">-</td>
                  <td className="p-3 text-zinc-500">-</td>
                  <td className="p-3 font-bold text-rose-400">180,000</td>
                </tr>
                <tr>
                  <td className="p-3 text-zinc-400">2026-07-15</td>
                  <td className="p-3 text-indigo-400">PO-2026-880</td>
                  <td className="p-3 font-sans text-zinc-200">Mulberry Silk Yarn Shipment</td>
                  <td className="p-3 text-zinc-500">-</td>
                  <td className="p-3 text-rose-400">450,000</td>
                  <td className="p-3 font-bold text-rose-400">630,000</td>
                </tr>
                <tr>
                  <td className="p-3 text-zinc-400">2026-07-20</td>
                  <td className="p-3 text-indigo-400">PAY-9921</td>
                  <td className="p-3 font-sans text-emerald-400">Bank Transfer Payment (Islami Bank)</td>
                  <td className="p-3 text-emerald-400">450,000</td>
                  <td className="p-3 text-zinc-500">-</td>
                  <td className="p-3 font-bold text-rose-400">180,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. FOREIGN IMPORT */}
      {activeSubTab === 'foreign' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Foreign Purchase & Import Customs Tariff</h2>
            <p className="text-xs text-zinc-400">Cross-border raw material imports (India, China, Vietnam) with Letter of Credit (LC) tracking.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">LC #9901-2026</span>
              <h3 className="text-xs font-bold text-zinc-100">Kolkata Zari & Brocade Traders</h3>
              <p className="text-xs text-zinc-400">20 Rolls Gold Zari Wire • INR 620,000 (Freight Included)</p>
              <div className="pt-2 text-xs text-amber-400 font-semibold">Status: Port Customs Assessment</div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">LC #9902-2026</span>
              <h3 className="text-xs font-bold text-zinc-100">Sichuan Raw Silk Export Co.</h3>
              <p className="text-xs text-zinc-400">100 Spools Grade AAA Silk • USD 12,500</p>
              <div className="pt-2 text-xs text-emerald-400 font-semibold">Status: LC Transferred to Vessel</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. MULTI-CURRENCY CONVERTER */}
      {activeSubTab === 'currency' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Multi-Currency Conversion Rate Engine</h2>
            <p className="text-xs text-zinc-400">Live exchange rates mapped into BDT (Bangladeshi Taka) for foreign purchase orders.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-400">1 USD =</span>
              <div className="text-2xl font-mono font-bold text-indigo-400">৳ 121.50</div>
              <span className="text-[10px] text-zinc-500">Bangladesh Bank Mid-Rate</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-400">1 INR =</span>
              <div className="text-2xl font-mono font-bold text-emerald-400">৳ 1.42</div>
              <span className="text-[10px] text-zinc-500">Kolkata Custom Tariff Rate</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-400">1 EUR =</span>
              <div className="text-2xl font-mono font-bold text-amber-400">৳ 131.80</div>
              <span className="text-[10px] text-zinc-500">European Dyestuff Rate</span>
            </div>
          </div>
        </div>
      )}

      {/* 7. LANDED COST ALLOCATION */}
      {activeSubTab === 'landed' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Additional Cost & Landed Cost Breakdown</h2>
            <p className="text-xs text-zinc-400">Distribute freight, customs duty, and inland transport directly into per-unit material cost.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">Landed Cost Ledger Allocation</h3>
            {landedCostItems.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-zinc-800">
                <span className="text-zinc-300">{item.name}</span>
                <span className="font-mono font-bold text-zinc-100">৳ {item.cost.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between items-center text-sm pt-2 font-bold text-indigo-400">
              <span>Total Landed Material Cost</span>
              <span className="font-mono text-base">৳ {totalLandedCost.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}

      {/* 8. QUALITY CHECK (QC) */}
      {activeSubTab === 'qc' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Material Quality Inspection (QC) Log</h2>
            <p className="text-xs text-zinc-400">Test thread tensile strength, zari electroplating purity, and fabric weaving defects.</p>
          </div>

          <div className="space-y-3">
            {[
              { sample: 'Mulberry Silk Yarn Batch #09', inspector: 'Artisan Master Jalal', result: 'Passed (Grade AAA)', purity: '100% Pure Mulberry' },
              { sample: 'Gold Zari Wire Spool #44', inspector: 'Lab Tester Faruk', result: 'Passed (24K Verified)', purity: '24K Electroplated' },
            ].map((qc, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-zinc-100">{qc.sample}</h4>
                  <span className="text-zinc-500 text-[10px]">Inspector: {qc.inspector} • {qc.purity}</span>
                </div>
                <span className="px-3 py-1 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {qc.result}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. GRN BARCODE GENERATOR */}
      {activeSubTab === 'barcode' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">GRN Warehouse Barcode Printing</h2>
            <p className="text-xs text-zinc-400">Generate Code-128 barcode tags for newly received raw silk spools.</p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 text-center space-y-4 max-w-md mx-auto">
            <span className="text-xs text-zinc-400 font-mono block">GRN ITEM TAG: SKU-RAW-SILK-90</span>
            <div className="bg-white p-4 rounded-lg text-black font-mono font-bold text-sm tracking-widest shadow-inner">
              |||||| |||||||| ||||||| ||||
              <span className="block text-xs mt-1 font-sans">8901234567890</span>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">
              Print 50 Tag Labels
            </button>
          </div>
        </div>
      )}

      {/* 10. PRICE CALCULATOR */}
      {activeSubTab === 'pricing' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Landed Cost to Retail Price Calculator</h2>
            <p className="text-xs text-zinc-400">Automated gross margin yields based on weaver labor and material landed cost.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
              <label className="block text-xs text-zinc-400 font-mono">Per Unit Landed Cost (৳)</label>
              <input type="number" defaultValue="45000" className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono" />

              <label className="block text-xs text-zinc-400 font-mono">Target Gross Profit Margin (%)</label>
              <input type="number" defaultValue="35" className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono" />
            </div>

            <div className="p-5 rounded-xl bg-indigo-950/60 border border-indigo-800 text-indigo-200 space-y-2 flex flex-col justify-center">
              <span className="text-xs font-mono">SUGGESTED RETAIL PRICE</span>
              <div className="text-3xl font-mono font-bold text-white">৳ 69,230</div>
              <p className="text-[11px] text-indigo-300">Yields ৳ 24,230 profit per saree unit.</p>
            </div>
          </div>
        </div>
      )}

      {/* 11. PURCHASE RETURN */}
      {activeSubTab === 'returns' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Purchase Returns & Debit Notes</h2>
            <p className="text-xs text-zinc-400">Return defective material to suppliers and generate official debit notes.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
            <div>
              <span className="text-indigo-400 font-mono font-bold">DEBIT NOTE #DN-2026-04</span>
              <h4 className="text-zinc-100 font-semibold">2 Spools Damaged Zari Wire returned to Kolkata Zari</h4>
            </div>
            <span className="font-mono font-bold text-rose-400">৳ 62,000 Credit Issued</span>
          </div>
        </div>
      )}

      {/* 12. SUPPLIER PAYMENT */}
      {activeSubTab === 'payments' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Process Supplier Payment Settlement</h2>
            <p className="text-xs text-zinc-400">Instant bank transfer, EFT, or cash payment against supplier invoice.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Select Supplier</label>
              <select className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs">
                {suppliers.map(s => <option key={s.id}>{s.name} (Due: ৳{s.due.toLocaleString()})</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Payment Amount (৳)</label>
              <input type="number" placeholder="180000" className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono" />
            </div>

            <button className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30">
              Execute Bank Settlement (Islami Bank API)
            </button>
          </div>
        </div>
      )}

      {/* 13. PAYABLE DUES */}
      {activeSubTab === 'dues' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Payable Dues & Aging Schedule</h2>
              <p className="text-xs text-zinc-400">Upcoming payment liabilities grouped by aging buckets.</p>
            </div>
            <span className="text-sm font-mono font-bold text-rose-400">
              Total Dues: ৳ 770,000
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">0 - 15 Days:</span>
              <div className="text-lg font-bold text-amber-400">৳ 180,000</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">16 - 30 Days:</span>
              <div className="text-lg font-bold text-indigo-400">৳ 450,000</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">30+ Days (Overdue):</span>
              <div className="text-lg font-bold text-rose-400">৳ 140,000</div>
            </div>
          </div>
        </div>
      )}

      {/* 14. INVOICE MATCHING */}
      {activeSubTab === 'invoice' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Three-Way Invoice Matching</h2>
            <p className="text-xs text-zinc-400">Automated audit comparing Purchase Order, GRN Gate Receipt, and Supplier Invoice.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <span className="font-bold text-zinc-100">Invoice #INV-2026-990 (Mirpur Silk Yarn Mills)</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                100% Match Verified
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-zinc-400 pt-1 font-mono text-[11px]">
              <div>PO Amount: ৳ 450,000</div>
              <div>GRN Weight: 50.0 KG</div>
              <div>Invoice: ৳ 450,000</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
