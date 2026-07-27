import React, { useState } from 'react';
import {
  Calculator,
  Wallet,
  Landmark,
  TrendingDown,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  FileSpreadsheet,
  BookOpen,
  PieChart,
  BarChart3,
  Receipt,
  FileText,
  CreditCard,
  Plus,
  Search,
  Filter,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RefreshCw,
  Eye,
  ChevronRight,
  Building2,
  UserCheck,
  ShieldCheck,
  Layers
} from 'lucide-react';

interface AccountingSectionProps {
  darkMode: boolean;
}

export const AccountingSection: React.FC<AccountingSectionProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'cashbook'
    | 'bank'
    | 'expense'
    | 'income'
    | 'supplier_due'
    | 'customer_due'
    | 'journal'
    | 'ledger'
    | 'pnl'
    | 'tax'
    | 'analytics'
  >('dashboard');

  const [dateRange, setDateRange] = useState('July 2026');

  // Key Financial Figures
  const stats = {
    totalRevenue: 24850000,
    totalExpenses: 14200000,
    netProfit: 10650000,
    profitMargin: '42.85%',
    cashOnHand: 3450000,
    bankBalance: 18900000,
    supplierDueTotal: 6800000,
    customerDueTotal: 4250000,
    vatTaxCollected: 1242500
  };

  // Sample Expenses
  const expenses = [
    { id: 'EXP-901', title: 'Mirpur Showroom Lease & Rent', category: 'Showroom Ops', amount: 350000, date: '2026-07-01', vendor: 'Eastern Housing Ltd', status: 'Paid', method: 'Bank Transfer' },
    { id: 'EXP-902', title: 'Tangail Pit Loom Master Artisan Wages', category: 'Direct Labor', amount: 820000, date: '2026-07-05', vendor: 'Weaver Guild Coop', status: 'Paid', method: 'Cash' },
    { id: 'EXP-903', title: 'Pure Zari Gold Wire Import Shipment', category: 'Raw Material', amount: 1250000, date: '2026-07-12', vendor: 'Surat Metallic Yarn Co', status: 'Paid', method: 'LC Bank Transfer' },
    { id: 'EXP-904', title: 'Facebook & Instagram Bridal Ads', category: 'Marketing', amount: 180000, date: '2026-07-18', vendor: 'Meta Platforms', status: 'Paid', method: 'EBL Visa Credit' },
    { id: 'EXP-905', title: 'Showroom Electricity & Climate Control', category: 'Utilities', amount: 65000, date: '2026-07-22', vendor: 'DESCO Dhaka', status: 'Pending', method: 'bKash Pay' },
  ];

  // Sample Income Vouchers
  const incomes = [
    { id: 'INC-401', title: 'Mirpur POS Retail Saree Sales (Daily Batch)', source: 'Retail POS', amount: 1420000, date: '2026-07-26', status: 'Cleared' },
    { id: 'INC-402', title: 'Wholesale Guild Saree Consignment #88', source: 'Wholesale Trade', amount: 3800000, date: '2026-07-25', status: 'Cleared' },
    { id: 'INC-403', title: 'Online E-Commerce Orders (bKash/Cards)', source: 'Web Storefront', amount: 950000, date: '2026-07-24', status: 'Cleared' },
    { id: 'INC-404', title: 'Bespoke Royal Bridal Lehenga Advance', source: 'Custom Bridal', amount: 500000, date: '2026-07-22', status: 'Cleared' },
  ];

  // Supplier Dues (Accounts Payable)
  const supplierDues = [
    { id: 'AP-101', supplier: 'Tangail Pit Loom Artisans Guild', totalBilled: 12500000, paid: 8500000, due: 4000000, dueDate: '2026-08-10', risk: 'Low' },
    { id: 'AP-102', supplier: 'Surat Zari & Silk Wire Mills', totalBilled: 6500000, paid: 4700000, due: 1800000, dueDate: '2026-08-15', risk: 'Low' },
    { id: 'AP-103', supplier: 'Jaipur Organic Silk Dyeing Works', totalBilled: 3200000, paid: 2200000, due: 1000000, dueDate: '2026-08-01', risk: 'Medium' },
  ];

  // Customer Dues (Accounts Receivable)
  const customerDues = [
    { id: 'AR-201', customer: 'Nusrat Jahan (Bridal Account)', phone: '+880 1711 900800', invoice: '#INV-8819', total: 185000, paid: 160000, due: 25000, dueDate: '2026-08-05' },
    { id: 'AR-202', customer: 'Chittagong Silk Heritage Boutique', phone: '+880 1812 000999', invoice: '#INV-8790', total: 4200000, paid: 2800000, due: 1400000, dueDate: '2026-08-12' },
    { id: 'AR-203', customer: 'Sylhet Imperial Silk Trade', phone: '+880 1911 444555', invoice: '#INV-8650', total: 6800000, paid: 3980000, due: 2825000, dueDate: '2026-08-20' },
  ];

  // Journal Vouchers
  const journals = [
    { id: 'JV-2026-001', date: '2026-07-26', title: 'POS Daily Cash Deposit to City Bank', debitAcc: 'City Bank Ltd - A/C 9012', creditAcc: 'Showroom Cash Till', amount: 850000 },
    { id: 'JV-2026-002', date: '2026-07-25', title: 'Weaver Guild Partial Advance Payment', debitAcc: 'Accounts Payable (Tangail)', creditAcc: 'BRAC Bank Ltd', amount: 1500000 },
    { id: 'JV-2026-003', date: '2026-07-22', title: 'Monthly Showroom Lease Accrual', debitAcc: 'Showroom Rent Expense', creditAcc: 'Accrued Expenses Liability', amount: 350000 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* SECTION HEADER & CONTROL BAR */}
      <div
        className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}
      >
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Double-Entry ERP Accounting Engine
            </span>
            <span className="text-xs text-zinc-500">• FY 2026-2027</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Financial Accounting & Double-Entry Ledger
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Cash book, bank reconciliation, supplier payables, customer receivables, automated journals, P&L, and NBR tax filing returns.
          </p>
        </div>

        {/* Global Period & Export Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Period: {dateRange}</span>
          </div>
          <button
            onClick={() => alert('Exporting full financial trial balance & ledger statement (Excel/PDF)...')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Statement</span>
          </button>
        </div>
      </div>

      {/* ACCOUNTING MODULE TABS (12 NAVIGATION MODULES) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-zinc-800 text-xs font-medium scrollbar-none">
        {[
          { id: 'dashboard', label: 'Financial Dashboard', icon: PieChart },
          { id: 'cashbook', label: 'Cash Book', icon: Wallet },
          { id: 'bank', label: 'Bank Accounts', icon: Landmark },
          { id: 'expense', label: 'Expenses', icon: TrendingDown },
          { id: 'income', label: 'Income & Revenue', icon: TrendingUp },
          { id: 'supplier_due', label: 'Supplier Due (AP)', icon: Building2 },
          { id: 'customer_due', label: 'Customer Due (AR)', icon: UserCheck },
          { id: 'journal', label: 'Journal Vouchers', icon: BookOpen },
          { id: 'ledger', label: 'General Ledger', icon: FileSpreadsheet },
          { id: 'pnl', label: 'Profit & Loss (P&L)', icon: Calculator },
          { id: 'tax', label: 'VAT & NBR Tax', icon: Receipt },
          { id: 'analytics', label: 'Financial Analytics', icon: BarChart3 }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20'
                  : 'bg-zinc-900/60 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800/80'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. FINANCIAL DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span>Total Gross Revenue</span>
                <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-mono font-bold text-zinc-100">
                ৳ {stats.totalRevenue.toLocaleString()}
              </div>
              <div className="text-[11px] text-emerald-400 font-mono">+18.4% vs last month</div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span>Operating Expenses</span>
                <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                  <ArrowDownRight className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-mono font-bold text-zinc-100">
                ৳ {stats.totalExpenses.toLocaleString()}
              </div>
              <div className="text-[11px] text-zinc-500 font-mono">Showroom, Labor & Imports</div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span>Net Operating Profit</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300">
                  {stats.profitMargin} Margin
                </span>
              </div>
              <div className="text-2xl font-mono font-bold text-emerald-400">
                ৳ {stats.netProfit.toLocaleString()}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">Audited EBITDA FY2026</div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400">
                <span>Total Liquid Cash & Bank</span>
                <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Landmark className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-mono font-bold text-indigo-300">
                ৳ {(stats.cashOnHand + stats.bankBalance).toLocaleString()}
              </div>
              <div className="text-[11px] text-zinc-400 font-mono">Cash + 3 Bank Accounts</div>
            </div>
          </div>

          {/* Cashflow Visual Chart & Quick Ledger Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Visual Bar Graph */}
            <div className="lg:col-span-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-serif font-bold text-zinc-100">Monthly Revenue vs Expenses Trend</h3>
                  <p className="text-xs text-zinc-400">Financial comparison across FY2026 Q1-Q3</p>
                </div>
                <div className="flex items-center space-x-3 text-xs font-mono">
                  <span className="flex items-center space-x-1">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                    <span className="text-zinc-300">Revenue</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                    <span className="text-zinc-300">Expenses</span>
                  </span>
                </div>
              </div>

              {/* Bar Chart Simulation */}
              <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2 border-b border-zinc-800">
                {[
                  { month: 'Apr', rev: 18, exp: 11 },
                  { month: 'May', rev: 21, exp: 12 },
                  { month: 'Jun', rev: 22, exp: 13 },
                  { month: 'Jul', rev: 25, exp: 14 },
                  { month: 'Aug', rev: 28, exp: 15 },
                  { month: 'Sep', rev: 31, exp: 16 }
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                      <div
                        style={{ height: `${item.rev * 3}px` }}
                        className="w-1/2 bg-emerald-500 rounded-t-md hover:bg-emerald-400 transition-all cursor-pointer"
                        title={`Revenue: ৳${item.rev}M`}
                      ></div>
                      <div
                        style={{ height: `${item.exp * 3}px` }}
                        className="w-1/2 bg-rose-500/80 rounded-t-md hover:bg-rose-400 transition-all cursor-pointer"
                        title={`Expenses: ৳${item.exp}M`}
                      ></div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 mt-2">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dues & Payables Card */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
              <h3 className="text-sm font-serif font-bold text-zinc-100">Working Capital Dues</h3>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Supplier Accounts Payable (AP):</span>
                  <span className="text-amber-400 font-bold font-mono">৳ {stats.supplierDueTotal.toLocaleString()}</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[65%]"></div>
                </div>
                <span className="text-[10px] text-zinc-500">3 Major Weaving Guilds Pending</span>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Customer Accounts Receivable (AR):</span>
                  <span className="text-emerald-400 font-bold font-mono">৳ {stats.customerDueTotal.toLocaleString()}</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[80%]"></div>
                </div>
                <span className="text-[10px] text-zinc-500">VIP Bridal & Wholesale Trade Credits</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CASH BOOK */}
      {activeTab === 'cashbook' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Showroom Physical Cash Book & Till Audit</h2>
              <p className="text-xs text-zinc-400">Daily opening balance, cash sales, petty expenses, and bank cash drop logs.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20">
              + Post Cash Journal
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Morning Opening Cash Till:</span>
              <strong className="text-base text-zinc-100">৳ 500,000</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Today's POS Cash Collections:</span>
              <strong className="text-base text-emerald-400">+৳ 1,420,000</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Net Cash Till Balance:</span>
              <strong className="text-base text-indigo-300">৳ 3,450,000</strong>
            </div>
          </div>
        </div>
      )}

      {/* 3. BANK ACCOUNTS */}
      {activeTab === 'bank' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Corporate Bank Accounts & Reconciliation</h2>
              <p className="text-xs text-zinc-400">Linked commercial bank accounts for guild transfers, LC, and POS merchant drops.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Reconcile Bank Statement
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { bank: 'The City Bank Ltd', acc: 'A/C 110928374001', branch: 'Mirpur Branch', balance: 11200000, status: 'Synced' },
              { bank: 'BRAC Bank PLC', acc: 'A/C 150220918230', branch: 'Gulshan Corporate', balance: 5400000, status: 'Synced' },
              { bank: 'Eastern Bank Ltd (EBL)', acc: 'A/C 104200881921', branch: 'Dhanmondi Branch', balance: 2300000, status: 'Synced' },
            ].map((b, i) => (
              <div key={i} className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{b.status}</span>
                <h3 className="text-sm font-bold text-zinc-100">{b.bank}</h3>
                <p className="text-xs text-zinc-500 font-mono">{b.acc} • {b.branch}</p>
                <div className="pt-2 text-lg font-mono font-bold text-indigo-300">
                  ৳ {b.balance.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. EXPENSES */}
      {activeTab === 'expense' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Operating Expense Vouchers</h2>
              <p className="text-xs text-zinc-400">Track showroom rent, raw zari imports, weaver wages, and marketing spend.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/20">
              + Add Expense Voucher
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Expense Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Vendor</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Payment Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {expenses.map(e => (
                  <tr key={e.id}>
                    <td className="p-3 font-mono text-indigo-400">{e.id}</td>
                    <td className="p-3 font-semibold text-zinc-100">{e.title}</td>
                    <td className="p-3 text-zinc-400">{e.category}</td>
                    <td className="p-3 text-zinc-300">{e.vendor}</td>
                    <td className="p-3 font-mono font-bold text-rose-400">৳ {e.amount.toLocaleString()}</td>
                    <td className="p-3 font-mono text-[10px] text-zinc-400">{e.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. INCOME */}
      {activeTab === 'income' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Revenue & Income Streams</h2>
            <p className="text-xs text-zinc-400">POS retail, wholesale guild orders, e-commerce, and custom bridal commissions.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">Voucher ID</th>
                  <th className="p-3">Income Source</th>
                  <th className="p-3">Channel</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {incomes.map(inc => (
                  <tr key={inc.id}>
                    <td className="p-3 font-mono text-indigo-400">{inc.id}</td>
                    <td className="p-3 font-semibold text-zinc-100">{inc.title}</td>
                    <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">{inc.source}</span></td>
                    <td className="p-3 font-mono text-zinc-400">{inc.date}</td>
                    <td className="p-3 font-mono font-bold text-emerald-400">৳ {inc.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. SUPPLIER DUE (AP) */}
      {activeTab === 'supplier_due' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Supplier Accounts Payable (AP) Ledger</h2>
              <p className="text-xs text-zinc-400">Outstanding payables to weaver co-ops and raw material yarn importers.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold">
              Pay Supplier Due
            </button>
          </div>

          <div className="space-y-3">
            {supplierDues.map(sd => (
              <div key={sd.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-bold text-zinc-100">{sd.supplier}</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">Billed: ৳{sd.totalBilled.toLocaleString()} • Paid: ৳{sd.paid.toLocaleString()}</span>
                </div>
                <div className="text-right font-mono">
                  <span className="text-amber-400 font-bold block text-sm">Due: ৳{sd.due.toLocaleString()}</span>
                  <span className="text-[10px] text-zinc-500">Due Date: {sd.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. CUSTOMER DUE (AR) */}
      {activeTab === 'customer_due' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Customer Accounts Receivable (AR) Ledger</h2>
            <p className="text-xs text-zinc-400">Credit balances, wholesale buyer trade dues, and VIP bridal client credit.</p>
          </div>

          <div className="space-y-3">
            {customerDues.map(cd => (
              <div key={cd.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
                <div>
                  <h3 className="font-bold text-zinc-100">{cd.customer}</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">{cd.phone} • Invoice {cd.invoice}</span>
                </div>
                <div className="text-right font-mono">
                  <span className="text-emerald-400 font-bold block text-sm">Receivable: ৳{cd.due.toLocaleString()}</span>
                  <span className="text-[10px] text-zinc-500">Target Date: {cd.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. JOURNAL VOUCHERS */}
      {activeTab === 'journal' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Automated Double-Entry Journal Vouchers</h2>
              <p className="text-xs text-zinc-400">Balanced debit and credit transaction records.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              Create Manual Journal Entry
            </button>
          </div>

          <div className="space-y-3">
            {journals.map(j => (
              <div key={j.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-2">
                <div className="flex justify-between items-center font-mono">
                  <span className="text-indigo-400 font-bold">{j.id} ({j.date})</span>
                  <span className="text-zinc-100 font-bold">৳ {j.amount.toLocaleString()}</span>
                </div>
                <h4 className="font-semibold text-zinc-200">{j.title}</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1 text-zinc-400 border-t border-zinc-800/80">
                  <div>Debit: <span className="text-emerald-400">{j.debitAcc}</span></div>
                  <div>Credit: <span className="text-rose-400">{j.creditAcc}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. GENERAL LEDGER */}
      {activeTab === 'ledger' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Chart of Accounts & General Ledger</h2>
            <p className="text-xs text-zinc-400">Master account head balance hierarchy.</p>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {[
              { code: '1000', name: 'ASSETS - Cash & Liquid Bank Accounts', balance: '৳ 22,350,000', type: 'Asset' },
              { code: '1200', name: 'ASSETS - Inventory Valuation (Raw & Finished Sarees)', balance: '৳ 68,500,000', type: 'Asset' },
              { code: '2000', name: 'LIABILITIES - Accounts Payable (Weaver Guilds)', balance: '৳ 6,800,000', type: 'Liability' },
              { code: '3000', name: 'EQUITY - Retained Earnings & Capital', balance: '৳ 73,400,000', type: 'Equity' },
            ].map((acc, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                <div>
                  <span className="text-indigo-400 font-bold mr-2">{acc.code}</span>
                  <span className="text-zinc-200 font-bold">{acc.name}</span>
                </div>
                <span className="text-emerald-400 font-bold">{acc.balance}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. PROFIT & LOSS */}
      {activeTab === 'pnl' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Profit & Loss Statement (P&L)</h2>
            <p className="text-xs text-zinc-400">Audited income statement for FY2026</p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-3">
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <span className="text-zinc-300 font-bold">Gross Sales Revenue:</span>
              <span className="text-emerald-400 font-bold">৳ 24,850,000</span>
            </div>
            <div className="flex justify-between text-rose-400">
              <span>Cost of Goods Sold (COGS - Weaving & Yarn):</span>
              <span>-৳ 9,800,000</span>
            </div>
            <div className="flex justify-between text-indigo-300 font-bold pt-1 border-t border-zinc-800">
              <span>GROSS PROFIT MARGIN:</span>
              <span>৳ 15,050,000</span>
            </div>
            <div className="flex justify-between text-rose-400 pt-2">
              <span>Showroom Operating Expenses (Rent, Salary, Power):</span>
              <span>-৳ 4,400,000</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-bold text-sm pt-2 border-t border-zinc-700">
              <span>NET OPERATING PROFIT (EBITDA):</span>
              <span>৳ 10,650,000</span>
            </div>
          </div>
        </div>
      )}

      {/* 11. TAX & VAT */}
      {activeTab === 'tax' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">National Board of Revenue (NBR) VAT & Tax Filings</h2>
            <p className="text-xs text-zinc-400">5% Retail VAT collection & monthly Mushak returns.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
            <span className="text-indigo-400 font-bold">BIN Number: 0001928374-001 (NBR Mirpur Circle 11)</span>
            <p className="text-zinc-300">July 2026 VAT Collected: ৳ 1,242,500</p>
            <span className="inline-block px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-bold">
              Mushak 9.1 Return Ready for Submission
            </span>
          </div>
        </div>
      )}

      {/* 12. FINANCIAL ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Financial Analytics & Profitability Ratios</h2>
            <p className="text-xs text-zinc-400">Return on Equity, Inventory Turnover Ratio, and Gross Margin Expansion.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500 text-[10px]">Gross Profit Margin Ratio:</span>
              <strong className="text-xl text-emerald-400 block">60.56%</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500 text-[10px]">Inventory Turnover Ratio:</span>
              <strong className="text-xl text-indigo-300 block">4.2x / Year</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-zinc-500 text-[10px]">Current Quick Ratio:</span>
              <strong className="text-xl text-amber-400 block">2.8 (Healthy)</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
