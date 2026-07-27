import React, { useState } from 'react';
import { 
  Boxes, 
  Warehouse, 
  Building, 
  ArrowLeftRight, 
  AlertTriangle, 
  SlidersHorizontal, 
  ClipboardCheck, 
  Clock, 
  History, 
  Barcode, 
  Sparkles, 
  TrendingDown, 
  BarChart2, 
  Plus, 
  Search, 
  Filter, 
  Check, 
  X, 
  RefreshCw, 
  Printer, 
  Download, 
  FileSpreadsheet, 
  TrendingUp, 
  AlertCircle, 
  ChevronRight, 
  ShieldCheck, 
  Layers,
  Zap,
  ArrowUpRight
} from 'lucide-react';

interface InventoryManagementProps {
  darkMode: boolean;
}

export const InventoryManagementSection: React.FC<InventoryManagementProps> = ({ darkMode }) => {
  const [activeSubTab, setActiveSubTab] = useState<
    | 'master'
    | 'warehouse'
    | 'branch'
    | 'transfer'
    | 'damage'
    | 'adjustment'
    | 'cycle'
    | 'timeline'
    | 'movement'
    | 'barcode'
    | 'ai'
    | 'low'
    | 'dead'
    | 'charts'
  >('master');

  const [searchQuery, setSearchQuery] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('8901234567890');
  const [scannedProduct, setScannedProduct] = useState<any | null>({
    sku: 'SKU-KNT-001',
    name: 'Royal Maroon Pure Katan Silk Saree',
    category: 'Katan Silk',
    stock: 4,
    location: 'Mirpur Flagship Vault A-04',
    price: 125000,
    barcode: '8901234567890',
    history: [
      { date: '2026-07-25', action: 'POS Sale #INV-8819', qty: -1, balance: 4 },
      { date: '2026-07-20', action: 'GRN Ingress #GRN-901', qty: +5, balance: 5 },
      { date: '2026-07-15', action: 'Transfer to Dhanmondi', qty: -2, balance: 0 },
    ]
  });

  // Inventory Lifecycle Stages Definition
  type InventoryLifecycleStage = 'Available' | 'Reserved' | 'Allocated' | 'Transferred' | 'Damaged' | 'Archived';
  const INVENTORY_STAGES: InventoryLifecycleStage[] = ['Available', 'Reserved', 'Allocated', 'Transferred', 'Damaged', 'Archived'];

  const [selectedInventoryStageFilter, setSelectedInventoryStageFilter] = useState<string>('All');
  const [selectedStockModal, setSelectedStockModal] = useState<any | null>(null);

  // Master Stock Items with 6-stage lifecycle
  const [stockItems, setStockItems] = useState<Array<{
    sku: string;
    name: string;
    category: string;
    mirpur: number;
    dhanmondi: number;
    tangail: number;
    total: number;
    unitVal: number;
    status: string;
    stage: InventoryLifecycleStage;
    lastAudit: string;
  }>>([
    { sku: 'SKU-KNT-001', name: 'Royal Maroon Pure Katan Silk Saree', category: 'Katan Silk', mirpur: 4, dhanmondi: 2, tangail: 0, total: 6, unitVal: 125000, status: 'Low Stock', stage: 'Available', lastAudit: '2026-07-26 10:00' },
    { sku: 'SKU-ZRD-088', name: 'Gold Zardozi Tissue Silk Bridal Saree', category: 'Zardozi Silk', mirpur: 1, dhanmondi: 1, tangail: 0, total: 2, unitVal: 185000, status: 'Critical', stage: 'Reserved', lastAudit: '2026-07-25 14:30' },
    { sku: 'SKU-JMD-104', name: 'Antique White Jamdani Handloom Saree', category: 'Jamdani Handloom', mirpur: 5, dhanmondi: 4, tangail: 12, total: 21, unitVal: 68000, status: 'Healthy', stage: 'Allocated', lastAudit: '2026-07-24 18:15' },
    { sku: 'SKU-SLK-302', name: 'Crimson Red Raw Silk Lehenga Brocade', category: 'Raw Silk', mirpur: 8, dhanmondi: 3, tangail: 5, total: 16, unitVal: 145000, status: 'Healthy', stage: 'Transferred', lastAudit: '2026-07-26 11:20' },
    { sku: 'SKU-SPL-009', name: 'Raw Mulberry Silk Thread Spools (Grade AAA)', category: 'Raw Material', mirpur: 45, dhanmondi: 0, tangail: 120, total: 165, unitVal: 9500, status: 'Healthy', stage: 'Available', lastAudit: '2026-07-26 09:00' },
    { sku: 'SKU-ZRI-044', name: '24K Gold Electroplated Zari Wire Roll', category: 'Raw Material', mirpur: 12, dhanmondi: 0, tangail: 30, total: 42, unitVal: 31000, status: 'Healthy', stage: 'Damaged', lastAudit: '2026-07-22 16:40' },
    { sku: 'SKU-OLD-001', name: 'Legacy Silk Thread Lot 2022 (Discontinued)', category: 'Raw Material', mirpur: 0, dhanmondi: 0, tangail: 0, total: 0, unitVal: 4500, status: 'Archived', stage: 'Archived', lastAudit: '2025-12-31 00:00' },
  ]);

  const handleAdvanceInventoryStage = (sku: string) => {
    setStockItems(prev => prev.map(stk => {
      if (stk.sku === sku) {
        const currIdx = INVENTORY_STAGES.indexOf(stk.stage);
        if (currIdx < INVENTORY_STAGES.length - 2) {
          const nextStage = INVENTORY_STAGES[currIdx + 1];
          return { ...stk, stage: nextStage, lastAudit: new Date().toLocaleString() };
        }
      }
      return stk;
    }));
  };

  // Warehouses
  const warehouses = [
    { id: 'WH-01', name: 'Mirpur Flagship Central Vault', capacity: '1,500 SKUs', occupied: '1,210 SKUs (80.6%)', manager: 'Anwar Hossain', status: 'Optimal' },
    { id: 'WH-02', name: 'Dhanmondi Bridal Showroom Vault', capacity: '600 SKUs', occupied: '380 SKUs (63.3%)', manager: 'Nusrat Jahan', status: 'Optimal' },
    { id: 'WH-03', name: 'Tangail Guild Central Distribution', capacity: '2,000 SKUs', occupied: '890 SKUs (44.5%)', manager: 'Kabir Master Weaver', status: 'High Capacity' },
  ];

  // Stock Movement History
  const movementLogs = [
    { id: 'MOV-9901', date: '2026-07-26 14:10', sku: 'SKU-KNT-001', type: 'POS Ingress Sale', qty: -1, from: 'Mirpur Vault A-04', to: 'Customer Counter', operator: 'Sumi' },
    { id: 'MOV-9902', date: '2026-07-26 11:30', sku: 'SKU-SPL-009', type: 'Guild Dispatch', qty: -20, from: 'Tangail Hub', to: 'Weaver Loom Sector 3', operator: 'Jalal' },
    { id: 'MOV-9903', date: '2026-07-25 16:45', sku: 'SKU-JMD-104', type: 'Branch Transfer', qty: -3, from: 'Mirpur Central', to: 'Dhanmondi Showroom', operator: 'Tanvir' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Module Header */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Real-Time Stock Telemetry
            </span>
            <span className="text-xs text-zinc-500">• 1,420 Total Items • ৳ 18.45M Valuation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Inventory Management System
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Master stock ledger, inter-warehouse transfers, damage tracking, AI reorder forecasting, and cycle counts.
          </p>
        </div>

        {/* Global Module Quick Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setActiveSubTab('transfer')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Initiate Stock Transfer</span>
          </button>
          <button 
            onClick={() => setActiveSubTab('barcode')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-indigo-300 border border-zinc-700 text-xs font-medium transition-all"
          >
            <Barcode className="w-4 h-4 text-indigo-400" />
            <span>Scan Barcode</span>
          </button>
        </div>
      </div>

      {/* 14 Sub-View Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-zinc-800 text-xs font-medium scrollbar-none">
        {[
          { id: 'master', label: 'Master Stock', icon: Boxes },
          { id: 'warehouse', label: 'Warehouses', icon: Warehouse },
          { id: 'branch', label: 'Branch Network', icon: Building },
          { id: 'transfer', label: 'Stock Transfer', icon: ArrowLeftRight },
          { id: 'damage', label: 'Damage & Wastage', icon: AlertTriangle },
          { id: 'adjustment', label: 'Manual Adjustment', icon: SlidersHorizontal },
          { id: 'cycle', label: 'Cycle Count Audit', icon: ClipboardCheck },
          { id: 'timeline', label: 'Stock Timeline', icon: Clock },
          { id: 'movement', label: 'Movement Logs', icon: History },
          { id: 'barcode', label: 'Barcode Lookup', icon: Barcode },
          { id: 'ai', label: 'AI Reorder Forecast', icon: Sparkles },
          { id: 'low', label: 'Low Stock Matrix', icon: AlertCircle },
          { id: 'dead', label: 'Dead Stock', icon: TrendingDown },
          { id: 'charts', label: 'Velocity Charts', icon: BarChart2 },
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

      {/* SUB-VIEW 1: MASTER STOCK LEDGER */}
      {activeSubTab === 'master' && (
        <div className="space-y-4">
          {/* INVENTORY LIFECYCLE PIPELINE SUMMARY */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Boxes className="w-4 h-4 text-indigo-400" /> Inventory Lifecycle Stage Pipeline
              </span>
              <span className="text-[11px] text-zinc-400">Strict 6-Stage Governance</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-1">
              {INVENTORY_STAGES.map((stg, idx) => {
                const count = stockItems.filter(s => s.stage === stg).length;
                const stageColors: Record<InventoryLifecycleStage, string> = {
                  Available: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  Reserved: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                  Allocated: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                  Transferred: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  Damaged: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                  Archived: 'bg-zinc-800 text-zinc-400 border-zinc-700',
                };

                return (
                  <button
                    key={stg}
                    onClick={() => setSelectedInventoryStageFilter(stg === selectedInventoryStageFilter ? 'All' : stg)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${stageColors[stg]} ${
                      selectedInventoryStageFilter === stg ? 'ring-2 ring-indigo-500 shadow-md' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                      <span>0{idx + 1}. {stg}</span>
                      <span className="px-1.5 py-0.2 rounded bg-zinc-950/60">{count}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row justify-between items-center gap-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU or Handloom Name..."
                className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-mono">
              {['All', ...INVENTORY_STAGES].map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedInventoryStageFilter(st)}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    selectedInventoryStageFilter === st
                      ? 'bg-indigo-600 text-white font-bold border-indigo-500 shadow-md'
                      : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800 border-zinc-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export Stock CSV</span>
              </button>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                  <tr>
                    <th className="p-4">SKU / Item</th>
                    <th className="p-4">Category</th>
                    <th className="p-4 text-center">Mirpur</th>
                    <th className="p-4 text-center">Dhanmondi</th>
                    <th className="p-4 text-center">Tangail</th>
                    <th className="p-4 text-center">Lifecycle Stage</th>
                    <th className="p-4 text-right">Valuation (৳)</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 font-mono">
                  {stockItems
                    .filter(item => selectedInventoryStageFilter === 'All' || item.stage === selectedInventoryStageFilter)
                    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.sku.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((item) => {
                      const stageBadges: Record<InventoryLifecycleStage, string> = {
                        Available: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                        Reserved: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                        Allocated: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                        Transferred: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                        Damaged: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                        Archived: 'bg-zinc-800 text-zinc-400 border-zinc-700',
                      };

                      return (
                        <tr key={item.sku} className="hover:bg-zinc-800/30 transition-all">
                          <td className="p-4">
                            <button
                              onClick={() => setSelectedStockModal(item)}
                              className="font-semibold text-zinc-100 block hover:underline text-left font-sans"
                            >
                              {item.name}
                            </button>
                            <span className="font-mono text-[10px] text-indigo-400">{item.sku}</span>
                          </td>
                          <td className="p-4 text-zinc-400 font-sans">{item.category}</td>
                          <td className="p-4 text-center font-bold text-zinc-200">{item.mirpur}</td>
                          <td className="p-4 text-center text-zinc-400">{item.dhanmondi}</td>
                          <td className="p-4 text-center text-zinc-400">{item.tangail}</td>
                          <td className="p-4 text-center">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold border uppercase tracking-wider ${stageBadges[item.stage]}`}>
                              ● {item.stage}
                            </span>
                          </td>
                          <td className="p-4 text-right font-bold text-zinc-100">৳ {(item.total * item.unitVal).toLocaleString()}</td>
                          <td className="p-4 text-right">
                            {item.stage !== 'Damaged' && item.stage !== 'Archived' && (
                              <button
                                onClick={() => handleAdvanceInventoryStage(item.sku)}
                                className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shadow-sm transition-all"
                              >
                                Advance Stage →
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

      {/* STOCK ITEM LIFECYCLE MODAL */}
      {selectedStockModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl animate-fadeIn font-mono">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif font-bold text-lg text-zinc-100">{selectedStockModal.name}</h3>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {selectedStockModal.sku}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Last Telemetry Audit: {selectedStockModal.lastAudit}
                </p>
              </div>
              <button
                onClick={() => setSelectedStockModal(null)}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                ✕
              </button>
            </div>

            {/* Visual 6-Stage Stepper Tracker */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Inventory Lifecycle Stage Progression
              </span>
              <div className="grid grid-cols-6 gap-1">
                {INVENTORY_STAGES.map((stg, i) => {
                  const currentIdx = INVENTORY_STAGES.indexOf(selectedStockModal.stage);
                  const isPast = i < currentIdx;
                  const isCurrent = i === currentIdx;

                  return (
                    <div
                      key={stg}
                      className={`p-2 rounded-xl border text-center text-[10px] space-y-1 transition-all ${
                        isCurrent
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

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
              <div>
                <span className="text-zinc-500 block">Category:</span>
                <span className="text-zinc-200 font-bold">{selectedStockModal.category}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Total Unit Valuation:</span>
                <span className="text-emerald-400 font-bold">৳ {selectedStockModal.unitVal.toLocaleString()} / unit</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Stock Distribution:</span>
                <span className="text-indigo-300 font-bold">
                  Mirpur: {selectedStockModal.mirpur} | Dhanmondi: {selectedStockModal.dhanmondi} | Tangail: {selectedStockModal.tangail}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">Current Status:</span>
                <span className="text-amber-400 font-bold">{selectedStockModal.status}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2 border-t border-zinc-800">
              <button
                onClick={() => setSelectedStockModal(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: WAREHOUSES */}
      {activeSubTab === 'warehouse' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Central Warehouse Directory</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Add New Warehouse Hub
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {warehouses.map((wh) => (
              <div key={wh.id} className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-indigo-400 font-bold">{wh.id}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {wh.status}
                  </span>
                </div>
                <h3 className="font-bold text-zinc-100 text-sm">{wh.name}</h3>
                <div className="text-xs text-zinc-400 space-y-1">
                  <div>Capacity: <strong className="text-zinc-200">{wh.capacity}</strong></div>
                  <div>Occupancy: <strong className="text-indigo-400">{wh.occupied}</strong></div>
                  <div>Vault Manager: <strong className="text-zinc-200">{wh.manager}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: BRANCH NETWORK */}
      {activeSubTab === 'branch' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Showroom & Retail Branch Network</h2>
            <p className="text-xs text-zinc-400">Live inventory synchronization across physical retail counters.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-100">Mirpur Benaroshi Polli Counter #01</h3>
              <p className="text-xs text-zinc-400">POS Terminals: 3 Active • Live Inventory: 842 Sarees</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-100">Dhanmondi Bridal Studio Counter #02</h3>
              <p className="text-xs text-zinc-400">POS Terminals: 2 Active • Live Inventory: 380 Sarees</p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: TRANSFER */}
      {activeSubTab === 'transfer' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Inter-Warehouse Stock Transfer Requisition</h2>
            <p className="text-xs text-zinc-400">Move products securely between Mirpur Vault and Dhanmondi Showroom.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4 max-w-xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Source Warehouse</label>
                <select className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs">
                  <option>Mirpur Flagship Central Vault</option>
                  <option>Tangail Guild Central Hub</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Destination Branch</label>
                <select className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs">
                  <option>Dhanmondi Bridal Showroom Vault</option>
                  <option>Mirpur Flagship Central Vault</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Select SKU to Transfer</label>
              <select className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs">
                <option>SKU-KNT-001 - Royal Maroon Pure Katan Saree (Available: 4)</option>
                <option>SKU-JMD-104 - Antique White Jamdani Saree (Available: 5)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Transfer Quantity</label>
              <input type="number" placeholder="2" className="w-full p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono" />
            </div>

            <button className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30">
              Dispatch Inter-Branch Transfer Manifest
            </button>
          </div>
        </div>
      )}

      {/* SUB-VIEW 5: DAMAGE LOG */}
      {activeSubTab === 'damage' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Damage & Dyeing Defect Loss Log</h2>
            <p className="text-xs text-zinc-400">Record weaving flaws, yarn tearing, and dye bleeding wastage.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
            <div>
              <span className="text-rose-400 font-mono font-bold">DAMAGE REPORT #DMG-09</span>
              <h4 className="text-zinc-100 font-semibold">1 Unit Gold Zardozi Tissue Saree - Border Thread Tear</h4>
              <p className="text-zinc-500 text-[10px]">Logged by Inspector Rashid • Mirpur Vault</p>
            </div>
            <span className="font-mono font-bold text-rose-400">৳ 185,000 Written Off</span>
          </div>
        </div>
      )}

      {/* SUB-VIEW 6: ADJUSTMENT */}
      {activeSubTab === 'adjustment' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Manual Stock Adjustment Ledger</h2>
            <p className="text-xs text-zinc-400">Reconcile physical floor counts with digital inventory records.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-2">
            <div className="flex justify-between font-mono text-zinc-400">
              <span>SKU-SPL-009 (Silk Thread Spools)</span>
              <span className="text-emerald-400 font-bold">+5 Spools Adjusted</span>
            </div>
            <p className="text-zinc-300">Reason: Found uncounted spools during Tangail warehouse audit.</p>
          </div>
        </div>
      )}

      {/* SUB-VIEW 7: CYCLE COUNT */}
      {activeSubTab === 'cycle' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Weekly Cycle Count Audit</h2>
              <p className="text-xs text-zinc-400">Blind physical stock verification audit for high-value bridal sarees.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              Start New Cycle Audit
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-2">
            <span className="text-xs font-bold text-emerald-400">Mirpur Vault A-04 Cycle Count - Completed (100% Accuracy)</span>
            <p className="text-zinc-400">142 SKUs physical count matched 100% with digital system totals.</p>
          </div>
        </div>
      )}

      {/* SUB-VIEW 8: TIMELINE */}
      {activeSubTab === 'timeline' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Inventory Lifecycle Audit Timeline</h2>
            <p className="text-xs text-zinc-400">Chrono-stream of material movements, sales, and warehouse transfers.</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-indigo-400 font-bold">2026-07-26 15:30</span> - POS Sale Completed #INV-8819 (Royal Maroon Katan Saree)
            </div>
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-indigo-400 font-bold">2026-07-26 11:00</span> - 20 Raw Silk Spools Dispatched to Tangail Loom Guild
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 9: MOVEMENT LOGS */}
      {activeSubTab === 'movement' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Stock Movement Logs</h2>
            <p className="text-xs text-zinc-400">Complete audit trail of stock entries, exits, and adjustments.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">Log ID</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3">From → To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 font-mono">
                {movementLogs.map(m => (
                  <tr key={m.id}>
                    <td className="p-3 text-indigo-400 font-bold">{m.id}</td>
                    <td className="p-3 text-zinc-400">{m.date}</td>
                    <td className="p-3 text-zinc-200">{m.sku}</td>
                    <td className="p-3 text-zinc-300">{m.type}</td>
                    <td className={`p-3 font-bold ${m.qty > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{m.qty}</td>
                    <td className="p-3 text-zinc-400">{m.from} → {m.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-VIEW 10: BARCODE LOOKUP */}
      {activeSubTab === 'barcode' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Instant Barcode / RFID Scanner Lookup</h2>
            <p className="text-xs text-zinc-400">Scan product tag barcode to instantly locate stock bin and movement history.</p>
          </div>

          <div className="flex space-x-3 max-w-md">
            <input
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              placeholder="Scan or enter barcode..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs font-mono"
            />
            <button className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">
              Search SKU
            </button>
          </div>

          {scannedProduct && (
            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-mono text-indigo-400 text-xs font-bold">{scannedProduct.sku}</span>
                  <h3 className="text-sm font-bold text-zinc-100">{scannedProduct.name}</h3>
                  <p className="text-xs text-zinc-400">Bin Location: {scannedProduct.location}</p>
                </div>
                <div className="text-right font-mono">
                  <span className="text-2xl font-bold text-emerald-400">{scannedProduct.stock} Units</span>
                  <span className="block text-[10px] text-zinc-500">In Stock</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 11: AI REORDER FORECAST */}
      {activeSubTab === 'ai' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Katan AI Reorder Forecast Copilot</h2>
              <p className="text-xs text-zinc-400">Predictive yarn procurement based on upcoming bridal seasonal demand spikes.</p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-indigo-950/60 border border-indigo-800 text-xs space-y-3">
            <h3 className="font-bold text-indigo-300 text-sm">AI Stock Recommendation</h3>
            <p className="text-indigo-200 leading-relaxed">
              Based on 3-year historical sales velocity, demand for <strong>Royal Maroon Katan</strong> and <strong>Gold Zardozi Tissue Sarees</strong> will spike 42% between August 10 and September 25.
            </p>
            <div className="pt-2 flex items-center space-x-3 font-bold">
              <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs">
                Auto-Generate PO for 20 Silk Yarn Spools
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 12: LOW STOCK MATRIX */}
      {activeSubTab === 'low' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Low Stock Alert Matrix</h2>
            <p className="text-xs text-zinc-400">Products reaching critical safety stock thresholds.</p>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
              <div>
                <h4 className="font-bold text-zinc-100">Gold Zardozi Tissue Silk Bridal Saree (SKU-ZRD-088)</h4>
                <span className="text-zinc-500 text-[10px]">Current Stock: 2 Units • Reorder Min: 5 Units</span>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-xs">
                Critical - Reorder Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 13: DEAD STOCK */}
      {activeSubTab === 'dead' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Dead Stock & Slow-Moving Inventory Analysis</h2>
            <p className="text-xs text-zinc-400">SKUs with zero sales velocity over the past 90 days.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-2">
            <span className="font-bold text-amber-400">Light Pink Organza Printed Saree (SKU-ORG-90)</span>
            <p className="text-zinc-400">14 units unsold for 120 days. Capital tied up: ৳ 420,000.</p>
            <button className="px-3 py-1 rounded-lg bg-amber-600/20 text-amber-300 border border-amber-500/30 font-bold text-[11px]">
              Apply 15% Seasonal Clearance Discount
            </button>
          </div>
        </div>
      )}

      {/* SUB-VIEW 14: VELOCITY CHARTS */}
      {activeSubTab === 'charts' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Inventory Turnover & Velocity Analytics</h2>
            <p className="text-xs text-zinc-400">Stock turnover ratio and holding period metrics.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">Stock Turnover Ratio:</span>
              <div className="text-2xl font-bold text-indigo-400">8.4x / Year</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">Average Holding Period:</span>
              <div className="text-2xl font-bold text-emerald-400">43.2 Days</div>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500">Inventory Accuracy Rate:</span>
              <div className="text-2xl font-bold text-amber-400">99.8%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
