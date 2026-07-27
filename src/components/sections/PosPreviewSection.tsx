import React, { useState } from 'react';
import { Terminal, ShoppingCart, Plus, Minus, Trash2, Printer, Check, User, Sparkles } from 'lucide-react';

interface Props {
  darkMode: boolean;
}

export const PosPreviewSection: React.FC<Props> = ({ darkMode }) => {
  const [cart, setCart] = useState([
    { id: 1, sku: 'SKU-K901', name: 'Bridal Katan Silk Maroon & Gold', price: 45000, qty: 1 },
    { id: 2, sku: 'SKU-J302', name: 'Jamdani 100 Count Off-White', price: 18500, qty: 1 }
  ]);

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const vat = subtotal * 0.05;
  const total = subtotal + vat;

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">POS Counter Terminal Ergonomics</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Zero-latency dual-column checkout screen designed for high-frequency retail counter transactions during festival rush seasons.
        </p>
      </div>

      <div className={`rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl ${
        darkMode ? 'bg-[#0d0d10] border-zinc-800 text-zinc-100 ring-1 ring-white/5' : 'bg-[#FAF8F5] border-[#E5DEC9] text-[#181716]'
      }`}>
        {/* Left Grid: Catalog & Quick Scanner (7 Cols) */}
        <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span className="font-serif font-bold text-sm text-zinc-100">Counter Terminal #01 (Mirpur Store)</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Online Scanner Connected
            </span>
          </div>

          {/* Quick Category Tabs */}
          <div className="flex space-x-2 overflow-x-auto pb-1 text-xs">
            {['All Silks', 'Katan Sarees', 'Jamdani', 'Zardozi Tissue', 'Ready Blouses'].map((cat, idx) => (
              <button
                key={cat}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition-all ${
                  idx === 0 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                    : darkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-white border text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Catalog Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { sku: 'SKU-K901', name: 'Bridal Katan Silk Maroon', price: 45000, stock: 4 },
              { sku: 'SKU-J302', name: 'Jamdani 100 Count Off-White', price: 18500, stock: 7 },
              { sku: 'SKU-Z804', name: 'Zardozi Gold Tissue Saree', price: 62000, stock: 2 },
              { sku: 'SKU-S105', name: 'Soft Silk Opera Royal Blue', price: 28000, stock: 9 }
            ].map((item) => (
              <button
                key={item.sku}
                onClick={() => {
                  const existing = cart.find(c => c.sku === item.sku);
                  if (existing) {
                    updateQty(existing.id, 1);
                  } else {
                    setCart([...cart, { id: Date.now(), sku: item.sku, name: item.name, price: item.price, qty: 1 }]);
                  }
                }}
                className={`p-3.5 rounded-xl border text-left transition-all hover:border-indigo-500/50 hover:shadow-md ${
                  darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-mono text-[10px] text-zinc-500">{item.sku}</span>
                  <span className="text-[10px] font-medium text-emerald-400">Stock: {item.stock}</span>
                </div>
                <h4 className="font-semibold text-xs mb-2 line-clamp-1 text-zinc-200">{item.name}</h4>
                <p className="font-mono font-bold text-xs text-indigo-400">
                  ৳ {item.price.toLocaleString()}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Checkout Cart & Instant Payment (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex justify-between items-center border-b pb-3 mb-4 border-zinc-800">
              <span className="font-serif font-bold text-sm flex items-center space-x-2 text-zinc-100">
                <ShoppingCart className="w-4 h-4 text-indigo-400" />
                <span>Current Basket ({cart.length})</span>
              </span>
              <span className="text-xs text-zinc-400">Customer: Bridal Walk-in</span>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="font-semibold line-clamp-1 text-zinc-200">{item.name}</p>
                    <span className="font-mono text-zinc-400 text-[10px]">৳ {item.price.toLocaleString()} each</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center border rounded-lg overflow-hidden border-zinc-700 bg-zinc-800">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-zinc-700 text-zinc-300">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 font-mono font-bold text-xs text-zinc-100">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-zinc-700 text-zinc-300">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout Totals & Instant Action */}
          <div className="space-y-3 pt-4 border-t border-zinc-800">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="font-mono">৳ {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>VAT / Tax (5%)</span>
                <span className="font-mono">৳ {vat.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-zinc-800 text-zinc-100">
                <span>Grand Total</span>
                <span className="font-mono text-indigo-400">৳ {total.toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button className="flex items-center justify-center space-x-2 py-3 rounded-xl border border-zinc-700 text-xs font-semibold hover:bg-zinc-800 text-zinc-200">
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
              <button className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30">
                <Check className="w-4 h-4" />
                <span>Complete Cash / Bkash</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
