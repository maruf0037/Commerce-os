import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  AlertTriangle, 
  UserCheck, 
  Truck, 
  Sparkles, 
  BarChart3, 
  Calendar as CalendarIcon, 
  Bell, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight, 
  Plus, 
  RefreshCw, 
  Send, 
  CheckCircle2, 
  Clock, 
  Filter, 
  ChevronRight, 
  ShoppingCart, 
  ShieldCheck,
  Building2,
  Users
} from 'lucide-react';

interface ExecutiveDashboardProps {
  darkMode: boolean;
}

export const ExecutiveDashboardSection: React.FC<ExecutiveDashboardProps> = ({ darkMode }) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [activeNotificationTab, setActiveNotificationTab] = useState<'all' | 'unread' | 'urgent'>('all');
  const [selectedQuickAction, setSelectedQuickAction] = useState<string | null>(null);

  // Sample data for Revenue & Profit chart
  const analyticsData = [
    { day: 'Mon', revenue: 380000, profit: 112000 },
    { day: 'Tue', revenue: 420000, profit: 128000 },
    { day: 'Wed', revenue: 310000, profit: 89000 },
    { day: 'Thu', revenue: 540000, profit: 162000 },
    { day: 'Fri', revenue: 490000, profit: 147000 },
    { day: 'Sat', revenue: 680000, profit: 204000 },
    { day: 'Sun', revenue: 485200, profit: 142600 },
  ];

  const maxVal = 700000;

  // Low Stock Items
  const lowStockItems = [
    { id: 'SKU-KNT-001', name: 'Royal Maroon Pure Katan Saree', stock: 2, min: 10, status: 'Critical' },
    { id: 'SKU-ZRD-088', name: 'Gold Zardozi Tissue Silk Saree', stock: 1, min: 5, status: 'Critical' },
    { id: 'SKU-JMD-104', name: 'Antique White Jamdani Handloom', stock: 3, min: 8, status: 'Warning' },
  ];

  // Supplier Dues
  const supplierDues = [
    { supplier: 'Mirpur Silk Yarn Mills', amount: 180000, due: '2026-07-30', status: 'Due Soon' },
    { supplier: 'Tangail Loom Artisan Guild', amount: 140000, due: '2026-08-05', status: 'Upcoming' },
  ];

  // Customer Dues
  const customerDues = [
    { customer: 'Farhana Rahman (Bridal Custom)', amount: 250000, invoice: 'INV-2026-881', daysOverdue: 3 },
    { customer: 'Dhakaiya Heritage Boutique', amount: 160000, invoice: 'INV-2026-790', daysOverdue: 0 },
  ];

  // Recent Activity Feed
  const recentActivities = [
    { id: 1, type: 'Sale', title: 'POS Sale Completed', detail: 'Crimson Bridal Katan #094', amount: '৳ 125,000', time: '12 mins ago', badge: 'POS Terminal' },
    { id: 2, type: 'Payout', title: 'Weaver Payout Approved', detail: 'Master Artisan Kabir (Mirpur Unit)', amount: '৳ 45,000', time: '42 mins ago', badge: 'Ledger' },
    { id: 3, type: 'Stock', title: 'Inventory Received', detail: '20 units Raw Silk Spools from Rajshahi', amount: '20 Units', time: '2 hours ago', badge: 'Warehouse' },
    { id: 4, type: 'AI', title: 'AI Price Optimization', detail: 'Adjusted Gold Brocade tier pricing (+4%)', amount: 'Margin +2.8%', time: '4 hours ago', badge: 'Katan AI' },
  ];

  // Calendar Events
  const calendarEvents = [
    { date: 'Today, 4:00 PM', title: 'Raw Silk Yarn Delivery', location: 'Warehouse Gate B', category: 'Logistics' },
    { date: 'Tomorrow, 11:00 AM', title: 'Bridal VIP Custom Consultation', location: 'Mirpur Flagship Showroom', category: 'Sales' },
    { date: 'Jul 29, 2026', title: 'Monthly Weaver Commission Payout', location: 'Tangail Guild Hub', category: 'Finance' },
  ];

  // Notifications
  const notifications = [
    { id: 1, title: 'Low Stock Alert: Royal Maroon Katan', text: 'Only 2 items remaining in Mirpur warehouse.', type: 'urgent', time: '10m ago' },
    { id: 2, title: 'Supplier Invoice Due', text: 'Mirpur Silk Yarn Mills invoice of ৳ 180,000 due in 4 days.', type: 'unread', time: '1h ago' },
    { id: 3, title: 'Weekly Profit Margin Target Achieved', text: 'Gross margin hit 29.4% (Target: 28.0%).', type: 'info', time: '3h ago' },
  ];

  return (
    <div className="space-[#0d0d10] space-y-8 animate-fadeIn">
      {/* Top Banner & Header Status */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Executive View Mode
            </span>
            <span className="text-xs text-zinc-500">• Benaroshi Polli Headquarters</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Chief Executive Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Real-time operational telemetry, financial balance sheet, inventory risk, and AI intelligence.
          </p>
        </div>

        {/* Action Controls & Date Indicator */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-zinc-400 bg-zinc-800/80 px-3.5 py-2 rounded-xl border border-zinc-700/80">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Jul 26, 2026 • 15:33 GMT+6</span>
          </div>
          <button 
            onClick={() => setSelectedQuickAction('refreshed')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Enterprise Ledger</span>
          </button>
        </div>
      </div>

      {/* 1. Core Business KPIs Grid (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Today's Sales */}
        <div className={`p-5 rounded-2xl border transition-all hover:border-zinc-700 ${
          darkMode ? 'bg-zinc-900 border-zinc-800/80 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400">Today's Sales</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-zinc-100 tracking-tight">
              ৳ 485,200
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+18.4% vs yesterday</span>
              <span className="text-zinc-500 font-normal">(Target: ৳450k)</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Today's Profit */}
        <div className={`p-5 rounded-2xl border transition-all hover:border-zinc-700 ${
          darkMode ? 'bg-zinc-900 border-zinc-800/80 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400">Today's Net Profit</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-zinc-100 tracking-tight">
              ৳ 142,600
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-indigo-400 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>29.4% Net Margin</span>
              <span className="text-zinc-500 font-normal">(+1.8% vs avg)</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Cash Flow */}
        <div className={`p-5 rounded-2xl border transition-all hover:border-zinc-700 ${
          darkMode ? 'bg-zinc-900 border-zinc-800/80 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400">Net Cash Flow</span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-zinc-100 tracking-tight">
              ৳ 1,280,000
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span className="text-emerald-400">In: ৳1.80M</span>
              <span className="text-rose-400">Out: ৳520K</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Inventory Summary */}
        <div className={`p-5 rounded-2xl border transition-all hover:border-zinc-700 ${
          darkMode ? 'bg-zinc-900 border-zinc-800/80 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400">Inventory Valuation</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold font-mono text-zinc-100 tracking-tight">
              ৳ 18.45M
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-amber-400 font-medium">
              <span>1,420 Active Sarees & Spools</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. AI Business Advisor Banner */}
      <div className={`p-6 rounded-2xl border relative overflow-hidden ${
        darkMode 
          ? 'bg-gradient-to-r from-indigo-950/80 via-zinc-900 to-zinc-900 border-indigo-800/50 text-zinc-100' 
          : 'bg-gradient-to-r from-indigo-50 via-white to-amber-50 border-indigo-200 text-zinc-900'
      }`}>
        <div className="flex items-start space-x-4 relative z-10">
          <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 flex-shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base flex items-center space-x-2 text-indigo-300">
                <span>Katan AI Strategic Business Advisor</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Live Recommendations
                </span>
              </h3>
              <span className="text-xs text-zinc-400 hidden sm:block">Confidence Score: 98.4%</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 font-semibold text-indigo-400">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Bridal Demand Forecast</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Crimson & Royal Maroon Katan sales spike expected +35% over next 14 days. Re-order 15 spools of zari thread immediately.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 font-semibold text-emerald-400">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Margin Optimization</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Bulk yarn procurement from Tangail guild saved ৳ 42,000 this month, raising gross margin to 29.4%.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 font-semibold text-amber-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Receivables Action</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  3 customer invoices totaling ৳ 250,000 reaching due date. Automated SMS reminders queued for 10:00 AM.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Revenue & Profit Analytics Dual Chart Section */}
      <div className={`p-6 rounded-2xl border space-y-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
              <span>Revenue & Net Profit Analytics</span>
            </h2>
            <p className="text-xs text-zinc-400">
              Daily revenue velocity mapped against net profit margin yields.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-3 text-xs font-medium mr-2">
              <span className="flex items-center space-x-1.5 text-indigo-400">
                <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />
                <span>Revenue</span>
              </span>
              <span className="flex items-center space-x-1.5 text-emerald-400">
                <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
                <span>Net Profit</span>
              </span>
            </div>

            <div className="flex items-center border border-zinc-800 rounded-xl overflow-hidden p-1 bg-zinc-950 text-xs">
              {(['7d', '30d', '90d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 rounded-lg font-mono transition-all ${
                    timeRange === range
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {range.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="h-64 flex items-end space-x-4 sm:space-x-8 pt-8 pb-4 border-b border-zinc-800 px-2">
          {analyticsData.map((item, idx) => {
            const revHeight = (item.revenue / maxVal) * 100;
            const profitHeight = (item.profit / maxVal) * 100;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="w-full flex justify-center items-end space-x-1.5 h-full relative">
                  {/* Revenue Bar */}
                  <div 
                    style={{ height: `${revHeight}%` }}
                    className="w-1/2 bg-indigo-600/80 hover:bg-indigo-500 rounded-t-md transition-all relative group/bar"
                  >
                    <div className="opacity-0 group-hover/bar:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-950 text-zinc-100 text-[10px] font-mono px-2 py-1 rounded border border-zinc-800 whitespace-nowrap z-20 transition-opacity">
                      ৳ {(item.revenue / 1000).toFixed(0)}k
                    </div>
                  </div>

                  {/* Profit Bar */}
                  <div 
                    style={{ height: `${profitHeight}%` }}
                    className="w-1/2 bg-emerald-500/80 hover:bg-emerald-400 rounded-t-md transition-all relative group/bar"
                  >
                    <div className="opacity-0 group-hover/bar:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-950 text-zinc-100 text-[10px] font-mono px-2 py-1 rounded border border-zinc-800 whitespace-nowrap z-20 transition-opacity">
                      ৳ {(item.profit / 1000).toFixed(0)}k
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono text-zinc-400 mt-2 font-medium">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-zinc-400 pt-2">
          <div>Peak Revenue: <span className="text-zinc-100 font-bold">৳ 680,000 (Sat)</span></div>
          <div>Avg Margin: <span className="text-emerald-400 font-bold">29.4%</span></div>
          <div>Cumulative 7D Total: <span className="text-indigo-400 font-bold">৳ 3,305,200</span></div>
        </div>
      </div>

      {/* 4. Three-Column Ledger: Low Stock + Supplier Due + Customer Due */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Low Stock Items */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Low Stock Alerts</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              3 Critical
            </span>
          </div>

          <div className="space-y-3">
            {lowStockItems.map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">{item.name}</h4>
                    <span className="text-[10px] font-mono text-zinc-500">{item.id}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    item.status === 'Critical' 
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {item.stock} left (Min: {item.min})
                  </span>
                </div>
                <button className="w-full py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-[11px] font-medium transition-all">
                  Re-order Spools
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Supplier Due */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-rose-400" />
              <span>Supplier Payables</span>
            </h3>
            <span className="text-[10px] font-mono text-rose-400 font-bold">
              ৳ 320,000 Total
            </span>
          </div>

          <div className="space-y-3">
            {supplierDues.map((sup, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">{sup.supplier}</h4>
                    <span className="text-[10px] font-mono text-zinc-500">Due Date: {sup.due}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-rose-400">
                    ৳ {sup.amount.toLocaleString()}
                  </span>
                </div>
                <button className="w-full py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium transition-all">
                  Process Bank Payout
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Due */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
              <Users className="w-4 h-4 text-sky-400" />
              <span>Customer Receivables</span>
            </h3>
            <span className="text-[10px] font-mono text-sky-400 font-bold">
              ৳ 410,000 Outstanding
            </span>
          </div>

          <div className="space-y-3">
            {customerDues.map((cust, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">{cust.customer}</h4>
                    <span className="text-[10px] font-mono text-zinc-500">{cust.invoice}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-400">
                    ৳ {cust.amount.toLocaleString()}
                  </span>
                </div>
                <button className="w-full py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-[11px] font-medium transition-all flex items-center justify-center space-x-1">
                  <Send className="w-3 h-3" />
                  <span>Send SMS Reminder</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Quick Actions + Recent Activity + Calendar + Notification Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Quick Actions & Activity Feed */}
        <div className="lg:col-span-8 space-y-6">
          {/* Quick Actions Panel */}
          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
          }`}>
            <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Executive Quick Actions</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button 
                onClick={() => setSelectedQuickAction('POS Terminal opened')}
                className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-indigo-500/50 text-left space-y-2 transition-all group"
              >
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 w-fit group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ShoppingCart className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">New POS Sale</div>
                  <div className="text-[10px] text-zinc-500">Scan Barcode / Custom</div>
                </div>
              </button>

              <button 
                onClick={() => setSelectedQuickAction('Weaver payout initiated')}
                className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 text-left space-y-2 transition-all group"
              >
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 w-fit group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">Weaver Payout</div>
                  <div className="text-[10px] text-zinc-500">Direct Guild Settlement</div>
                </div>
              </button>

              <button 
                onClick={() => setSelectedQuickAction('Stock scan logged')}
                className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 text-left space-y-2 transition-all group"
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 w-fit group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">New Saree SKU</div>
                  <div className="text-[10px] text-zinc-500">Add Weave Variant</div>
                </div>
              </button>

              <button 
                onClick={() => setSelectedQuickAction('Katan AI audit triggered')}
                className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-sky-500/50 text-left space-y-2 transition-all group"
              >
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 w-fit group-hover:bg-sky-600 group-hover:text-white transition-all">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">Run AI Audit</div>
                  <div className="text-[10px] text-zinc-500">Inventory & Margins</div>
                </div>
              </button>
            </div>

            {selectedQuickAction && (
              <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800 text-xs text-indigo-300 flex items-center justify-between">
                <span>Action Executed: <strong>{selectedQuickAction}</strong></span>
                <button onClick={() => setSelectedQuickAction(null)} className="text-xs underline hover:text-white">Dismiss</button>
              </div>
            )}
          </div>

          {/* Recent Activity Audit Feed */}
          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>Recent Audit Activity Feed</span>
              </h3>
              <span className="text-xs text-zinc-500">Real-time Stream</span>
            </div>

            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-zinc-800 text-indigo-400 font-mono text-xs">
                      {act.type}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-200">{act.title}</div>
                      <div className="text-[11px] text-zinc-400">{act.detail}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-zinc-100">{act.amount}</div>
                    <div className="text-[10px] text-zinc-500">{act.time} • {act.badge}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Calendar & Notification Center */}
        <div className="lg:col-span-4 space-y-6">
          {/* Notification Center */}
          <div className={`p-5 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
                <Bell className="w-4 h-4 text-indigo-400" />
                <span>Notification Center</span>
              </h3>
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            </div>

            <div className="flex border-b border-zinc-800 text-xs">
              {(['all', 'unread', 'urgent'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveNotificationTab(tab)}
                  className={`flex-1 py-1.5 font-medium border-b-2 text-center transition-all ${
                    activeNotificationTab === tab
                      ? 'border-indigo-500 text-indigo-400 font-bold'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {notifications.map((note) => (
                <div key={note.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-1">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-zinc-200">{note.title}</span>
                    <span className="text-[10px] font-mono text-zinc-500">{note.time}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">{note.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar & Event Planner */}
          <div className={`p-5 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="font-serif font-bold text-sm text-zinc-100 flex items-center space-x-2">
                <CalendarIcon className="w-4 h-4 text-indigo-400" />
                <span>Executive Agenda</span>
              </h3>
              <span className="text-[10px] font-mono text-zinc-400">July 2026</span>
            </div>

            <div className="space-y-3">
              {calendarEvents.map((evt, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-indigo-400 font-bold">{evt.date}</span>
                    <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-[9px] font-mono text-zinc-400">{evt.category}</span>
                  </div>
                  <h4 className="font-semibold text-zinc-200">{evt.title}</h4>
                  <p className="text-[10px] text-zinc-500">{evt.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
