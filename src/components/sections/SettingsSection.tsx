import React, { useState } from 'react';
import {
  Settings,
  Building,
  Users,
  Shield,
  Key,
  Warehouse,
  GitBranch,
  DollarSign,
  Barcode,
  CreditCard,
  Truck,
  Mail,
  MessageSquare,
  PhoneCall,
  Code,
  Bot,
  Database,
  FileCheck,
  ShieldAlert,
  Search,
  Plus,
  Edit3,
  Trash2,
  Save,
  CheckCircle2,
  RefreshCw,
  Lock,
  Globe,
  Sliders,
  ChevronRight,
  ExternalLink,
  Clock,
  Eye,
  AlertTriangle,
  Download,
  Copy,
  Check
} from 'lucide-react';

interface SettingsSectionProps {
  darkMode: boolean;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<
    | 'company'
    | 'users'
    | 'role'
    | 'permission'
    | 'warehouse'
    | 'branch'
    | 'currency'
    | 'barcode'
    | 'payment'
    | 'courier'
    | 'email'
    | 'sms'
    | 'whatsapp'
    | 'api'
    | 'ai'
    | 'backup'
    | 'audit'
    | 'security'
  >('company');

  const [searchFilter, setSearchFilter] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);

  // Settings Nav Tabs (18 Enterprise Settings)
  const settingsTabs = [
    { id: 'company', label: 'Company Profile', icon: Building, group: 'General' },
    { id: 'users', label: 'User Accounts', icon: Users, group: 'Access Control' },
    { id: 'role', label: 'Role Management', icon: Shield, group: 'Access Control' },
    { id: 'permission', label: 'Granular Permissions', icon: Key, group: 'Access Control' },
    { id: 'warehouse', label: 'Warehouses', icon: Warehouse, group: 'Locations' },
    { id: 'branch', label: 'Showroom Branches', icon: GitBranch, group: 'Locations' },
    { id: 'currency', label: 'Currencies', icon: DollarSign, group: 'Finance' },
    { id: 'barcode', label: 'Barcode & Labels', icon: Barcode, group: 'Operations' },
    { id: 'payment', label: 'Payment Gateways', icon: CreditCard, group: 'Integrations' },
    { id: 'courier', label: 'Courier API', icon: Truck, group: 'Integrations' },
    { id: 'email', label: 'Email SMTP', icon: Mail, group: 'Notifications' },
    { id: 'sms', label: 'SMS Gateway', icon: MessageSquare, group: 'Notifications' },
    { id: 'whatsapp', label: 'WhatsApp Business API', icon: PhoneCall, group: 'Notifications' },
    { id: 'api', label: 'API Keys & Webhooks', icon: Code, group: 'Developer' },
    { id: 'ai', label: 'AI Models & Providers', icon: Bot, group: 'Developer' },
    { id: 'backup', label: 'Cloud Backups', icon: Database, group: 'System' },
    { id: 'audit', label: 'Audit Logs', icon: FileCheck, group: 'System' },
    { id: 'security', label: 'Security & 2FA', icon: ShieldAlert, group: 'System' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      {/* HEADER BANNER */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Enterprise SAP / SAP-Grade ERP Settings Engine
            </span>
            <span className="text-xs text-zinc-500">• Cluster Node #US-EAST-01</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            System Control & Settings Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Global organization configuration, RBAC permissions matrix, branch nodes, AI models, API keys, and immutable audit telemetry.
          </p>
        </div>

        <button
          onClick={() => alert('All enterprise settings saved to persistent cloud config.')}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* ENTERPRISE 18-TAB NAVIGATION STRIP */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-800 text-xs font-medium">
        {settingsTabs.map(tab => {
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
            </button>
          );
        })}
      </div>

      {/* SETTINGS DISPLAY PANELS */}

      {/* 1. COMPANY PROFILE */}
      {activeTab === 'company' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="border-b border-zinc-800 pb-4">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Company & Brand Legal Entity</h2>
            <p className="text-xs text-zinc-400">Master business profile, legal VAT BIN registration, and thermal receipt logo defaults.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="text-zinc-400 block">Legal Company Name</label>
              <input type="text" defaultValue="Benaroshi Polli Heritage Ltd" className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 font-bold" />
            </div>

            <div className="space-y-1">
              <label className="text-zinc-400 block">NBR VAT BIN Number</label>
              <input type="text" defaultValue="0001928374-001 (Mirpur Circle 11)" className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-indigo-300 font-bold" />
            </div>

            <div className="space-y-1">
              <label className="text-zinc-400 block">Corporate Head Office Address</label>
              <input type="text" defaultValue="Plot 14, Block A, Mirpur Section 10, Dhaka 1216" className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100" />
            </div>

            <div className="space-y-1">
              <label className="text-zinc-400 block">Official Support Hotline</label>
              <input type="text" defaultValue="+880 9612 000111" className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-emerald-400 font-bold" />
            </div>
          </div>
        </div>
      )}

      {/* 2. USERS */}
      {activeTab === 'users' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">System Users & Staff Personnel</h2>
              <p className="text-xs text-zinc-400">Active user accounts across POS terminals, accounting, and warehouse modules.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              + Add User Account
            </button>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {[
              { name: 'Dr. Sabrina Chowdhury', email: 'sabrina@benaroshipolli.com', role: 'Super Admin', branch: 'All Branches', status: 'Active' },
              { name: 'Sumi Akhtar', email: 'sumi@benaroshipolli.com', role: 'POS Senior Cashier', branch: 'Mirpur Terminal #01', status: 'Active' },
              { name: 'Master Artisan Rahim', email: 'rahim@benaroshipolli.com', role: 'Weaving Guild Lead', branch: 'Tangail Pit Loom Unit', status: 'Active' },
            ].map((u, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-zinc-100">{u.name}</h3>
                  <span className="text-[10px] text-zinc-500">{u.email} • {u.branch}</span>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 font-bold border border-indigo-500/20">{u.role}</span>
                  <span className="text-[10px] text-emerald-400 block mt-1">{u.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ROLE MANAGEMENT */}
      {activeTab === 'role' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Role-Based Access Control (RBAC)</h2>
            <p className="text-xs text-zinc-400">Define administrative roles and security scopes.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            {[
              { role: 'Super Admin', scope: 'Full Access to All 8 Modules', users: '2 Active Users' },
              { role: 'POS Cashier Lead', scope: 'POS Terminal, Sales & Daily Cash Till', users: '6 Active Users' },
              { role: 'Chief Accountant', scope: 'General Ledger, P&L, Taxes & Bank Accounts', users: '3 Active Users' },
            ].map((r, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h3 className="font-bold text-indigo-300">{r.role}</h3>
                <p className="text-[10px] text-zinc-400">{r.scope}</p>
                <span className="text-[10px] text-emerald-400 font-bold block">{r.users}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PERMISSIONS */}
      {activeTab === 'permission' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Granular Permission Matrix</h2>
            <p className="text-xs text-zinc-400">Set exact read/write/delete capabilities per module.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 font-mono text-xs">
            <div className="flex justify-between border-b border-zinc-800 pb-2 text-zinc-400">
              <span>Permission Node</span>
              <span>Admin</span>
              <span>Accountant</span>
              <span>Cashier</span>
            </div>
            <div className="flex justify-between text-zinc-200">
              <span>Edit Product Retail & Wholesale Prices</span>
              <span className="text-emerald-400">ALLOW</span>
              <span className="text-emerald-400">ALLOW</span>
              <span className="text-rose-400">DENY</span>
            </div>
            <div className="flex justify-between text-zinc-200">
              <span>Post Manual Journal Entries</span>
              <span className="text-emerald-400">ALLOW</span>
              <span className="text-emerald-400">ALLOW</span>
              <span className="text-rose-400">DENY</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. WAREHOUSE */}
      {activeTab === 'warehouse' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Central Warehouses & Raw Material Repositories</h2>
            <p className="text-xs text-zinc-400">Manage loom stock inventory and raw silk repositories.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            {[
              { name: 'Mirpur Central Pit Loom Depot', capacity: '12,000 Sarees', manager: 'Master Loom Rahim' },
              { name: 'Gulshan Buffer Logistics Hub', capacity: '4,500 Sarees', manager: 'Anisur Rahman' },
              { name: 'Tangail Artisan Yarn Warehouse', capacity: '8,000 Spools', manager: 'Weaver Co-op Director' },
            ].map((w, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <h3 className="font-bold text-zinc-100">{w.name}</h3>
                <p className="text-[10px] text-zinc-500">Cap: {w.capacity}</p>
                <span className="text-[10px] text-indigo-400 font-bold block">{w.manager}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. BRANCH */}
      {activeTab === 'branch' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Showroom Branches & Retail Terminals</h2>
            <p className="text-xs text-zinc-400">Active retail locations and POS terminal mapping.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            {[
              { name: 'Mirpur Flagship Showroom', terminals: '4 POS Terminals', status: 'Online' },
              { name: 'Dhanmondi Boutique Outlet', terminals: '2 POS Terminals', status: 'Online' },
              { name: 'Chittagong GEC Outlet', terminals: '2 POS Terminals', status: 'Online' },
            ].map((b, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-[10px] font-bold text-emerald-400">{b.status}</span>
                <h3 className="font-bold text-zinc-100">{b.name}</h3>
                <p className="text-[10px] text-zinc-400">{b.terminals}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. CURRENCY */}
      {activeTab === 'currency' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Multi-Currency & Exchange Rates</h2>
            <p className="text-xs text-zinc-400">Base reporting currency (BDT ৳) and international trade conversions.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Base Currency</span>
              <strong className="text-lg text-emerald-400 block">BDT (৳)</strong>
              <span className="text-[10px] text-zinc-500">Default 1.0000</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">US Dollar</span>
              <strong className="text-lg text-indigo-300 block">USD ($)</strong>
              <span className="text-[10px] text-zinc-500">1 USD = ৳ 118.50</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Euro</span>
              <strong className="text-lg text-purple-300 block">EUR (€)</strong>
              <span className="text-[10px] text-zinc-500">1 EUR = ৳ 128.90</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">British Pound</span>
              <strong className="text-lg text-amber-400 block">GBP (£)</strong>
              <span className="text-[10px] text-zinc-500">1 GBP = ৳ 152.10</span>
            </div>
          </div>
        </div>
      )}

      {/* 8. BARCODE */}
      {activeTab === 'barcode' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Barcode & Thermal Label Tag Generator</h2>
            <p className="text-xs text-zinc-400">EAN-13, QR Code, and Weaver Certificate Tag print templates.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-3">
            <span className="text-indigo-400 font-bold block">Current Active Label Format: 50mm x 30mm Thermal Tag</span>
            <div className="p-3 bg-white text-black rounded text-center space-y-1">
              <div className="font-bold text-sm">BENAROSHI POLLI HERITAGE</div>
              <div className="text-[10px]">SKU-KNT-001 • Royal Maroon Katan Saree</div>
              <div className="font-bold text-lg">৳ 125,000</div>
              <div className="text-[9px] font-mono">*8901234567890*</div>
            </div>
          </div>
        </div>
      )}

      {/* 9. PAYMENT */}
      {activeTab === 'payment' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Payment Gateway Credentials</h2>
            <p className="text-xs text-zinc-400">bKash Direct Merchant API, SSLCommerz, and Stripe Webhooks.</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-pink-500/30 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-pink-400">bKash Direct Merchant Tokenized API</h3>
                <span className="text-[10px] text-zinc-500">App Key: #BKASH-PROD-90182</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-bold">Connected</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-indigo-500/30 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-indigo-400">SSLCommerz Gateway</h3>
                <span className="text-[10px] text-zinc-500">Store ID: benaroshipollilive</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-bold">Connected</span>
            </div>
          </div>
        </div>
      )}

      {/* 10. COURIER */}
      {activeTab === 'courier' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Courier Logistics API Keys</h2>
            <p className="text-xs text-zinc-400">Steadfast, Pathao Parcel, and DHL Express automated order booking.</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-zinc-100">Steadfast Courier API Secret</h3>
                <span className="text-[10px] text-zinc-500">Key: stdf_live_901823746</span>
              </div>
              <span className="text-emerald-400 font-bold">Active</span>
            </div>
          </div>
        </div>
      )}

      {/* 11. EMAIL */}
      {activeTab === 'email' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Transactional Email SMTP Server</h2>
            <p className="text-xs text-zinc-400">SMTP setup for client invoices and order updates.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-2">
            <div>SMTP Host: smtp.sendgrid.net (Port 587 TLS)</div>
            <div>Sender: invoices@benaroshipolli.com</div>
            <span className="text-emerald-400 font-bold block pt-1">Status: Verified & Online</span>
          </div>
        </div>
      )}

      {/* 12. SMS */}
      {activeTab === 'sms' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">SMS Gateway Configuration</h2>
            <p className="text-xs text-zinc-400">SSL Wireless & Teletalk API for order confirmation SMS.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-1">
            <div className="text-indigo-400 font-bold">SSL Wireless Masking SMS Operator</div>
            <div className="text-zinc-400">Mask: BENAROSHI • Balance: 48,200 SMS Credits</div>
          </div>
        </div>
      )}

      {/* 13. WHATSAPP */}
      {activeTab === 'whatsapp' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">WhatsApp Business Cloud API Connector</h2>
            <p className="text-xs text-zinc-400">Automated WhatsApp order receipt & tracking link delivery.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-emerald-500/30 font-mono text-xs space-y-1">
            <div className="text-emerald-400 font-bold">Meta WhatsApp Business WABA ID: #WABA-901823</div>
            <div className="text-zinc-400">Phone Number: +880 9612 000111 (Verified Badge)</div>
          </div>
        </div>
      )}

      {/* 14. API KEYS */}
      {activeTab === 'api' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">REST API Keys & Webhooks</h2>
            <p className="text-xs text-zinc-400">External ERP synchronization tokens and real-time webhook endpoints.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Secret Token:</span>
              <button
                onClick={() => {
                  setCopiedKey(true);
                  setTimeout(() => setCopiedKey(false), 2000);
                }}
                className="px-3 py-1 rounded bg-zinc-800 text-indigo-300 font-bold border border-zinc-700"
              >
                {copiedKey ? 'Copied!' : 'Copy Key'}
              </button>
            </div>
            <input type="text" readOnly defaultValue="sk_live_ben_90128374659182374" className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-cyan-300 font-bold" />
          </div>
        </div>
      )}

      {/* 15. AI PROVIDERS */}
      {activeTab === 'ai' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-cyan-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">AI Model Providers & API Keys</h2>
            <p className="text-xs text-zinc-400">Configure Google Gemini 1.5 Pro, Sora video generation, and FLUX visual model endpoints.</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-cyan-500/30 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-cyan-300">Google Gemini 1.5 Pro API Key</h3>
                <span className="text-[10px] text-zinc-500">process.env.GEMINI_API_KEY</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-bold">Active & Configured</span>
            </div>
          </div>
        </div>
      )}

      {/* 16. BACKUP */}
      {activeTab === 'backup' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Automated Cloud Database Backups</h2>
              <p className="text-xs text-zinc-400">Daily encrypted backups with point-in-time recovery (PITR).</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              Trigger Instant Snapshot
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-2">
            <div className="text-emerald-400 font-bold">Last Successful Backup: Today 04:00 AM (Size: 1.2 GB)</div>
            <div className="text-zinc-500">Retention Policy: 90 Days Daily Snapshots</div>
          </div>
        </div>
      )}

      {/* 17. AUDIT LOG */}
      {activeTab === 'audit' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Immutable System Audit Trail</h2>
            <p className="text-xs text-zinc-400">Complete log of user actions, price modifications, and accounting postings.</p>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {[
              { time: '2026-07-26 15:42', user: 'sabrina@benaroshipolli.com', action: 'Modified Retail Price for SKU-KNT-001', ip: '103.20.12.4' },
              { time: '2026-07-26 14:12', user: 'sumi@benaroshipolli.com', action: 'Completed POS Order #INV-8819', ip: '103.20.12.8' },
            ].map((log, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                <div>
                  <span className="font-bold text-zinc-200">{log.action}</span>
                  <span className="text-[10px] text-zinc-500 block">{log.user} • IP: {log.ip}</span>
                </div>
                <span className="text-[10px] text-indigo-400">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 18. SECURITY */}
      {activeTab === 'security' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Security Policies & Two-Factor Authentication (2FA)</h2>
            <p className="text-xs text-zinc-400">IP whitelisting, session timeout locks, and hardware security keys.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-2">
            <div className="flex justify-between">
              <span>Two-Factor Authentication (2FA):</span>
              <span className="text-emerald-400 font-bold">ENFORCED FOR ALL ADMINS</span>
            </div>
            <div className="flex justify-between">
              <span>IP Address Lock:</span>
              <span className="text-indigo-300 font-bold">103.20.12.0/24 (Showroom Subnet)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
