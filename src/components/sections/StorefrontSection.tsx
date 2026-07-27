import React, { useState } from 'react';
import { 
  Store, 
  Layout, 
  Tag, 
  Layers, 
  Package, 
  ShoppingBag, 
  Ticket, 
  Percent, 
  CreditCard, 
  Truck, 
  Facebook, 
  Instagram, 
  RefreshCw, 
  Plus, 
  Search, 
  Eye, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  Sparkles, 
  ToggleLeft, 
  ToggleRight, 
  Globe, 
  Sliders, 
  Image as ImageIcon,
  Check,
  ChevronRight,
  ArrowUpRight,
  X,
  Heart,
  User,
  Star,
  Phone,
  ArrowRight,
  Lock,
  Shield,
  ShieldCheck
} from 'lucide-react';

interface StorefrontSectionProps {
  darkMode: boolean;
}

export const StorefrontSection: React.FC<StorefrontSectionProps> = ({ darkMode }) => {
  const [activeSubTab, setActiveSubTab] = useState<
    | 'builder'
    | 'categories'
    | 'collections'
    | 'products'
    | 'orders'
    | 'coupons'
    | 'offers'
    | 'payments'
    | 'courier'
    | 'fb'
    | 'insta'
    | 'sync'
  >('builder');

  const [searchQuery, setSearchQuery] = useState('');
  const [isLivePreviewModalOpen, setIsLivePreviewModalOpen] = useState(false);
  const [storeCartCount, setStoreCartCount] = useState(2);
  const [selectedPreviewCategory, setSelectedPreviewCategory] = useState('All');

  type SalesLifecycleStage = 'Draft' | 'Confirmed' | 'Paid' | 'Delivered' | 'Returned';
  const SALES_STAGES: SalesLifecycleStage[] = ['Draft', 'Confirmed', 'Paid', 'Delivered', 'Returned'];

  const [selectedSalesFilter, setSelectedSalesFilter] = useState<string>('All');
  const [selectedSalesOrderModal, setSelectedSalesOrderModal] = useState<any | null>(null);

  // Sample Online Sales Orders with 5-stage lifecycle
  const [onlineOrders, setOnlineOrders] = useState<Array<{
    id: string;
    customer: string;
    date: string;
    items: string;
    total: number;
    paymentMethod: string;
    stage: SalesLifecycleStage;
    courier: string;
    trackingNo: string;
    createdAt: string;
    updatedAt: string;
  }>>([
    {
      id: '#ORD-2026-8801',
      customer: 'Anika Rahman',
      date: '2026-07-26 14:15',
      items: 'Royal Maroon Katan Saree x 1',
      total: 125000,
      paymentMethod: 'bKash Mobile Money',
      stage: 'Paid',
      courier: 'Steadfast Courier',
      trackingNo: 'STDF-881029',
      createdAt: '2026-07-26 02:15 PM',
      updatedAt: '2026-07-26 02:30 PM'
    },
    {
      id: '#ORD-2026-8802',
      customer: 'Dr. Sabrina Chowdhury',
      date: '2026-07-26 12:30',
      items: 'Gold Zardozi Tissue Saree x 1',
      total: 185000,
      paymentMethod: 'Visa Credit Card',
      stage: 'Delivered',
      courier: 'DHL Express',
      trackingNo: 'DHL-992011',
      createdAt: '2026-07-25 10:00 AM',
      updatedAt: '2026-07-26 01:15 PM'
    },
    {
      id: '#ORD-2026-8803',
      customer: 'Nusrat Jahan',
      date: '2026-07-25 18:00',
      items: 'Jamdani Handloom Saree x 2',
      total: 136000,
      paymentMethod: 'Cash On Delivery',
      stage: 'Confirmed',
      courier: 'Pathao Parcel',
      trackingNo: 'PTH-773012',
      createdAt: '2026-07-25 06:00 PM',
      updatedAt: '2026-07-25 06:10 PM'
    },
    {
      id: '#ORD-2026-8804',
      customer: 'Farhana Ahmed',
      date: '2026-07-26 16:00',
      items: 'Crimson Red Raw Silk Brocade x 1',
      total: 145000,
      paymentMethod: 'Pending Payment',
      stage: 'Draft',
      courier: 'Unassigned',
      trackingNo: 'PENDING',
      createdAt: '2026-07-26 04:00 PM',
      updatedAt: '2026-07-26 04:00 PM'
    },
    {
      id: '#ORD-2026-8805',
      customer: 'Tasnim Mehzabin',
      date: '2026-07-20 11:20',
      items: 'Heavy 24K Zari Embroidered Silk Dupatta x 1',
      total: 28000,
      paymentMethod: 'bKash Refunded',
      stage: 'Returned',
      courier: 'Steadfast Courier',
      trackingNo: 'STDF-772910',
      createdAt: '2026-07-20 11:20 AM',
      updatedAt: '2026-07-23 03:45 PM'
    }
  ]);

  const handleAdvanceSalesStage = (orderId: string) => {
    setOnlineOrders(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const currIdx = SALES_STAGES.indexOf(ord.stage);
        if (currIdx < SALES_STAGES.length - 2) { // Advance up to Delivered
          const nextStage = SALES_STAGES[currIdx + 1];
          return { ...ord, stage: nextStage, updatedAt: new Date().toLocaleString() };
        }
      }
      return ord;
    }));
  };

  const handleMarkSalesReturned = (orderId: string) => {
    setOnlineOrders(prev => prev.map(ord => {
      if (ord.id === orderId) {
        return { ...ord, stage: 'Returned', updatedAt: new Date().toLocaleString() };
      }
      return ord;
    }));
  };

  // Sample Coupons
  const [coupons] = useState([
    { code: 'BRIDAL10', type: 'Percentage (10%)', usage: '48 / 100', status: 'Active', exp: '2026-08-31', minOrder: 100000 },
    { code: 'EID2026', type: 'Flat ৳ 5,000 Off', usage: '120 / 200', status: 'Active', exp: '2026-09-15', minOrder: 50000 },
  ]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Shopify Admin Header */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Shopify-Style Storefront Control Engine
            </span>
            <span className="text-xs text-zinc-500">• Live Web: benaroshipolli.com</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Storefront & E-Commerce Management
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Visual page builder, collections, multi-channel Facebook/Instagram shop sync, courier fulfillment, and live inventory allocation.
          </p>
        </div>

        {/* Global Action Button */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setIsLivePreviewModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all border border-indigo-400/30"
          >
            <Eye className="w-4 h-4 text-white" />
            <span>Visit Live Online Store</span>
          </button>
          <a 
            href={window.location.href} 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 font-mono text-[11px] transition-all"
            title="Open Current App Page in New Tab"
          >
            <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
            <span>Open in New Window</span>
          </a>
          <button 
            onClick={() => setActiveSubTab('orders')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-medium text-xs transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Fulfill Web Orders ({onlineOrders.length})</span>
          </button>
        </div>
      </div>

      {/* Shopify Navigation Tabs (12 Sub-Pages) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-zinc-800 text-xs font-medium scrollbar-none">
        {[
          { id: 'builder', label: 'Homepage Builder', icon: Layout },
          { id: 'categories', label: 'Categories', icon: Tag },
          { id: 'collections', label: 'Curated Collections', icon: Layers },
          { id: 'products', label: 'Store Products', icon: Package },
          { id: 'orders', label: 'Online Orders', icon: ShoppingBag },
          { id: 'coupons', label: 'Discount Coupons', icon: Ticket },
          { id: 'offers', label: 'Flash Offers & Bundles', icon: Percent },
          { id: 'payments', label: 'Payment Gateways', icon: CreditCard },
          { id: 'courier', label: 'Courier Integration', icon: Truck },
          { id: 'fb', label: 'Facebook Shop', icon: Facebook },
          { id: 'insta', label: 'Instagram Shop', icon: Instagram },
          { id: 'sync', label: 'POS-Web Inventory Sync', icon: RefreshCw },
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

      {/* 1. HOMEPAGE BUILDER */}
      {activeSubTab === 'builder' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Visual Homepage Layout Builder</h2>
              <p className="text-xs text-zinc-400">Drag, reorder, and configure storefront sections for the web portal.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20">
              Publish Live Changes
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 5 Cols: Section Blocks Control */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono text-zinc-400 font-bold uppercase">Active Page Sections</span>

              {[
                { name: '1. Royal Hero Slider Banner', desc: '4 High-Res Bridal Campaign Banners', status: 'Active' },
                { name: '2. Heritage Craft Categories Grid', desc: 'Katan, Jamdani, Zardozi, Raw Silk', status: 'Active' },
                { name: '3. Eid Royal Collection Showcase', desc: 'Curated 8 Luxury Bridal Sarees', status: 'Active' },
                { name: '4. Master Artisan Weaving Story', desc: 'Video & Story from Mirpur Pit Looms', status: 'Active' },
                { name: '5. Client Reviews & Social Proof', desc: 'Instagram Tagged Bridal Photos', status: 'Active' },
              ].map((block, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-zinc-100">{block.name}</h4>
                    <span className="text-[10px] text-zinc-500">{block.desc}</span>
                  </div>
                  <button className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-indigo-400">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              <button className="w-full py-2.5 rounded-xl border border-dashed border-zinc-700 text-xs font-bold text-indigo-400 hover:bg-indigo-500/10 flex items-center justify-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Add Custom Content Section Block</span>
              </button>
            </div>

            {/* Right 7 Cols: Live Web Canvas Frame */}
            <div className="lg:col-span-7 p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
                <span className="font-mono">PREVIEW: Desktop Window (1440px)</span>
                <span className="text-emerald-400 font-bold">100% Synced</span>
              </div>

              {/* Mock Banner */}
              <div className="relative rounded-xl overflow-hidden aspect-video bg-gradient-to-r from-purple-900 to-indigo-950 border border-zinc-800 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase">BENAROSHI POLLI HERITAGE '26</span>
                <h3 className="text-xl font-serif font-bold mt-1">Royal Maroon Bridal Katan Collection</h3>
                <p className="text-xs text-zinc-300 mt-1 max-w-sm">Handwoven with 24K gold zari wire spools by master artisans in Mirpur.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CATEGORIES */}
      {activeSubTab === 'categories' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Storefront Category Navigation</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Add Store Category
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Katan Silk Sarees', items: 142, slug: '/category/katan-silk' },
              { name: 'Jamdani Handloom Muslin', items: 215, slug: '/category/jamdani-handloom' },
              { name: 'Zardozi Tissue Silk', items: 88, slug: '/category/zardozi-tissue' },
              { name: 'Raw Silk & Lehengas', items: 64, slug: '/category/raw-silk' },
            ].map((cat, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold text-zinc-100">{cat.name}</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">{cat.slug}</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {cat.items} Products
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. COLLECTIONS */}
      {activeSubTab === 'collections' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Curated Seasonal Collections</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Create New Campaign Collection
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: 'Royal Bridal Edition 2026', count: '18 Sarees', status: 'Featured on Home' },
              { name: 'Heritage Muslin Revival', count: '12 Sarees', status: 'Active' },
              { name: 'Diwali & Festival Brocades', count: '24 Items', status: 'Scheduled' },
            ].map((col, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold">{col.status}</span>
                <h3 className="text-sm font-bold text-zinc-100">{col.name}</h3>
                <p className="text-xs text-zinc-400">{col.count}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PRODUCTS */}
      {activeSubTab === 'products' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Online Store Product Catalog</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Sync All SKUs to Web
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-3">Product Name</th>
                  <th className="p-3">Online Price</th>
                  <th className="p-3">Allocated Web Stock</th>
                  <th className="p-3">Web Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                <tr>
                  <td className="p-3 font-semibold text-zinc-100">Royal Maroon Pure Katan Silk Saree</td>
                  <td className="p-3 font-mono font-bold text-zinc-100">৳ 125,000</td>
                  <td className="p-3 font-mono text-indigo-400">4 Units</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">Published</span></td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-zinc-100">Gold Zardozi Tissue Silk Bridal Saree</td>
                  <td className="p-3 font-mono font-bold text-zinc-100">৳ 185,000</td>
                  <td className="p-3 font-mono text-indigo-400">2 Units</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">Published</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. ONLINE SALES ORDERS & LIFECYCLE */}
      {activeSubTab === 'orders' && (
        <div className="space-y-4">
          {/* SALES LIFECYCLE PIPELINE SUMMARY */}
          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3 font-mono">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" /> Sales Order Lifecycle Stage Pipeline
              </span>
              <span className="text-[11px] text-zinc-400">Strict 5-Stage Governance</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
              {SALES_STAGES.map((stg, idx) => {
                const count = onlineOrders.filter(o => o.stage === stg).length;
                const stageColors: Record<SalesLifecycleStage, string> = {
                  Draft: 'bg-zinc-800 text-zinc-300 border-zinc-700',
                  Confirmed: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                  Paid: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                  Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  Returned: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                };

                return (
                  <button
                    key={stg}
                    onClick={() => setSelectedSalesFilter(stg === selectedSalesFilter ? 'All' : stg)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${stageColors[stg]} ${
                      selectedSalesFilter === stg ? 'ring-2 ring-emerald-500 shadow-md' : 'opacity-80 hover:opacity-100'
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

          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-zinc-100">Web & POS Sales Orders</h2>
                <p className="text-xs text-zinc-400">Track client sales lifecycle: Draft → Confirmed → Paid → Delivered → Returned.</p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-mono">
                {['All', ...SALES_STAGES].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedSalesFilter(st)}
                    className={`px-3 py-1.5 rounded-lg border transition-all ${
                      selectedSalesFilter === st
                        ? 'bg-emerald-600 text-white font-bold border-emerald-500 shadow-md'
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
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Client Name</th>
                    <th className="p-3">Ordered Items</th>
                    <th className="p-3">Total Amount</th>
                    <th className="p-3">Sales Stage</th>
                    <th className="p-3">Courier Logistics</th>
                    <th className="p-3 text-right">Workflow Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 font-mono">
                  {onlineOrders
                    .filter(o => selectedSalesFilter === 'All' || o.stage === selectedSalesFilter)
                    .map(o => {
                      const stageBadges: Record<SalesLifecycleStage, string> = {
                        Draft: 'bg-zinc-800 text-zinc-300 border-zinc-700',
                        Confirmed: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                        Paid: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                        Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                        Returned: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                      };

                      return (
                        <tr key={o.id} className="hover:bg-zinc-800/30 transition-all">
                          <td className="p-3 font-mono font-bold text-indigo-400">
                            <button
                              onClick={() => setSelectedSalesOrderModal(o)}
                              className="hover:underline flex items-center gap-1"
                            >
                              <span>{o.id}</span>
                              <ChevronRight className="w-3 h-3 text-zinc-500" />
                            </button>
                          </td>
                          <td className="p-3 font-semibold text-zinc-100">{o.customer}</td>
                          <td className="p-3 text-zinc-300 font-sans">{o.items}</td>
                          <td className="p-3 font-bold text-zinc-100">৳ {o.total.toLocaleString()}</td>
                          <td className="p-3">
                            <span className={`px-2.5 py-1 rounded text-[10px] font-bold border uppercase tracking-wider ${stageBadges[o.stage]}`}>
                              ● {o.stage}
                            </span>
                          </td>
                          <td className="p-3 text-xs text-amber-400">{o.courier}</td>
                          <td className="p-3 text-right space-x-2">
                            {o.stage !== 'Delivered' && o.stage !== 'Returned' && (
                              <button
                                onClick={() => handleAdvanceSalesStage(o.id)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-sm transition-all"
                              >
                                Advance →
                              </button>
                            )}
                            {o.stage === 'Delivered' && (
                              <button
                                onClick={() => handleMarkSalesReturned(o.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 text-[11px] font-bold transition-all"
                              >
                                Return Order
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

      {/* SALES ORDER LIFECYCLE INSPECTION MODAL */}
      {selectedSalesOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl animate-fadeIn font-mono">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif font-bold text-lg text-zinc-100">{selectedSalesOrderModal.id}</h3>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {selectedSalesOrderModal.customer}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Created: {selectedSalesOrderModal.createdAt} • Updated: {selectedSalesOrderModal.updatedAt}
                </p>
              </div>
              <button
                onClick={() => setSelectedSalesOrderModal(null)}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                ✕
              </button>
            </div>

            {/* Visual 5-Stage Stepper Tracker */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                Sales Lifecycle Stage Progression
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {SALES_STAGES.map((stg, i) => {
                  const currentIdx = SALES_STAGES.indexOf(selectedSalesOrderModal.stage);
                  const isPast = i < currentIdx;
                  const isCurrent = i === currentIdx;
                  const isReturned = selectedSalesOrderModal.stage === 'Returned' && stg === 'Returned';

                  return (
                    <div
                      key={stg}
                      className={`p-2.5 rounded-xl border text-center text-[10px] space-y-1 transition-all ${
                        isReturned
                          ? 'bg-rose-950 border-rose-500 text-rose-200'
                          : isCurrent
                          ? 'bg-emerald-600 border-emerald-400 text-white font-bold ring-2 ring-emerald-500/40'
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
                <span className="text-zinc-500 block">Ordered Items:</span>
                <span className="text-zinc-200 font-bold">{selectedSalesOrderModal.items}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Total Invoice Value:</span>
                <span className="text-emerald-400 font-bold">৳ {selectedSalesOrderModal.total.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Payment Method:</span>
                <span className="text-indigo-300 font-bold">{selectedSalesOrderModal.paymentMethod}</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Courier Tracking:</span>
                <span className="text-amber-400 font-bold">{selectedSalesOrderModal.courier} ({selectedSalesOrderModal.trackingNo})</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2 border-t border-zinc-800">
              <button
                onClick={() => setSelectedSalesOrderModal(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. COUPONS */}
      {activeSubTab === 'coupons' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Discount Promo Codes</h2>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Create Coupon Code
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coupons.map((c, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 font-mono font-bold text-xs border border-indigo-500/20">
                    {c.code}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold">{c.status}</span>
                </div>
                <p className="text-xs text-zinc-200 font-bold">{c.type}</p>
                <p className="text-[11px] text-zinc-500">Min Order: ৳{c.minOrder.toLocaleString()} • Redemptions: {c.usage}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. OFFERS */}
      {activeSubTab === 'offers' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Flash Sales & Bundle Offers</h2>
            <p className="text-xs text-zinc-400">Configure timed count-down sales and saree-plus-dupatta bundle deals.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
            <span className="text-xs font-bold text-indigo-400 font-mono uppercase">Eid Bridal Bundle Deal</span>
            <h3 className="text-sm font-bold text-zinc-100">Buy Katan Silk Saree + Get 24K Zari Dupatta at 50% Off</h3>
            <p className="text-xs text-zinc-400">Active until August 15, 2026 • Applied automatically at online checkout.</p>
          </div>
        </div>
      )}

      {/* 8. PAYMENTS */}
      {activeSubTab === 'payments' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Payment Gateway Integrations</h2>
            <p className="text-xs text-zinc-400">Configure bKash Merchant API, SSLCommerz, Stripe, and Cash on Delivery (COD).</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-pink-400 font-mono">bKash Merchant Direct API</span>
              <p className="text-[11px] text-zinc-400">Instant bKash payment tokenization</p>
              <span className="inline-block text-[10px] font-bold text-emerald-400">Status: Active</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-indigo-400 font-mono">SSLCommerz Gateway</span>
              <p className="text-[11px] text-zinc-400">Visa / Mastercard / Amex Local Banks</p>
              <span className="inline-block text-[10px] font-bold text-emerald-400">Status: Active</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-amber-400 font-mono">Stripe International</span>
              <p className="text-[11px] text-zinc-400">Overseas USD & EUR Card Payments</p>
              <span className="inline-block text-[10px] font-bold text-emerald-400">Status: Active</span>
            </div>
          </div>
        </div>
      )}

      {/* 9. COURIER */}
      {activeSubTab === 'courier' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Logistics & Courier API Connectors</h2>
            <p className="text-xs text-zinc-400">Automated shipping label generation and parcel tracking.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-100">Steadfast Courier API</h3>
              <p className="text-xs text-zinc-400">Dhaka & Nationwide Express Delivery</p>
              <span className="text-[10px] font-bold text-emerald-400">API Connected</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-100">Pathao Courier Parcel</h3>
              <p className="text-xs text-zinc-400">Same-Day Dhaka Emergency Delivery</p>
              <span className="text-[10px] font-bold text-emerald-400">API Connected</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-100">DHL Express Worldwide</h3>
              <p className="text-xs text-zinc-400">International Air Freight for Overseas Clients</p>
              <span className="text-[10px] font-bold text-emerald-400">API Connected</span>
            </div>
          </div>
        </div>
      )}

      {/* 10. FACEBOOK SHOP */}
      {activeSubTab === 'fb' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Facebook Meta Commerce Catalog</h2>
              <p className="text-xs text-zinc-400">Real-time catalog XML feed auto-synced to Facebook Page Shop.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
              Force Sync Meta Catalog
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
            <span className="font-mono text-emerald-400">Meta Pixel & Catalog ID: #META-CAT-9021</span>
            <p className="text-zinc-300">509 SKUs live on Benaroshi Polli Official Facebook Shop.</p>
          </div>
        </div>
      )}

      {/* 11. INSTAGRAM SHOP */}
      {activeSubTab === 'insta' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Instagram Shoppable Posts</h2>
              <p className="text-xs text-zinc-400">Tag product prices directly on bridal Instagram reels and posts.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-bold">
              Manage Tagged Posts
            </button>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300">
            Instagram Handle: <strong>@benaroshipolli_official</strong> (42 Shoppable Posts Active)
          </div>
        </div>
      )}

      {/* 12. INVENTORY SYNC */}
      {activeSubTab === 'sync' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Omnichannel POS & Web Inventory Allocation</h2>
            <p className="text-xs text-zinc-400">Prevent double-selling by locking inventory instantly when bought in POS or online.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-indigo-400 font-mono">Mirpur POS Counter Lock</span>
              <p className="text-xs text-zinc-300">When POS sells a saree, web availability drops immediately within 100ms.</p>
              <div className="pt-2 text-xs text-emerald-400 font-bold">Real-time WebSocket Active</div>
            </div>

            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 font-mono">Web Cart Hold Lock</span>
              <p className="text-xs text-zinc-300">Holds saree for 15 minutes when online customer enters checkout payment screen.</p>
              <div className="pt-2 text-xs text-indigo-400 font-bold">Safety Buffer: Active</div>
            </div>
          </div>
        </div>
      )}

      {/* LIVE CUSTOMER STOREFRONT PREVIEW MODAL */}
      {isLivePreviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-6xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col font-sans">
            
            {/* Modal Top Browser Simulation Header */}
            <div className="sticky top-0 z-30 bg-zinc-900 border-b border-zinc-800 p-3 sm:p-4 flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="flex items-center space-x-1.5 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1 flex items-center space-x-2 text-xs font-mono text-zinc-300 min-w-0 max-w-md">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="truncate text-emerald-400 font-bold">https://benaroshipolli.com</span>
                  <span className="text-zinc-500 hidden sm:inline">(Live Online Storefront)</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center space-x-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open in New Window</span>
                </a>
                <button
                  onClick={() => setIsLivePreviewModalOpen(false)}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* LIVE STOREFRONT CANVAS CONTENT */}
            <div className="bg-zinc-950 text-zinc-100 divide-y divide-zinc-800/60">
              
              {/* Storefront Top Announcement Bar */}
              <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-purple-950 px-4 py-2 text-center text-[11px] sm:text-xs font-medium text-purple-200 border-b border-purple-800/30 flex items-center justify-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                <span>BENAROSHI POLLI ROYAL HERITAGE 2026 • Free Worldwide Delivery on Orders Over ৳50,000</span>
              </div>

              {/* Storefront Main Header */}
              <header className="px-4 sm:px-8 py-4 bg-zinc-950 sticky top-[57px] z-20 backdrop-blur-lg bg-zinc-950/90 border-b border-zinc-800">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Brand Logo */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center font-serif font-bold text-lg text-zinc-950 shadow-md">
                      BP
                    </div>
                    <div>
                      <h2 className="font-serif font-bold text-lg tracking-wider text-amber-200 uppercase">
                        BENAROSHI POLLI
                      </h2>
                      <p className="text-[10px] text-zinc-400 tracking-widest uppercase font-mono">
                        Heritage Weaving Guild • Est. 1994
                      </p>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <nav className="flex items-center space-x-6 text-xs font-medium text-zinc-300 overflow-x-auto max-w-full pb-1 sm:pb-0">
                    <button onClick={() => setSelectedPreviewCategory('All')} className={`hover:text-amber-300 transition-colors ${selectedPreviewCategory === 'All' ? 'text-amber-400 font-bold underline underline-offset-4' : ''}`}>All Collection</button>
                    <button onClick={() => setSelectedPreviewCategory('Katan')} className={`hover:text-amber-300 transition-colors ${selectedPreviewCategory === 'Katan' ? 'text-amber-400 font-bold underline underline-offset-4' : ''}`}>Bridal Katan</button>
                    <button onClick={() => setSelectedPreviewCategory('Jamdani')} className={`hover:text-amber-300 transition-colors ${selectedPreviewCategory === 'Jamdani' ? 'text-amber-400 font-bold underline underline-offset-4' : ''}`}>Jamdani Muslin</button>
                    <button onClick={() => setSelectedPreviewCategory('Zardozi')} className={`hover:text-amber-300 transition-colors ${selectedPreviewCategory === 'Zardozi' ? 'text-amber-400 font-bold underline underline-offset-4' : ''}`}>Zardozi Tissue</button>
                  </nav>

                  {/* Right Header Actions */}
                  <div className="flex items-center space-x-3">
                    <div className="relative hidden md:block">
                      <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search handloom sarees..."
                        className="bg-zinc-900 border border-zinc-800 rounded-full pl-9 pr-4 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 w-44"
                      />
                    </div>
                    <button 
                      onClick={() => setStoreCartCount(prev => prev + 1)}
                      className="relative px-3.5 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center space-x-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4 text-amber-400" />
                      <span>Bag</span>
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-zinc-950 font-bold text-[10px] flex items-center justify-center">
                        {storeCartCount}
                      </span>
                    </button>
                  </div>
                </div>
              </header>

              {/* Royal Hero Campaign Section */}
              <section className="relative p-6 sm:p-12 overflow-hidden bg-gradient-to-r from-purple-950 via-zinc-950 to-indigo-950 border-b border-zinc-800">
                <div className="max-w-2xl space-y-4 relative z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Mirpur Guild Flagship Release • 2026
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-amber-100 leading-tight">
                    Royal Maroon 24K Gold Handwoven Katan
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    Crafted over 180 continuous hours by master weavers in Mirpur Pit Looms using pure mulberry silk yarn and certified 24-karat gold zari wires.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button 
                      onClick={() => {
                        setStoreCartCount(prev => prev + 1);
                        alert("Royal Maroon Katan Saree added to your shopping bag!");
                      }}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag • ৳125,000</span>
                    </button>
                    <button className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-medium flex items-center space-x-2 transition-all">
                      <Phone className="w-4 h-4 text-indigo-400" />
                      <span>Book Virtual Video Consult</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Product Catalog Grid */}
              <section className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-amber-100">
                      Curated Masterpiece Catalog
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Authentic handwoven bridal sarees with verified weaver serial certificates.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">
                    Showing 4 Live Products
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      name: 'Royal Maroon Pure Katan Silk Saree',
                      code: 'SKU-KNT-001',
                      price: 125000,
                      tag: 'Bridal Bestseller',
                      bg: 'from-rose-950 to-purple-950',
                      weaver: 'Master Artisan Rahim'
                    },
                    {
                      name: 'Gold Zardozi Tissue Silk Saree',
                      code: 'SKU-TIS-004',
                      price: 185000,
                      tag: 'VIP Custom Order',
                      bg: 'from-amber-950 to-zinc-900',
                      weaver: 'Guild Artisan Kabir'
                    },
                    {
                      name: 'Emerald Green Heritage Jamdani',
                      code: 'SKU-JMD-008',
                      price: 95000,
                      tag: 'Handloom Muslin',
                      bg: 'from-emerald-950 to-zinc-900',
                      weaver: 'Tangail Loom Guild'
                    },
                    {
                      name: 'Crimson Raw Silk Bridal Lehenga',
                      code: 'SKU-LHG-012',
                      price: 210000,
                      tag: 'Royal Bridal Edition',
                      bg: 'from-red-950 to-zinc-900',
                      weaver: 'Dhanmondi Atelier'
                    }
                  ].map((p, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/40 space-y-3 transition-all group flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className={`aspect-square rounded-xl bg-gradient-to-br ${p.bg} border border-zinc-800/80 p-4 flex flex-col justify-between relative overflow-hidden`}>
                          <span className="self-start px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {p.tag}
                          </span>
                          <div>
                            <div className="text-[10px] font-mono text-zinc-400">{p.code}</div>
                            <div className="text-[11px] font-medium text-amber-200">{p.weaver}</div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-serif font-bold text-sm text-zinc-100 group-hover:text-amber-300 transition-colors">
                            {p.name}
                          </h4>
                          <div className="text-xs font-mono font-bold text-emerald-400 mt-1">
                            ৳{p.price.toLocaleString()} BDT
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setStoreCartCount(prev => prev + 1);
                          alert(`Added ${p.name} to bag!`);
                        }}
                        className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 font-bold text-xs transition-all flex items-center justify-center space-x-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Storefront Footer Badges */}
              <footer className="p-6 bg-zinc-950 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> <span>100% Genuine Handloom</span></span>
                  <span className="flex items-center space-x-1"><Truck className="w-4 h-4 text-indigo-400" /> <span>Steadfast & DHL Express</span></span>
                </div>
                <div className="text-zinc-500 font-mono text-[11px]">
                  © 2026 Benaroshipolli Enterprise. All Rights Reserved.
                </div>
              </footer>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
