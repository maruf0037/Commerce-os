import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  ArrowUpRight,
  Package,
  ShoppingBag,
  Clock,
  User,
  FileText,
  AlertTriangle,
  CheckCircle2,
  MoreVertical,
  ExternalLink
} from 'lucide-react';
import { Badge, Avatar, Button } from '../primitives';

// --- 1. DATA TABLE COMPOSITE ---
export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyField: keyof T;
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({ columns, data, keyField, onRowClick }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto border border-zinc-800/80 rounded-2xl bg-zinc-900/80">
      <table className="w-full text-left text-xs font-mono text-zinc-300">
        <thead className="bg-zinc-950/90 text-[10px] text-zinc-500 uppercase tracking-widest border-b border-zinc-800">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="p-3.5 font-bold">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/60">
          {data.map((row) => (
            <tr
              key={String(row[keyField])}
              onClick={() => onRowClick && onRowClick(row)}
              className={`transition-colors ${
                onRowClick ? 'hover:bg-zinc-800/50 cursor-pointer' : 'hover:bg-zinc-800/30'
              }`}
            >
              {columns.map((col) => (
                <td key={col.key} className="p-3.5">
                  {col.render ? col.render(row) : String((row as any)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- 2. KPI CARD COMPOSITE ---
export interface KpiCardProps {
  title: string;
  value: string;
  change: string;
  isPositive?: boolean;
  insight?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  insight,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/40 transition-all space-y-3 group">
      <div className="flex justify-between items-start">
        <span className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
          {title}
        </span>
        <span
          className={`flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
            isPositive
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
          }`}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span>{change}</span>
        </span>
      </div>

      <div className="text-2xl font-mono font-bold text-zinc-100 tracking-tight">{value}</div>

      {insight && (
        <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">{insight}</span>
        </div>
      )}

      {actionLabel && (
        <button
          onClick={onAction}
          className="w-full mt-2 py-1.5 rounded-lg bg-zinc-800 hover:bg-indigo-600 text-zinc-300 hover:text-white text-[11px] font-mono font-bold flex items-center justify-center space-x-1 transition-all"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

// --- 3. TIMELINE COMPOSITE ---
export interface TimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  description: string;
  status?: 'success' | 'warning' | 'info';
}

export const Timeline: React.FC<{ events: TimelineEvent[] }> = ({ events }) => {
  return (
    <div className="space-y-4 font-mono text-xs">
      {events.map((evt, idx) => (
        <div key={evt.id} className="relative pl-6 pb-4 border-l border-zinc-800 last:border-l-0 last:pb-0">
          <span
            className={`absolute -left-1.5 top-0 w-3 h-3 rounded-full border-2 border-zinc-950 ${
              evt.status === 'warning'
                ? 'bg-amber-400'
                : evt.status === 'info'
                ? 'bg-cyan-400'
                : 'bg-emerald-400'
            }`}
          />
          <div className="flex justify-between items-center text-zinc-400 text-[10px] mb-0.5">
            <span className="font-bold text-zinc-200">{evt.title}</span>
            <span>{evt.timestamp}</span>
          </div>
          <p className="text-zinc-400 text-[11px] leading-relaxed">{evt.description}</p>
        </div>
      ))}
    </div>
  );
};

// --- 4. ACTIVITY FEED COMPOSITE ---
export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  time: string;
  module: string;
}

export const ActivityFeed: React.FC<{ activities: ActivityItem[] }> = ({ activities }) => {
  return (
    <div className="space-y-3 font-mono text-xs">
      {activities.map((act) => (
        <div
          key={act.id}
          className="p-3 rounded-xl bg-zinc-900 border border-zinc-800/80 flex items-center justify-between hover:border-zinc-700 transition-all"
        >
          <div className="flex items-center space-x-3">
            <Avatar name={act.user} size="sm" />
            <div>
              <div className="text-zinc-200 font-bold">{act.user}</div>
              <div className="text-[11px] text-zinc-400">{act.action}</div>
            </div>
          </div>
          <div className="text-right">
            <Badge variant="indigo" size="sm">{act.module}</Badge>
            <div className="text-[10px] text-zinc-500 mt-1">{act.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- 5. INVOICE CARD COMPOSITE ---
export interface InvoiceCardProps {
  id: string;
  customerName: string;
  amount: string;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: string;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({
  id,
  customerName,
  amount,
  status,
  dueDate,
}) => {
  const statusBadges = {
    paid: <Badge variant="success">Paid</Badge>,
    pending: <Badge variant="warning">Pending</Badge>,
    overdue: <Badge variant="danger">Overdue</Badge>,
  };

  return (
    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between font-mono text-xs hover:border-indigo-500/40 transition-all">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-400">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <div className="font-bold text-zinc-100">{customerName}</div>
          <div className="text-[10px] text-zinc-500">Invoice #{id} • Due {dueDate}</div>
        </div>
      </div>
      <div className="text-right space-y-1">
        <div className="font-bold text-zinc-100">{amount}</div>
        {statusBadges[status]}
      </div>
    </div>
  );
};

// --- 6. STOCK CARD COMPOSITE ---
export interface StockCardProps {
  sku: string;
  name: string;
  quantity: number;
  reorderPoint: number;
  unitPrice: string;
}

export const StockCard: React.FC<StockCardProps> = ({
  sku,
  name,
  quantity,
  reorderPoint,
  unitPrice,
}) => {
  const isLowStock = quantity <= reorderPoint;

  return (
    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs space-y-2 hover:border-zinc-700 transition-all">
      <div className="flex justify-between items-start">
        <span className="text-[10px] text-zinc-500 font-bold">{sku}</span>
        {isLowStock ? (
          <Badge variant="danger" dot>Low Stock</Badge>
        ) : (
          <Badge variant="success">In Stock</Badge>
        )}
      </div>
      <h4 className="font-bold text-zinc-100 truncate">{name}</h4>
      <div className="flex justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/60">
        <span>Qty: <strong className="text-zinc-200">{quantity}</strong></span>
        <span>Price: <strong className="text-zinc-200">{unitPrice}</strong></span>
      </div>
    </div>
  );
};

// --- 7. PRODUCT CARD COMPOSITE ---
export interface ProductCardProps {
  title: string;
  category: string;
  price: string;
  salesCount: number;
  healthScore: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  category,
  price,
  salesCount,
  healthScore,
}) => {
  return (
    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs space-y-3 hover:border-indigo-500/40 transition-all">
      <div className="flex justify-between items-center">
        <Badge variant="indigo">{category}</Badge>
        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Health {healthScore}/100
        </span>
      </div>
      <div>
        <h3 className="font-bold text-zinc-100 text-sm">{title}</h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">{price} • {salesCount} Units Sold</p>
      </div>
    </div>
  );
};

// --- 8. CUSTOMER CARD COMPOSITE ---
export interface CustomerCardProps {
  name: string;
  tier: string;
  totalSpent: string;
  ordersCount: number;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({
  name,
  tier,
  totalSpent,
  ordersCount,
}) => {
  return (
    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs flex items-center justify-between hover:border-zinc-700 transition-all">
      <div className="flex items-center space-x-3">
        <Avatar name={name} size="md" />
        <div>
          <div className="font-bold text-zinc-100">{name}</div>
          <Badge variant="gold" size="sm">{tier}</Badge>
        </div>
      </div>
      <div className="text-right">
        <div className="font-bold text-zinc-100">{totalSpent}</div>
        <div className="text-[10px] text-zinc-500">{ordersCount} Orders</div>
      </div>
    </div>
  );
};
