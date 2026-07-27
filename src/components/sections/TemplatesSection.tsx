import React, { useState } from 'react';
import { Layout, Table, Settings, BarChart2, TrendingUp, Users, Package, DollarSign, Filter, ArrowUpRight } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const TemplatesSection: React.FC<Props> = ({ darkMode }) => {
  const [templateTab, setTemplateTab] = useState('dashboard');

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Page & Layout Templates</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Standardized enterprise layouts for Benaroshi Polli operations, combining high-density tables with executive KPI grids.
        </p>
      </div>

      {/* Template Selector Tabs */}
      <div className="flex space-x-2 border-b pb-2 dark:border-slate-800">
        {[
          { id: 'dashboard', label: 'Omni-Channel Dashboard', icon: Layout },
          { id: 'table', label: 'Weaver Stock Ledger Table', icon: Table },
          { id: 'settings', label: 'Store Commission Settings', icon: Settings },
          { id: 'analytics', label: 'Yardage Forecast Analytics', icon: BarChart2 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = templateTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTemplateTab(tab.id)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#5C061C] text-amber-200 shadow-md shadow-rose-950/20'
                  : darkMode ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Template View 1: Omni-Channel Dashboard */}
      {templateTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Executive KPI Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Monthly Gross Revenue', val: '৳ 18,450,000', change: '+14.2%', icon: DollarSign, trend: 'up' },
              { label: 'Active Weavers on Loom', val: '48 Artisans', change: '12 Katan Looms', icon: Users, trend: 'neutral' },
              { label: 'Bridal Saree Stock', val: '312 Units', change: '8 Low Stock', icon: Package, trend: 'warning' },
              { label: 'Festival Pre-Orders', val: '৳ 6,200,000', change: '+22.5%', icon: TrendingUp, trend: 'up' }
            ].map((kpi, idx) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border space-y-2 ${
                    darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
                  }`}
                >
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="text-[11px] font-medium">{kpi.label}</span>
                    <Icon className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-xl font-bold font-serif">{kpi.val}</div>
                  <div className="flex items-center space-x-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>{kpi.change} vs previous month</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Table Mockup inside Dashboard */}
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <h3 className="font-serif font-bold text-sm mb-4">Recent Weaver Batch Settlements</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b text-slate-400 font-mono text-[10px] uppercase dark:border-slate-800">
                    <th className="pb-2">Batch ID</th>
                    <th className="pb-2">Master Weaver</th>
                    <th className="pb-2">Saree Weave Type</th>
                    <th className="pb-2">Completed Yardage</th>
                    <th className="pb-2">Settlement</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-2.5 font-mono text-slate-500">#BATCH-801</td>
                    <td className="py-2.5 font-semibold">Jalaluddin Mirpur</td>
                    <td className="py-2.5">Katan Pure Silk Zari</td>
                    <td className="py-2.5 font-mono">14.5 Meters</td>
                    <td className="py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">৳ 45,000</td>
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        Paid
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono text-slate-500">#BATCH-802</td>
                    <td className="py-2.5 font-semibold">Abul Kashem</td>
                    <td className="py-2.5">Jamdani 100 Count</td>
                    <td className="py-2.5 font-mono">11.0 Meters</td>
                    <td className="py-2.5 font-mono font-bold text-amber-600 dark:text-amber-400">৳ 28,000</td>
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                        Pending QC
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Template View 2: Full Stock Ledger Table */}
      {templateTab === 'table' && (
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h3 className="font-serif font-bold text-sm">Benaroshi Polli Master Stock Ledger</h3>
            <button className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border text-xs font-medium dark:border-slate-700">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter By Store Location</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b text-slate-400 font-mono text-[10px] uppercase dark:border-slate-800">
                  <th className="pb-3">SKU Barcode</th>
                  <th className="pb-3">Silk Variant Name</th>
                  <th className="pb-3">Base Color</th>
                  <th className="pb-3">Wholesale Price</th>
                  <th className="pb-3">Retail Price</th>
                  <th className="pb-3">Available Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                {[
                  { sku: 'SKU-BPM-2026-K9', name: 'Bridal Katan Silk Saree', color: 'Deep Maroon', ws: '৳ 32,000', rt: '৳ 45,000', qty: '12 Units' },
                  { sku: 'SKU-BPM-2026-J1', name: 'Jamdani Fine Weave Saree', color: 'Royal Off-White', ws: '৳ 14,000', rt: '৳ 18,500', qty: '8 Units' },
                  { sku: 'SKU-BPM-2026-Z4', name: 'Zardozi Tissue Embroidered', color: 'Antique Gold', ws: '৳ 48,000', rt: '৳ 62,000', qty: '3 Units' }
                ].map((row) => (
                  <tr key={row.sku} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="py-3 font-semibold text-rose-800 dark:text-rose-400">{row.sku}</td>
                    <td className="py-3 font-sans font-medium text-slate-800 dark:text-slate-200">{row.name}</td>
                    <td className="py-3 font-sans text-slate-500">{row.color}</td>
                    <td className="py-3">{row.ws}</td>
                    <td className="py-3 font-bold text-emerald-600 dark:text-emerald-400">{row.rt}</td>
                    <td className="py-3 font-semibold">{row.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Template View 3: Commission Settings */}
      {templateTab === 'settings' && (
        <div className={`p-6 rounded-2xl border space-y-6 max-w-2xl ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <h3 className="font-serif font-bold text-base">Master Weaver Commission & Fitting Rate Rules</h3>
          
          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold block">Katan Handloom Base Pay Rate (per meter)</label>
              <input type="text" defaultValue="৳ 3,200 / meter" className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] dark:border-slate-700" />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold block">Gold Zari Embroidery Bonus</label>
              <input type="text" defaultValue="15% additional on completion under 10 days" className="w-full p-2.5 rounded-xl border dark:bg-[#0F1115] dark:border-slate-700" />
            </div>

            <button className="px-4 py-2.5 rounded-xl bg-[#5C061C] text-amber-200 font-bold text-xs shadow">
              Save Commission Structure
            </button>
          </div>
        </div>
      )}

      {/* Template View 4: Analytics */}
      {templateTab === 'analytics' && (
        <div className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-[#181B22] border-slate-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <h3 className="font-serif font-bold text-base">Festival Season Yardage Yield Forecast</h3>
          <p className="text-xs text-slate-500">
            Predictive AI model projecting raw silk thread consumption for upcoming Eid & Wedding season.
          </p>

          <div className="h-48 bg-slate-100 dark:bg-slate-900 rounded-xl flex items-end p-4 space-x-3 justify-between">
            {[40, 65, 55, 80, 95, 120, 110, 140].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center space-y-1">
                <div className="w-full bg-gradient-to-t from-[#5C061C] to-amber-500 rounded-t" style={{ height: `${h}px` }} />
                <span className="text-[10px] font-mono text-slate-400">Wk {i+1}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
