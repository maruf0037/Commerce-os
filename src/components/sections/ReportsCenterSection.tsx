import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  PieChart as PieChartIcon,
  Download,
  Filter,
  Search,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Layers,
  ChevronRight,
  RefreshCw,
  FileSpreadsheet,
  FileText,
  DollarSign,
  Package,
  ShoppingBag,
  Users,
  Building2,
  Megaphone,
  Bot,
  Maximize2,
  Eye,
  SlidersHorizontal,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X
} from 'lucide-react';

interface ReportsCenterSectionProps {
  darkMode: boolean;
}

export const ReportsCenterSection: React.FC<ReportsCenterSectionProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<
    | 'sales'
    | 'inventory'
    | 'purchase'
    | 'supplier'
    | 'customer'
    | 'profit'
    | 'marketing'
    | 'ai_insights'
  >('sales');

  // Filters State
  const [selectedBranch, setSelectedBranch] = useState('All Branches');
  const [selectedPeriod, setSelectedPeriod] = useState('FY 2026-Q1');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Drill-down Modal State
  const [drillDownData, setDrillDownData] = useState<{
    title: string;
    metrics: { label: string; value: string }[];
    records: { id: string; name: string; category: string; amount: string; date: string; status: string }[];
  } | null>(null);

  // Sample BI Sales Data
  const salesMetrics = [
    { label: 'Total Net Revenue', value: '৳ 34,850,000', change: '+22.4%', isPos: true },
    { label: 'Average Order Value (AOV)', value: '৳ 28,400', change: '+8.1%', isPos: true },
    { label: 'Units Sold', value: '1,228 Sarees', change: '+14.2%', isPos: true },
    { label: 'Return Rate', value: '1.12%', change: '-0.3%', isPos: true },
  ];

  // Sales Records for Drill Down
  const salesDrillDown = [
    { id: 'INV-8901', name: 'Royal Crimson Gold Muslin Jamdani', category: 'Heritage Bridal', amount: '৳ 185,000', date: '2026-07-26', status: 'Completed' },
    { id: 'INV-8902', name: 'Tangail Pit Loom Silk Katan', category: 'Silk Craft', amount: '৳ 42,000', date: '2026-07-26', status: 'Completed' },
    { id: 'INV-8903', name: 'Handcrafted Zari Embroidery Lehenga', category: 'Custom Bridal', amount: '৳ 320,000', date: '2026-07-25', status: 'Completed' },
    { id: 'INV-8904', name: 'Monipuri Handloom Weave Special', category: 'Traditional', amount: '৳ 28,500', date: '2026-07-25', status: 'Completed' },
  ];

  // Inventory Metrics & Drill down
  const inventoryMetrics = [
    { label: 'Total Valuation', value: '৳ 68,500,000', change: '1,850 Units', isPos: true },
    { label: 'Inventory Turnover', value: '4.8x / Year', change: 'Optimal', isPos: true },
    { label: 'Stockout Risk Items', value: '14 Items', change: 'Action Req.', isPos: false },
    { label: 'Deadstock Ratio', value: '2.1%', change: 'Low', isPos: true },
  ];

  // Purchase Metrics
  const purchaseMetrics = [
    { label: 'Total Procurement', value: '৳ 14,200,000', change: '24 Orders', isPos: true },
    { label: 'Raw Gold Zari Wire Imports', value: '৳ 6,500,000', change: '4 Containers', isPos: true },
    { label: 'Weaver Guild Wages', value: '৳ 4,800,000', change: '180 Artisans', isPos: true },
    { label: 'Fulfillment Lead Time', value: '12 Days', change: '-2 Days', isPos: true },
  ];

  // Supplier Metrics
  const supplierMetrics = [
    { label: 'Active Weaving Guilds', value: '18 Cooperatives', change: 'Verified', isPos: true },
    { label: 'Outstanding Accounts Payable', value: '৳ 6,800,000', change: 'Due 15 Days', isPos: false },
    { label: 'Supplier On-Time Rate', value: '96.8%', change: '+3.2%', isPos: true },
    { label: 'Quality Pass Rate', value: '99.1%', change: 'ISO Standard', isPos: true },
  ];

  // Customer Metrics
  const customerMetrics = [
    { label: 'Total Active Accounts', value: '12,480 Clients', change: '+850 New', isPos: true },
    { label: 'VIP Bridal Club Members', value: '420 Clients', change: 'High LTV', isPos: true },
    { label: 'Accounts Receivable (AR)', value: '৳ 4,250,000', change: 'Collectable', isPos: true },
    { label: 'Repeat Purchase Rate', value: '41.2%', change: '+5.4%', isPos: true },
  ];

  // Profit Metrics
  const profitMetrics = [
    { label: 'Gross Operating Profit', value: '৳ 20,650,000', change: '59.2% Margin', isPos: true },
    { label: 'Net Profit After Taxes', value: '৳ 14,800,000', change: '42.4% Margin', isPos: true },
    { label: 'Operating Costs (OPEX)', value: '৳ 5,850,000', change: '-2.1%', isPos: true },
    { label: 'EBITDA Growth', value: '৳ 16,400,000', change: '+18.9%', isPos: true },
  ];

  // Marketing Metrics
  const marketingMetrics = [
    { label: 'Total Blended ROAS', value: '4.82x Return', change: '+0.6x', isPos: true },
    { label: 'Customer Acquisition Cost (CAC)', value: '৳ 420 / Lead', change: '-12%', isPos: true },
    { label: 'Total Campaign Impressions', value: '4.28M Imp', change: '+32%', isPos: true },
    { label: 'Omni-Channel Revenue Share', value: '68% Meta / 32% Google', change: 'Balanced', isPos: true },
  ];

  // Open drilldown helper
  const handleOpenDrillDown = (title: string, metrics: any[], records: any[]) => {
    setDrillDownData({
      title,
      metrics,
      records
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      {/* HEADER BAR & CONTROLS */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Enterprise Business Intelligence (BI) Engine
            </span>
            <span className="text-xs text-zinc-500">• Realtime OLAP Data Cube</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Reports & Analytics Intelligence Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Comprehensive financial, inventory, supplier, customer, and marketing drill-down analytics with predictive AI insights.
          </p>
        </div>

        {/* Global Filters & Export Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Branch Selector */}
          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300">
            <Building2 className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-transparent border-none text-xs text-zinc-200 focus:outline-none cursor-pointer"
            >
              <option value="All Branches">All Showroom Branches</option>
              <option value="Mirpur Flagship">Mirpur Flagship</option>
              <option value="Dhanmondi Boutique">Dhanmondi Boutique</option>
              <option value="Chittagong Store">Chittagong Store</option>
              <option value="Web Storefront">E-Commerce Web</option>
            </select>
          </div>

          {/* Period Selector */}
          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent border-none text-xs text-zinc-200 focus:outline-none cursor-pointer"
            >
              <option value="FY 2026-Q1">FY 2026 (Q1-Q3)</option>
              <option value="July 2026">July 2026 (Current)</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Year-to-Date">Year-to-Date (YTD)</option>
            </select>
          </div>

          {/* Export Menu Button */}
          <button
            onClick={() => alert('Generating BI Executive PDF Report & Excel Data Pivot Sheet...')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export BI Report</span>
          </button>
        </div>
      </div>

      {/* 8 CATEGORY NAVIGATION TABS */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-800 text-xs font-medium">
        {[
          { id: 'sales', label: 'Sales Analytics', icon: ShoppingBag },
          { id: 'inventory', label: 'Inventory Valuation', icon: Package },
          { id: 'purchase', label: 'Procurement & Purchase', icon: DollarSign },
          { id: 'supplier', label: 'Supplier Dues (AP)', icon: Building2 },
          { id: 'customer', label: 'Customer Dues (AR)', icon: Users },
          { id: 'profit', label: 'Profit & Loss (P&L)', icon: TrendingUp },
          { id: 'marketing', label: 'Marketing ROI', icon: Megaphone },
          { id: 'ai_insights', label: 'AI Predictive Insights', icon: Bot, badge: 'Neural AI' }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20 scale-[1.01]'
                  : 'bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="px-1.5 py-0.2 text-[9px] font-mono rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 1. SALES REPORTS */}
      {activeTab === 'sales' && (
        <div className="space-y-6">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {salesMetrics.map((m, idx) => (
              <div
                key={idx}
                onClick={() => handleOpenDrillDown(`Sales Category: ${m.label}`, [{ label: m.label, value: m.value }], salesDrillDown)}
                className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 transition-all cursor-pointer group space-y-2"
              >
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>{m.label}</span>
                  <span className="text-[10px] text-indigo-400 font-mono group-hover:underline flex items-center gap-1">
                    Drill Down <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
                <div className="text-2xl font-mono font-bold text-zinc-100">{m.value}</div>
                <div className="text-[11px] font-mono text-emerald-400">{m.change}</div>
              </div>
            ))}
          </div>

          {/* Visual Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sales Bar Graph */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-serif font-bold text-zinc-100">Monthly Sales Revenue Breakdown</h3>
                  <p className="text-xs text-zinc-400">Comparing Mirpur Flagship vs E-Commerce Online Channel</p>
                </div>
                <div className="flex items-center space-x-3 text-xs font-mono">
                  <span className="flex items-center space-x-1">
                    <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
                    <span className="text-zinc-300">Showroom POS</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span>
                    <span className="text-zinc-300">E-Commerce</span>
                  </span>
                </div>
              </div>

              {/* Bar Chart Simulation */}
              <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2 border-b border-zinc-800">
                {[
                  { month: 'Apr', pos: 22, web: 8 },
                  { month: 'May', pos: 26, web: 11 },
                  { month: 'Jun', pos: 28, web: 14 },
                  { month: 'Jul', pos: 32, web: 18 },
                  { month: 'Aug', pos: 35, web: 20 },
                  { month: 'Sep', pos: 40, web: 24 }
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                      <div
                        style={{ height: `${item.pos * 3.5}px` }}
                        className="w-1/2 bg-indigo-500 rounded-t-md hover:bg-indigo-400 transition-all cursor-pointer"
                        title={`POS: ৳${item.pos}M`}
                      ></div>
                      <div
                        style={{ height: `${item.web * 3.5}px` }}
                        className="w-1/2 bg-cyan-400 rounded-t-md hover:bg-cyan-300 transition-all cursor-pointer"
                        title={`Web: ৳${item.web}M`}
                      ></div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 mt-2">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Category Distribution */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
              <h3 className="text-sm font-serif font-bold text-zinc-100">Category Contribution Share</h3>
              
              <div className="space-y-3 font-mono text-xs">
                {[
                  { name: 'Heritage Katan Sarees', share: '42%', amount: '৳ 14.6M', color: 'bg-indigo-500' },
                  { name: 'Muslin Jamdani', share: '28%', amount: '৳ 9.7M', color: 'bg-cyan-400' },
                  { name: 'Bridal Lehengas', share: '18%', amount: '৳ 6.2M', color: 'bg-purple-500' },
                  { name: 'Silk Dupattas & Shawls', share: '12%', amount: '৳ 4.3M', color: 'bg-emerald-500' },
                ].map((cat, i) => (
                  <div key={i} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                    <div className="flex justify-between items-center text-zinc-300">
                      <span className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${cat.color}`}></span>
                        <span>{cat.name}</span>
                      </span>
                      <span className="font-bold text-zinc-100">{cat.share}</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className={`${cat.color} h-full`} style={{ width: cat.share }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. INVENTORY REPORTS */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {inventoryMetrics.map((m, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                <span className="text-xs text-zinc-400 block">{m.label}</span>
                <div className="text-2xl font-mono font-bold text-zinc-100">{m.value}</div>
                <div className="text-[11px] font-mono text-indigo-400">{m.change}</div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
            <h3 className="text-sm font-serif font-bold text-zinc-100">Low Stock Alert & Reorder Point Analysis</h3>
            <div className="space-y-2 font-mono text-xs">
              {[
                { name: 'Pure Gold Zari Muslin Jamdani', stock: '2 pcs remaining', min: '10 pcs', action: 'Reorder Sent to Guild #4' },
                { name: 'Tangail Handloom Silk Katan (Royal Blue)', stock: '4 pcs remaining', min: '15 pcs', action: 'Reorder Sent to Weaver Co-op' },
              ].map((item, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-zinc-950 border border-rose-500/30 flex justify-between items-center text-rose-300">
                  <div>
                    <span className="font-bold block text-zinc-100">{item.name}</span>
                    <span className="text-[10px] text-zinc-500">Current Stock: {item.stock} • Min Required: {item.min}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-[10px] font-bold">
                    {item.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. PURCHASE REPORTS */}
      {activeTab === 'purchase' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Procurement & Purchase Analytics</h2>
            <p className="text-xs text-zinc-400">Yarn imports, raw zari silver wire, and weaver guild wage expenditure.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            {purchaseMetrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 block">{m.label}</span>
                <strong className="text-xl text-zinc-100 block">{m.value}</strong>
                <span className="text-[10px] text-indigo-400">{m.change}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. SUPPLIER DUES */}
      {activeTab === 'supplier' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Supplier Dues & Accounts Payable (AP) Matrix</h2>
            <p className="text-xs text-zinc-400">Aging schedule of outstanding weaver co-op invoices and yarn suppliers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            {supplierMetrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 block">{m.label}</span>
                <strong className="text-xl text-amber-400 block">{m.value}</strong>
                <span className="text-[10px] text-zinc-400">{m.change}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. CUSTOMER DUES */}
      {activeTab === 'customer' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Customer Dues & Accounts Receivable (AR) Analytics</h2>
            <p className="text-xs text-zinc-400">Boutique wholesale trade credit and VIP bridal order balances.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            {customerMetrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 block">{m.label}</span>
                <strong className="text-xl text-emerald-400 block">{m.value}</strong>
                <span className="text-[10px] text-zinc-400">{m.change}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. PROFIT REPORTS */}
      {activeTab === 'profit' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Profitability & EBITDA Analytics</h2>
            <p className="text-xs text-zinc-400">Gross margin expansion, operating margin breakdown, and net profit ratios.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            {profitMetrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 block">{m.label}</span>
                <strong className="text-xl text-emerald-400 block">{m.value}</strong>
                <span className="text-[10px] text-zinc-400">{m.change}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. MARKETING REPORTS */}
      {activeTab === 'marketing' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Marketing ROI & Ad Spend Telemetry</h2>
            <p className="text-xs text-zinc-400">Customer acquisition cost (CAC), Facebook/Google campaign ROAS, and conversion value.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            {marketingMetrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 block">{m.label}</span>
                <strong className="text-xl text-purple-300 block">{m.value}</strong>
                <span className="text-[10px] text-zinc-400">{m.change}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. AI INSIGHTS */}
      {activeTab === 'ai_insights' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-cyan-500/30 space-y-6">
          <div className="flex items-center space-x-2">
            <Bot className="w-6 h-6 text-cyan-400 animate-pulse" />
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">AI Predictive Intelligence Engine Insights</h2>
              <p className="text-xs text-zinc-400">Automated neural pattern detection across financial, inventory, and marketing data.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <div className="p-5 rounded-xl bg-zinc-950 border border-cyan-500/20 space-y-2">
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">
                Margin Optimization Signal
              </span>
              <h3 className="font-bold text-zinc-100 text-sm">Increase Jamdani Silk Retail Price by +5%</h3>
              <p className="text-zinc-400 leading-relaxed text-[11px]">
                High wedding season demand velocity in Gulshan & Dhanmondi branches indicates price elasticity tolerance. Raising price generates an estimated ৳ 1,250,000 additional net profit without volume loss.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-950 border border-purple-500/20 space-y-2">
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">
                Inventory Re-allocation Alert
              </span>
              <h3 className="font-bold text-zinc-100 text-sm">Shift 40 Katan Sarees from Chittagong to Mirpur</h3>
              <p className="text-zinc-400 leading-relaxed text-[11px]">
                Mirpur showroom stockout probability is 84% over the next 10 days, while Chittagong inventory turnover is slower. Transferring inventory avoids revenue drop of ৳ 820,000.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* DRILL DOWN MODAL */}
      {drillDownData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl p-6 rounded-2xl bg-zinc-900 border border-zinc-700 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider block">Deep-Dive Inspection</span>
                <h3 className="text-lg font-serif font-bold text-zinc-100">{drillDownData.title}</h3>
              </div>
              <button
                onClick={() => setDrillDownData(null)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Metrics */}
            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              {drillDownData.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                  <span className="text-zinc-500 block text-[10px]">{m.label}</span>
                  <span className="text-base font-bold text-indigo-300">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Drill Down Records */}
            <div className="overflow-x-auto border border-zinc-800 rounded-xl">
              <table className="w-full text-left text-xs font-mono text-zinc-300">
                <thead className="bg-zinc-950 text-[10px] text-zinc-500 uppercase border-b border-zinc-800">
                  <tr>
                    <th className="p-3">Ref ID</th>
                    <th className="p-3">Item Description</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {drillDownData.records.map((r) => (
                    <tr key={r.id} className="hover:bg-zinc-800/50">
                      <td className="p-3 text-indigo-400 font-bold">{r.id}</td>
                      <td className="p-3 text-zinc-100">{r.name}</td>
                      <td className="p-3 text-zinc-400">{r.category}</td>
                      <td className="p-3 text-emerald-400 font-bold">{r.amount}</td>
                      <td className="p-3 text-zinc-500">{r.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setDrillDownData(null)}
                className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold font-mono"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
