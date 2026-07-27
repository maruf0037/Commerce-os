import React from 'react';
import { 
  Palette, 
  Type, 
  Grid, 
  Box, 
  Navigation, 
  ShoppingCart, 
  Layout, 
  Sparkles, 
  Accessibility, 
  Zap,
  BookOpen,
  Terminal,
  LayoutDashboard,
  Package,
  Truck,
  Boxes,
  Store,
  Calculator,
  Megaphone,
  BarChart3,
  Settings,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, darkMode }) => {
  const navItems = [
    { id: 'settings', label: 'Settings Center', icon: Settings },
    { id: 'reports', label: 'Reports & BI Center', icon: BarChart3 },
    { id: 'aimarketing', label: 'AI Marketing Center', icon: Megaphone },
    { id: 'accounting', label: 'Accounting & Finance', icon: Calculator },
    { id: 'storefront', label: 'Storefront Management', icon: Store },
    { id: 'inventory', label: 'Inventory Management', icon: Boxes },
    { id: 'products', label: 'Product Management', icon: Package },
    { id: 'purchase', label: 'Purchase Management', icon: Truck },
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'overview', label: 'System Overview', icon: BookOpen },
    { id: 'colors', label: 'Color System', icon: Palette },
    { id: 'typography', label: 'Typography Scale', icon: Type },
    { id: 'spacing', label: 'Spacing & Grid Physics', icon: Grid },
    { id: 'components', label: 'Core UI Components', icon: Box },
    { id: 'navigation', label: 'Navigation & Command (⌘K)', icon: Navigation },
    { id: 'pos', label: 'POS Terminal Ergonomics', icon: Terminal },
    { id: 'templates', label: 'Page & Dashboard Templates', icon: Layout },
    { id: 'ai', label: 'Katan AI Assistant System', icon: Sparkles },
    { id: 'guidelines', label: 'Accessibility & Motion Rules', icon: Accessibility },
    { id: 'constitution', label: 'Design Constitution', icon: ShieldCheck }
  ];

  return (
    <aside className={`w-64 flex-shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r p-4 transition-colors ${
      darkMode ? 'bg-[#0d0d10] border-zinc-800 text-zinc-300' : 'bg-[#FAF8F5] border-[#E5DEC9] text-[#181716]'
    }`}>
      <div className="mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1 font-mono">
          Operating System
        </h3>
        <p className="text-xs text-zinc-400 font-medium">
          Benaroshi Polli Enterprise v2.4
        </p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? darkMode
                    ? 'bg-zinc-800/80 text-zinc-100 border border-zinc-700/80 shadow-sm'
                    : 'bg-[#5C061C] text-amber-200 shadow-md shadow-rose-950/20'
                  : darkMode
                    ? 'text-zinc-400 hover:bg-zinc-800/30 hover:text-zinc-200'
                    : 'text-slate-600 hover:bg-[#F3EFEA] hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className={`mt-8 p-3.5 rounded-xl border ${
        darkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400' : 'bg-white border-[#E5DEC9] text-slate-600'
      }`}>
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-1">
          <Zap className="w-3.5 h-3.5" />
          <span>Optical Rules</span>
        </div>
        <p className="text-[11px] leading-relaxed text-zinc-400">
          Inner Radius = Outer Radius - Padding. Maintain 4px grid steps for data density.
        </p>
      </div>
    </aside>
  );
};
