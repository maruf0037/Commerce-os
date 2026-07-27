import React, { useState, useEffect } from 'react';
import {
  Search,
  Barcode,
  ShoppingBag,
  User,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Smartphone,
  RotateCcw,
  Sparkles,
  Wifi,
  WifiOff,
  Keyboard,
  Printer,
  Check,
  X,
  Tag,
  Percent,
  SlidersHorizontal,
  ChevronRight,
  Clock,
  AlertTriangle,
  QrCode,
  ShieldCheck,
  FileText,
  DollarSign,
  Layers,
  ArrowRightLeft,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

interface PosSectionProps {
  darkMode: boolean;
}

interface CartItem {
  id: string;
  sku: string;
  name: string;
  retailPrice: number;
  wholesalePrice: number;
  activePrice: number;
  qty: number;
  discount: number; // Flat discount per item
  image: string;
  category: string;
  isReturn?: boolean;
}

export const PosSection: React.FC<PosSectionProps> = ({ darkMode }) => {
  // POS Core States
  const [pricingTier, setPricingTier] = useState<'retail' | 'wholesale'>('retail');
  const [mode, setMode] = useState<'sale' | 'return'>('sale');
  const [isOnline, setIsOnline] = useState(true);
  const [offlineQueueCount, setOfflineQueueCount] = useState(0);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [barcodeQuery, setBarcodeQuery] = useState('');

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'PROD-001',
      sku: 'SKU-KNT-001',
      name: 'Royal Maroon Pure Katan Silk Saree',
      retailPrice: 125000,
      wholesalePrice: 95000,
      activePrice: 125000,
      qty: 1,
      discount: 5000,
      category: 'Katan Silk',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'PROD-003',
      sku: 'SKU-JMD-104',
      name: 'Antique White Jamdani Handloom Saree',
      retailPrice: 68000,
      wholesalePrice: 51000,
      activePrice: 68000,
      qty: 1,
      discount: 0,
      category: 'Jamdani Handloom',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&auto=format&fit=crop&q=80'
    }
  ]);

  // Customer State
  const [selectedCustomer, setSelectedCustomer] = useState<{
    id: string;
    name: string;
    phone: string;
    tier: string;
    dueBalance: number;
    points: number;
  }>({
    id: 'CUST-881',
    name: 'Nusrat Jahan (VIP Bridal Client)',
    phone: '+880 1711 900800',
    tier: 'Platinum Bridal',
    dueBalance: 25000,
    points: 4200
  });

  // Invoice Level Discounts
  const [invoiceDiscountType, setInvoiceDiscountType] = useState<'flat' | 'percent'>('flat');
  const [invoiceDiscountVal, setInvoiceDiscountVal] = useState<number>(2000);
  const [taxRate] = useState<number>(0.05); // 5% VAT

  // Modals
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showSplitPaymentModal, setShowSplitPaymentModal] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showHoldOrdersModal, setShowHoldOrdersModal] = useState(false);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);

  // Payment Selection
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'mfs' | 'split' | 'due'>('cash');
  const [cashTendered, setCashTendered] = useState<number>(200000);
  const [splitAmounts, setSplitAmounts] = useState({ cash: 100000, card: 50000, mfs: 34350 });

  // Held Orders
  const [heldOrders, setHeldOrders] = useState<any[]>([
    { id: 'HOLD-01', time: '14:20', customer: 'Farhana Ahmed', itemsCount: 3, total: 145000 }
  ]);

  // Catalog Products
  const productsCatalog = [
    {
      id: 'PROD-001',
      sku: 'SKU-KNT-001',
      name: 'Royal Maroon Pure Katan Silk Saree',
      category: 'Katan Silk',
      retailPrice: 125000,
      wholesalePrice: 95000,
      stock: 4,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567890'
    },
    {
      id: 'PROD-002',
      sku: 'SKU-ZRD-088',
      name: 'Gold Zardozi Tissue Silk Bridal Saree',
      category: 'Zardozi Silk',
      retailPrice: 185000,
      wholesalePrice: 142000,
      stock: 2,
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567891'
    },
    {
      id: 'PROD-003',
      sku: 'SKU-JMD-104',
      name: 'Antique White Jamdani Handloom Saree',
      category: 'Jamdani Handloom',
      retailPrice: 68000,
      wholesalePrice: 51000,
      stock: 12,
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567892'
    },
    {
      id: 'PROD-004',
      sku: 'SKU-SLK-302',
      name: 'Crimson Red Raw Silk Lehenga Brocade',
      category: 'Raw Silk',
      retailPrice: 145000,
      wholesalePrice: 110000,
      stock: 8,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567893'
    },
    {
      id: 'PROD-005',
      sku: 'SKU-DPT-019',
      name: 'Heavy 24K Zari Embroidered Silk Dupatta',
      category: 'Accessories',
      retailPrice: 28000,
      wholesalePrice: 21000,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567894'
    },
    {
      id: 'PROD-006',
      sku: 'SKU-KNT-009',
      name: 'Emerald Green Katan Silk Brocade Saree',
      category: 'Katan Silk',
      retailPrice: 115000,
      wholesalePrice: 88000,
      stock: 5,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80',
      barcode: '8901234567895'
    }
  ];

  // Update prices when switching pricing tier
  useEffect(() => {
    setCart(prev =>
      prev.map(item => ({
        ...item,
        activePrice: pricingTier === 'wholesale' ? item.wholesalePrice : item.retailPrice
      }))
    );
  }, [pricingTier]);

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent shortcut interference if typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
        }
        return;
      }

      if (e.key === 'F2') {
        e.preventDefault();
        const searchInput = document.getElementById('pos-search-input');
        if (searchInput) searchInput.focus();
      } else if (e.key === 'F4') {
        e.preventDefault();
        setShowAddCustomerModal(true);
      } else if (e.key === 'F8') {
        e.preventDefault();
        setPricingTier(prev => (prev === 'retail' ? 'wholesale' : 'retail'));
      } else if (e.key === 'F12') {
        e.preventDefault();
        if (cart.length > 0) setShowCheckoutModal(true);
      } else if (e.key === 'F1') {
        e.preventDefault();
        setShowShortcutsModal(true);
      } else if (e.key === 'Escape') {
        setShowCheckoutModal(false);
        setShowShortcutsModal(false);
        setShowReceiptModal(false);
        setShowSplitPaymentModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cart]);

  // Add Item to Cart
  const addToCart = (product: typeof productsCatalog[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && !item.isReturn);
      const price = pricingTier === 'wholesale' ? product.wholesalePrice : product.retailPrice;

      if (existing) {
        return prev.map(item =>
          item.id === product.id && !item.isReturn
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: product.id,
            sku: product.sku,
            name: product.name,
            retailPrice: product.retailPrice,
            wholesalePrice: product.wholesalePrice,
            activePrice: price,
            qty: 1,
            discount: 0,
            category: product.category,
            image: product.image,
            isReturn: mode === 'return'
          }
        ];
      }
    });
  };

  // Update Cart Item Qty
  const updateQty = (index: number, delta: number) => {
    setCart(prev => {
      const newCart = [...prev];
      const newQty = newCart[index].qty + delta;
      if (newQty <= 0) {
        return newCart.filter((_, i) => i !== index);
      }
      newCart[index].qty = newQty;
      return newCart;
    });
  };

  // Barcode Handler
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = productsCatalog.find(
      p => p.barcode === barcodeQuery || p.sku.toLowerCase() === barcodeQuery.toLowerCase()
    );
    if (matched) {
      addToCart(matched);
      setBarcodeQuery('');
    } else {
      alert(`No product found matching barcode or SKU: ${barcodeQuery}`);
    }
  };

  // Calculations
  const itemsSubtotal = cart.reduce((acc, item) => {
    const lineTotal = (item.activePrice - item.discount) * item.qty;
    return acc + (item.isReturn ? -lineTotal : lineTotal);
  }, 0);

  const calculatedInvoiceDiscount =
    invoiceDiscountType === 'flat'
      ? invoiceDiscountVal
      : (itemsSubtotal * invoiceDiscountVal) / 100;

  const afterDiscountSubtotal = Math.max(0, itemsSubtotal - calculatedInvoiceDiscount);
  const vatAmount = Math.round(afterDiscountSubtotal * taxRate);
  const grandTotal = Math.round(afterDiscountSubtotal + vatAmount);

  const changeDue = Math.max(0, cashTendered - grandTotal);

  // Filter Catalog
  const filteredProducts = productsCatalog.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* POS HEADER & TELEMETRY TOOLBAR */}
      <div
        className={`p-4 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 ${
          darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
        }`}
      >
        {/* Left Branding & Mode Switches */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center space-x-2 pr-3 border-r border-zinc-800">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-sm text-zinc-100 leading-none">
                Benaroshi POS Terminal #01
              </h1>
              <span className="text-[10px] text-zinc-500 font-mono">Mirpur Flagship Showroom</span>
            </div>
          </div>

          {/* Retail vs Wholesale Toggle Button */}
          <button
            onClick={() => setPricingTier(prev => (prev === 'retail' ? 'wholesale' : 'retail'))}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              pricingTier === 'wholesale'
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 ring-1 ring-amber-500/20'
                : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 ring-1 ring-indigo-500/20'
            }`}
            title="Press F8 to toggle"
          >
            <Tag className="w-3.5 h-3.5" />
            <span>{pricingTier === 'retail' ? 'Retail Price Mode' : 'Wholesale Guild Tier'}</span>
            <span className="font-mono text-[9px] opacity-75 px-1 py-0.2 rounded bg-black/30">[F8]</span>
          </button>

          {/* Sale vs Return Mode Toggle */}
          <button
            onClick={() => setMode(prev => (prev === 'sale' ? 'return' : 'sale'))}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              mode === 'return'
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{mode === 'sale' ? 'Sale Mode' : 'RETURN / EXCHANGE MODE'}</span>
          </button>
        </div>

        {/* Right Status & Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
          {/* Offline / Online Sync Status Pill */}
          <button
            onClick={() => {
              setIsOnline(!isOnline);
              if (!isOnline) setOfflineQueueCount(0);
              else setOfflineQueueCount(3);
            }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold font-mono transition-all ${
              isOnline
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isOnline ? 'ONLINE (12ms)' : `OFFLINE (${offlineQueueCount} Queued)`}</span>
          </button>

          {/* Held Orders Drawer Trigger */}
          <button
            onClick={() => setShowHoldOrdersModal(true)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-bold relative"
          >
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Held ({heldOrders.length})</span>
          </button>

          {/* Keyboard Shortcuts Help */}
          <button
            onClick={() => setShowShortcutsModal(true)}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-xs"
            title="Keyboard Shortcuts [F1]"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MAIN POS STAGE: 2-COLUMN TABLET OPTIMIZED LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT COLUMN (COL 7): PRODUCT SEARCH & TOUCH GRID */}
        <div className="lg:col-span-7 space-y-4">
          {/* AI Smart Cross-Sell Suggestion Banner */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-purple-950/40 to-zinc-900 border border-indigo-500/30 flex items-center justify-between text-xs text-indigo-200">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 animate-spin" />
              <span>
                <strong>Katan AI Smart Upsell:</strong> Royal Maroon Katan in cart → Suggest{' '}
                <span className="underline decoration-indigo-400 font-bold">24K Gold Zari Dupatta</span> (+৳28,000)
              </span>
            </div>
            <button
              onClick={() => addToCart(productsCatalog[4])}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] whitespace-nowrap shadow-sm"
            >
              + Add Recommendation
            </button>
          </div>

          {/* Search Input & Fast Barcode Scan Field */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                id="pos-search-input"
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Saree, SKU, or Color [F2]..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <form onSubmit={handleBarcodeSubmit} className="sm:col-span-4 relative">
              <Barcode className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400" />
              <input
                type="text"
                value={barcodeQuery}
                onChange={e => setBarcodeQuery(e.target.value)}
                placeholder="Scan Barcode..."
                className="w-full pl-9 pr-2 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
              />
            </form>
          </div>

          {/* Quick Filter Categories */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs scrollbar-none">
            {['All', 'Katan Silk', 'Zardozi Silk', 'Jamdani Handloom', 'Raw Silk', 'Accessories'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Touch-Friendly Product Grid (3 cols on tablet, 2 on phone) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[580px] overflow-y-auto pr-1">
            {filteredProducts.map(product => {
              const activePrice = pricingTier === 'wholesale' ? product.wholesalePrice : product.retailPrice;
              return (
                <div
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="group p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800/80 hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col justify-between active:scale-98 shadow-sm"
                >
                  <div>
                    <div className="relative mb-2 rounded-xl overflow-hidden aspect-square bg-zinc-950 border border-zinc-800/60">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-black/70 text-zinc-300 backdrop-blur-md border border-white/10">
                        {product.sku}
                      </span>
                      <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30">
                        {product.stock} In Stock
                      </span>
                    </div>

                    <h3 className="text-xs font-semibold text-zinc-100 line-clamp-2 leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-3 pt-2 border-t border-zinc-800/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 block uppercase font-mono">
                        {pricingTier} Rate
                      </span>
                      <span className="text-sm font-mono font-bold text-zinc-100">
                        ৳ {activePrice.toLocaleString()}
                      </span>
                    </div>

                    <div className="p-2 rounded-xl bg-indigo-600/20 group-hover:bg-indigo-600 text-indigo-400 group-hover:text-white transition-colors">
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (COL 5): ACTIVE CART & CHECKOUT PANEL */}
        <div className="lg:col-span-5 flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl space-y-4">
          {/* Customer Bar */}
          <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <User className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-zinc-100 block line-clamp-1">
                  {selectedCustomer.name}
                </span>
                <span className="text-[10px] text-zinc-400 font-mono block">
                  {selectedCustomer.phone} • Points: {selectedCustomer.points}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowAddCustomerModal(true)}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-indigo-300 text-xs font-medium border border-zinc-700"
              title="Change Customer [F4]"
            >
              Change [F4]
            </button>
          </div>

          {/* Customer Due Alert if existing balance */}
          {selectedCustomer.dueBalance > 0 && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] flex items-center justify-between font-mono">
              <span className="flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Existing Due Balance:</span>
              </span>
              <strong className="font-bold">৳ {selectedCustomer.dueBalance.toLocaleString()}</strong>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto max-h-[280px] space-y-2 pr-1 divide-y divide-zinc-800/60">
            {cart.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 space-y-2">
                <ShoppingBag className="w-10 h-10 mx-auto text-zinc-600 stroke-[1.5]" />
                <p className="text-xs">Cart is empty. Tap products or scan barcode to begin.</p>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="pt-2 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-2.5 flex-1 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover border border-zinc-800 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-zinc-100 truncate text-[11px] leading-tight">
                        {item.name}
                      </h4>
                      <div className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        ৳ {item.activePrice.toLocaleString()} x {item.qty}
                        {item.discount > 0 && (
                          <span className="text-rose-400 ml-1">(-৳{item.discount})</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Qty Controls */}
                  <div className="flex items-center space-x-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
                    <button
                      onClick={() => updateQty(idx, -1)}
                      className="p-1 hover:bg-zinc-800 text-zinc-300 rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-mono font-bold text-zinc-100 text-xs">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(idx, 1)}
                      className="p-1 hover:bg-zinc-800 text-zinc-300 rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="text-right font-mono font-bold text-zinc-100 w-20">
                    ৳ {((item.activePrice - item.discount) * item.qty).toLocaleString()}
                  </div>

                  {/* Remove Item */}
                  <button
                    onClick={() => setCart(prev => prev.filter((_, i) => i !== idx))}
                    className="text-zinc-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Cart Financial Summary & Discount Controls */}
          <div className="space-y-2 pt-3 border-t border-zinc-800 text-xs">
            {/* Invoice Level Discount Field */}
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-1.5 text-zinc-400">
                <Tag className="w-3.5 h-3.5 text-indigo-400" />
                <span>Invoice Discount:</span>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() =>
                    setInvoiceDiscountType(prev => (prev === 'flat' ? 'percent' : 'flat'))
                  }
                  className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-300 font-bold border border-zinc-700"
                >
                  {invoiceDiscountType === 'flat' ? '৳ FLAT' : '% PCT'}
                </button>
                <input
                  type="number"
                  value={invoiceDiscountVal}
                  onChange={e => setInvoiceDiscountVal(Number(e.target.value))}
                  className="w-20 px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-right font-mono font-bold text-zinc-100 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1 font-mono text-zinc-400 pt-1 text-[11px]">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span>৳ {itemsSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Invoice Discount:</span>
                <span>-৳ {calculatedInvoiceDiscount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>VAT / Tax (5%):</span>
                <span>৳ {vatAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Total Display */}
            <div className="p-3.5 rounded-xl bg-indigo-950/60 border border-indigo-800/80 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-mono text-indigo-300 block">
                  NET PAYABLE AMOUNT
                </span>
                <span className="text-2xl font-mono font-bold">
                  ৳ {grandTotal.toLocaleString()}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {cart.length} Line Items
              </span>
            </div>
          </div>

          {/* Quick Payment Action Buttons & Checkout Trigger */}
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-1.5 text-xs font-bold font-mono">
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`py-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  paymentMethod === 'cash'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                <Banknote className="w-4 h-4 mb-0.5" />
                <span className="text-[10px]">CASH</span>
              </button>

              <button
                onClick={() => setPaymentMethod('card')}
                className={`py-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                <CreditCard className="w-4 h-4 mb-0.5" />
                <span className="text-[10px]">CARD</span>
              </button>

              <button
                onClick={() => setPaymentMethod('mfs')}
                className={`py-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  paymentMethod === 'mfs'
                    ? 'bg-pink-600 text-white border-pink-500 shadow-md'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                <Smartphone className="w-4 h-4 mb-0.5" />
                <span className="text-[10px]">bKash / Nagad</span>
              </button>

              <button
                onClick={() => {
                  setPaymentMethod('split');
                  setShowSplitPaymentModal(true);
                }}
                className={`py-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  paymentMethod === 'split'
                    ? 'bg-amber-600 text-white border-amber-500 shadow-md'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                <ArrowRightLeft className="w-4 h-4 mb-0.5" />
                <span className="text-[10px]">SPLIT</span>
              </button>
            </div>

            <button
              onClick={() => setShowCheckoutModal(true)}
              disabled={cart.length === 0}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center space-x-2"
            >
              <span>COMPLETE CHECKOUT & PRINT [F12]</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-zinc-100">
                  Fast Checkout Settlement
                </h3>
                <p className="text-xs text-zinc-400">
                  Select payment details and tendered change calculator.
                </p>
              </div>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Amount Summary */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center font-mono">
              <span className="text-xs text-zinc-400">Total Invoice Amount:</span>
              <strong className="text-2xl text-emerald-400 font-bold">
                ৳ {grandTotal.toLocaleString()}
              </strong>
            </div>

            {/* Tendered Cash Quick Buttons */}
            {paymentMethod === 'cash' && (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-300">
                  Tendered Cash Amount (৳)
                </label>
                <input
                  type="number"
                  value={cashTendered}
                  onChange={e => setCashTendered(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xl font-mono text-zinc-100 focus:outline-none focus:border-indigo-500"
                />

                <div className="grid grid-cols-4 gap-2 pt-1 font-mono text-xs font-bold">
                  {[grandTotal, 150000, 200000, 250000].map(amt => (
                    <button
                      key={amt}
                      onClick={() => setCashTendered(amt)}
                      className="py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700"
                    >
                      ৳ {amt.toLocaleString()}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center font-mono text-xs">
                  <span className="text-zinc-400">Change Due to Customer:</span>
                  <strong className="text-lg text-indigo-400 font-bold">
                    ৳ {changeDue.toLocaleString()}
                  </strong>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="flex-1 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCheckoutModal(false);
                  setShowReceiptModal(true);
                }}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Confirm & Print Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SPLIT PAYMENT MODAL */}
      {showSplitPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-zinc-100">
                  Split Payment Breakdown
                </h3>
                <p className="text-xs text-zinc-400">
                  Divide bill between Cash, Card, and Mobile Banking.
                </p>
              </div>
              <button
                onClick={() => setShowSplitPaymentModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-zinc-400 block mb-1">Cash Payment Amount (৳)</label>
                <input
                  type="number"
                  value={splitAmounts.cash}
                  onChange={e => setSplitAmounts({ ...splitAmounts, cash: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 font-bold"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">Credit / Debit Card Amount (৳)</label>
                <input
                  type="number"
                  value={splitAmounts.card}
                  onChange={e => setSplitAmounts({ ...splitAmounts, card: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 font-bold"
                />
              </div>

              <div>
                <label className="text-zinc-400 block mb-1">bKash / Nagad MFS Amount (৳)</label>
                <input
                  type="number"
                  value={splitAmounts.mfs}
                  onChange={e => setSplitAmounts({ ...splitAmounts, mfs: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 font-bold"
                />
              </div>

              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between font-bold text-indigo-400">
                <span>Sum Split Total:</span>
                <span>
                  ৳{' '}
                  {(
                    splitAmounts.cash +
                    splitAmounts.card +
                    splitAmounts.mfs
                  ).toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowSplitPaymentModal(false);
                setShowCheckoutModal(true);
              }}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
            >
              Apply Split Breakdown
            </button>
          </div>
        </div>
      )}

      {/* THERMAL RECEIPT PREVIEW MODAL */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>RECEIPT GENERATED #INV-8819</span>
              </span>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 80mm Thermal Receipt Styled View */}
            <div className="bg-white p-6 rounded-xl text-black font-mono text-xs space-y-3 shadow-inner">
              <div className="text-center space-y-1 border-b border-black/20 pb-3">
                <h2 className="text-base font-bold font-serif">BENAROSHI POLLI HERITAGE</h2>
                <p className="text-[10px]">Plot 14, Block A, Mirpur Section 10, Dhaka</p>
                <p className="text-[10px]">BIN: 0001928374-001 • Hotline: +880 9612 000111</p>
              </div>

              <div className="text-[10px] space-y-0.5 border-b border-black/20 pb-2">
                <div>Date: 2026-07-26 15:45</div>
                <div>Invoice #: INV-2026-8819</div>
                <div>Customer: {selectedCustomer.name}</div>
                <div>Sales Rep: Sumi (Terminal #01)</div>
              </div>

              {/* Items */}
              <div className="space-y-1.5 border-b border-black/20 pb-3 text-[11px]">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <div>
                      <div className="font-bold">{item.name}</div>
                      <div className="text-[9px] text-gray-600">
                        {item.sku} • ৳{item.activePrice.toLocaleString()} x {item.qty}
                      </div>
                    </div>
                    <div className="font-bold text-right">
                      ৳{((item.activePrice - item.discount) * item.qty).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="space-y-1 text-right text-[11px]">
                <div>Subtotal: ৳{itemsSubtotal.toLocaleString()}</div>
                <div>Discount: -৳{calculatedInvoiceDiscount.toLocaleString()}</div>
                <div>VAT (5%): ৳{vatAmount.toLocaleString()}</div>
                <div className="text-sm font-bold border-t border-black/30 pt-1">
                  GRAND TOTAL: ৳{grandTotal.toLocaleString()}
                </div>
                <div>Paid via {paymentMethod.toUpperCase()}: ৳{cashTendered.toLocaleString()}</div>
                {changeDue > 0 && <div>Change Returned: ৳{changeDue.toLocaleString()}</div>}
              </div>

              {/* QR Code & Weaver Tag */}
              <div className="pt-3 border-t border-black/20 text-center space-y-1">
                <div className="bg-gray-100 p-2 rounded text-[9px] text-gray-700">
                  Certified Weave Tag: #CERT-MIRPUR-2026-9041
                </div>
                <p className="text-[9px] italic">Thank you for patronizing authentic handloom artisans.</p>
              </div>
            </div>

            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => {
                  alert('Receipt printed to thermal printer.');
                  setShowReceiptModal(false);
                  setCart([]);
                }}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/30"
              >
                <Printer className="w-4 h-4" />
                <span>Print & Clear Cart</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KEYBOARD SHORTCUTS MODAL */}
      {showShortcutsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-serif font-bold text-zinc-100 flex items-center space-x-2">
                <Keyboard className="w-4 h-4 text-indigo-400" />
                <span>POS Keyboard Shortcuts Legend</span>
              </h3>
              <button
                onClick={() => setShowShortcutsModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {[
                { key: 'F1', label: 'Show Shortcuts Help' },
                { key: 'F2', label: 'Focus Product Search Input' },
                { key: 'F4', label: 'Change or Select Customer' },
                { key: 'F8', label: 'Toggle Retail / Wholesale Price Tier' },
                { key: 'F12', label: 'Complete Fast Checkout' },
                { key: 'ESC', label: 'Close Modals or Clear Search' }
              ].map((sc, i) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-zinc-950 border border-zinc-800/80">
                  <span className="text-zinc-400">{sc.label}</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                    {sc.key}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADD / SELECT CUSTOMER MODAL */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-serif font-bold text-zinc-100">Select or Add Customer</h3>
              <button
                onClick={() => setShowAddCustomerModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { id: 'CUST-881', name: 'Nusrat Jahan (VIP Bridal Client)', phone: '+880 1711 900800', tier: 'Platinum Bridal', dueBalance: 25000, points: 4200 },
                { id: 'CUST-882', name: 'Farhana Ahmed', phone: '+880 1812 333222', tier: 'Gold Member', dueBalance: 0, points: 1800 },
                { id: 'CUST-883', name: 'Tangail Guild Trade Account', phone: '+880 1912 000111', tier: 'Wholesale Partner', dueBalance: 140000, points: 12000 }
              ].map(cust => (
                <div
                  key={cust.id}
                  onClick={() => {
                    setSelectedCustomer(cust);
                    setShowAddCustomerModal(false);
                  }}
                  className="p-3 rounded-xl bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 cursor-pointer flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-bold text-zinc-100">{cust.name}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono">{cust.phone} • {cust.tier}</span>
                  </div>
                  <button className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">
                    Select
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HELD ORDERS MODAL */}
      {showHoldOrdersModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-serif font-bold text-zinc-100">Held Sales & Suspended Carts</h3>
              <button
                onClick={() => setShowHoldOrdersModal(false)}
                className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {heldOrders.map(ho => (
                <div key={ho.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                  <div>
                    <span className="text-indigo-400 font-bold">{ho.id} ({ho.time})</span>
                    <h4 className="font-sans font-semibold text-zinc-200">{ho.customer}</h4>
                    <span className="text-[10px] text-zinc-500">{ho.itemsCount} Items • ৳{ho.total.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => {
                      alert(`Resumed Held Sale ${ho.id}`);
                      setShowHoldOrdersModal(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                  >
                    Resume
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
