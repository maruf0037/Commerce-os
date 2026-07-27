import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  X,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Zap,
  BrainCircuit,
  Search,
  MessageSquare,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  BarChart3,
  Sliders,
  DollarSign,
  Package,
  ShoppingBag,
  Maximize2,
  Minimize2,
  Copy,
  Check
} from 'lucide-react';

interface AiEngineDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  darkMode: boolean;
}

export const AiEngineDrawer: React.FC<AiEngineDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  darkMode
}) => {
  const [messages, setMessages] = useState<
    { sender: 'ai' | 'user'; text: string; time: string; actions?: string[] }[]
  >([]);

  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);

  // Context-specific AI Prompts & Knowledge per Active Tab
  const contextData: Record<
    string,
    {
      moduleTitle: string;
      contextSummary: string;
      smartSuggestions: string[];
      insights: { id: string; title: string; desc: string; impact: string; isWarning?: boolean }[];
      forecast: { metric: string; val: string; trend: string };
      recommendedActions: { label: string; action: string }[];
    }
  > = {
    reports: {
      moduleTitle: 'Reports & BI Intelligence',
      contextSummary: 'Analyzing Q1-Q3 FY2026 sales velocity, inventory turnover (4.8x), and gross operating profit (59.2%).',
      smartSuggestions: [
        'Forecast Q4 Eid-ul-Fitr demand surge by branch',
        'Identify lowest performing saree SKUs in Chittagong',
        'Compare Facebook ROAS vs Google Search Ads'
      ],
      insights: [
        {
          id: 'rep-1',
          title: 'Bridal Saree Price Elasticity',
          desc: 'High demand velocity in Mirpur flagship allows +5% price increase without volume loss.',
          impact: '+৳ 1,250,000 Net Profit'
        },
        {
          id: 'rep-2',
          title: 'Inter-Branch Stock Imbalance',
          desc: 'Chittagong outlet holds 40 idle Katan sarees needed immediately in Mirpur.',
          impact: 'Prevents Stockout'
        }
      ],
      forecast: { metric: 'Projected Q4 Sales Revenue', val: '৳ 42,500,000', trend: '+18.4% YoY Growth' },
      recommendedActions: [
        { label: 'Auto-Transfer 40 Sarees to Mirpur', action: 'Transfer initiated' },
        { label: 'Generate Executive PDF Report', action: 'PDF Downloaded' }
      ]
    },
    aimarketing: {
      moduleTitle: 'AI Marketing & Campaign Studio',
      contextSummary: 'Monitoring 12 active campaigns across Meta Ads, Google Shopping, and TikTok. Blended ROAS is 4.82x.',
      smartSuggestions: [
        'Write Facebook copy for Royal Crimson Jamdani',
        'Generate AI video promo script for Instagram Reels',
        'Optimize audience targeting for VIP Bridal Club'
      ],
      insights: [
        {
          id: 'mkt-1',
          title: 'High-Converting Visual Creative',
          desc: 'Jamdani weaving process reels generate 3.4x higher CTR than static photo ads.',
          impact: '28% Lower CAC'
        }
      ],
      forecast: { metric: 'Predicted Campaign ROAS Next 30 Days', val: '5.2x Return', trend: '+0.38x Gain' },
      recommendedActions: [
        { label: 'Scale Jamdani Reels Campaign Budget +20%', action: 'Budget Updated' },
        { label: 'Draft Email Newsletter to VIP Club', action: 'Draft Created' }
      ]
    },
    accounting: {
      moduleTitle: 'Accounting & General Ledger Engine',
      contextSummary: 'Active Ledger FY2026. Unreconciled bank transactions: 3 entries totaling ৳ 45,000.',
      smartSuggestions: [
        'Run AI Bank Reconciliation match for bKash merchant till',
        'Audit NBR VAT tax return liability for Q3',
        'Check Accounts Receivable overdue aging >30 days'
      ],
      insights: [
        {
          id: 'acc-1',
          title: 'Unmatched bKash Merchant Settlement',
          desc: 'Matching entry found in Bank Statement for ৳ 45,000 on 2026-07-24.',
          impact: 'Automated Match'
        }
      ],
      forecast: { metric: 'Estimated End-of-Month Tax Liability', val: '৳ 1,820,000', trend: 'In Line with Budget' },
      recommendedActions: [
        { label: 'Auto-Reconcile 3 Bank Entries', action: 'Reconciled' },
        { label: 'Generate NBR VAT Form 9.1 Draft', action: 'Form Generated' }
      ]
    },
    storefront: {
      moduleTitle: 'Storefront & E-Commerce Web Engine',
      contextSummary: 'Live Web Storefront monitoring 1,248 online SKUs. Conversion rate is 2.84%.',
      smartSuggestions: [
        'Personalize homepage banner for returning VIP clients',
        'A/B test "Buy Now via bKash" button placement',
        'Audit web page load speed for high-res Jamdani photos'
      ],
      insights: [
        {
          id: 'sto-1',
          title: 'Cart Abandonment Trigger',
          desc: '64% of abandoned carts drop at shipping fee calculation stage.',
          impact: 'Free Shipping Threshold'
        }
      ],
      forecast: { metric: 'Online Monthly GMV Projection', val: '৳ 12,800,000', trend: '+14.2% Growth' },
      recommendedActions: [
        { label: 'Enable Free Shipping over ৳ 15,000', action: 'Threshold Applied' },
        { label: 'Optimize Product Image Compression', action: 'Images WebP Compressed' }
      ]
    },
    inventory: {
      moduleTitle: 'Inventory & Loom Stock Control',
      contextSummary: 'Total Stock Valuation ৳ 68,500,000 across 3 warehouses. 14 items near reorder point.',
      smartSuggestions: [
        'Auto-generate Purchase Order to Tangail Weaver Guild #4',
        'Scan deadstock sarees older than 180 days',
        'Calculate gold zari wire raw material requirements'
      ],
      insights: [
        {
          id: 'inv-1',
          title: 'Reorder Warning: Gold Zari Wire',
          desc: 'Current stock will deplete in 8 weaving days based on active bridal orders.',
          impact: 'Action Req. Immediately',
          isWarning: true
        }
      ],
      forecast: { metric: 'Projected Stockout Risk Items', val: '14 SKUs', trend: 'Auto-Reorder Ready' },
      recommendedActions: [
        { label: 'Send Purchase Order to Guild #4', action: 'PO Transmitted' },
        { label: 'Apply Discount to Deadstock Items', action: 'Promotion Live' }
      ]
    },
    pos: {
      moduleTitle: 'Point of Sale (POS) Terminal',
      contextSummary: 'Mirpur Flagship Terminal #01 Active. Today total sales: ৳ 428,000 across 18 transactions.',
      smartSuggestions: [
        'Recommend matching Silk Dupatta for customer buying Maroon Katan',
        'Check VIP loyalty points balance for customer +8801711223344',
        'Apply seasonal festival bundle discount'
      ],
      insights: [
        {
          id: 'pos-1',
          title: 'Cross-Sell Recommendation',
          desc: '82% of customers buying Katan Sarees also purchase Matching Gold Zari Blouse Pieces.',
          impact: '+18% Order Value'
        }
      ],
      forecast: { metric: 'Expected Daily Sales Till Total', val: '৳ 650,000', trend: 'Peak Hour Ahead' },
      recommendedActions: [
        { label: 'Add Cross-Sell Blouse Piece to Cart', action: 'Item Added' },
        { label: 'Redeem 500 Loyalty Points for Client', action: 'Discount Applied' }
      ]
    },
    settings: {
      moduleTitle: 'System Settings & Security Control',
      contextSummary: 'Enterprise SAP-Grade System Config. 18 active user accounts, 2FA Enforced for Admins.',
      smartSuggestions: [
        'Audit active API keys for Steadfast & bKash',
        'Review permission matrix for POS Cashier role',
        'Trigger instant cloud database snapshot'
      ],
      insights: [
        {
          id: 'set-1',
          title: 'API Rate Limit Threshold',
          desc: 'Pathao Courier API call usage reached 82% of monthly quota.',
          impact: 'Quota Upgrade Advised'
        }
      ],
      forecast: { metric: 'System Uptime & Health Index', val: '99.99%', trend: 'All Nodes Healthy' },
      recommendedActions: [
        { label: 'Upgrade Pathao API Plan', action: 'Plan Upgraded' },
        { label: 'Download System Security Audit Log', action: 'Log Exported' }
      ]
    }
  };

  const currentContext = contextData[activeTab] || contextData.reports;

  // Initialize contextual message when tab changes or drawer opens
  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          sender: 'ai',
          text: `Greetings! I am Commerce OS AI Assistant. I am active on **${currentContext.moduleTitle}**. ${currentContext.contextSummary}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: currentContext.smartSuggestions
        }
      ]);
    }
  }, [isOpen, activeTab]);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `Analyzing live database node for "${query}" in **${currentContext.moduleTitle}**... \n\n*Result:* Executed automated neural reasoning query across Commerce OS database. All parameter conditions verified.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md sm:max-w-lg bg-zinc-950/95 backdrop-blur-xl border-l border-zinc-800 shadow-2xl flex flex-col transition-all duration-300 animate-slideLeft">
      {/* DRAWER HEADER */}
      <div className="p-4 sm:p-5 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-900/90">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 animate-pulse">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-serif font-bold text-sm text-zinc-100">Commerce OS Omnipresent AI</h2>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Context-Aware
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-mono">
              Active Context: <span className="text-indigo-400 font-bold">{currentContext.moduleTitle}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* DRAWER BODY: SCROLLABLE SECTIONS */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 scrollbar-thin">
        {/* 1. FORECAST & PREDICTIVE METRIC WIDGET */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-zinc-900 to-zinc-900 border border-indigo-500/30 space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-indigo-300 font-bold flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" /> Realtime AI Forecast
            </span>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              98.4% Confidence
            </span>
          </div>
          <div className="flex justify-between items-end pt-1">
            <div>
              <span className="text-[10px] text-zinc-400 block">{currentContext.forecast.metric}</span>
              <span className="text-xl font-mono font-bold text-zinc-100">{currentContext.forecast.val}</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">{currentContext.forecast.trend}</span>
          </div>
        </div>

        {/* 2. PROACTIVE BUSINESS INSIGHTS */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-serif font-bold text-zinc-200 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> Proactive AI Business Insights
            </span>
            <span className="text-[10px] font-mono text-zinc-500">Auto-detected</span>
          </div>

          {currentContext.insights.map((ins) => (
            <div
              key={ins.id}
              className={`p-3.5 rounded-xl border text-xs font-mono space-y-1.5 transition-all ${
                ins.isWarning
                  ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                  : 'bg-zinc-900/90 border-zinc-800 text-zinc-300 hover:border-indigo-500/40'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-100">{ins.title}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {ins.impact}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">{ins.desc}</p>
            </div>
          ))}
        </div>

        {/* 3. RECOMMENDED ONE-CLICK ACTIONS */}
        <div className="space-y-3">
          <span className="text-xs font-serif font-bold text-zinc-200 block">
            AI Recommended One-Click Execution
          </span>
          <div className="grid grid-cols-1 gap-2">
            {currentContext.recommendedActions.map((act, i) => (
              <button
                key={i}
                onClick={() => alert(`AI Action Executed: "${act.label}" -> Status: ${act.action}`)}
                className="p-3 rounded-xl bg-zinc-900 hover:bg-indigo-600 border border-zinc-800 hover:border-indigo-500 text-zinc-200 hover:text-white text-xs font-mono flex justify-between items-center transition-all group"
              >
                <span className="font-medium">{act.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>

        {/* 4. CONTEXT-AWARE AI CHAT THREAD */}
        <div className="space-y-3 pt-2 border-t border-zinc-800">
          <span className="text-xs font-serif font-bold text-zinc-200 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Interactive Context Assistant
          </span>

          <div className="space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[90%] text-xs leading-relaxed font-sans space-y-2 ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-bl-none font-mono text-[11px]'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.actions && (
                    <div className="pt-2 space-y-1.5 border-t border-zinc-800/60">
                      <span className="text-[10px] text-zinc-400 block font-bold">Smart Prompt Suggestions:</span>
                      {m.actions.map((act, aiIdx) => (
                        <button
                          key={aiIdx}
                          onClick={() => handleSendMessage(act)}
                          className="block w-full text-left p-2 rounded-lg bg-zinc-950 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] transition-all"
                        >
                          ⚡ {act}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[9px] font-mono text-zinc-500 mt-1">{m.time}</span>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center space-x-2 p-3 rounded-xl bg-zinc-900 text-cyan-300 font-mono text-xs border border-cyan-500/30 animate-pulse">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Commerce AI is reasoning across database node...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CHAT INPUT BAR */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-900/90">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={`Ask AI anything about ${currentContext.moduleTitle}...`}
            className="flex-1 p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim()}
            className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
