import React, { useState } from 'react';
import {
  Sparkles,
  Megaphone,
  Image as ImageIcon,
  Video,
  Layout,
  Search,
  PenTool,
  Facebook,
  Globe,
  Instagram,
  Video as TikTokIcon,
  BarChart3,
  TrendingUp,
  Target,
  MapPin,
  Bot,
  Zap,
  Play,
  Copy,
  Check,
  RefreshCw,
  Send,
  Sliders,
  Maximize2,
  Cpu,
  Layers,
  Flame,
  Eye,
  Radio,
  Share2,
  Award,
  Compass,
  DollarSign,
  ArrowUpRight,
  ShieldAlert,
  ChevronRight,
  Download
} from 'lucide-react';

interface AiMarketingCenterSectionProps {
  darkMode: boolean;
}

export const AiMarketingCenterSection: React.FC<AiMarketingCenterSectionProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<
    | 'campaigns'
    | 'image_gen'
    | 'video_gen'
    | 'banner_gen'
    | 'seo'
    | 'writer'
    | 'facebook'
    | 'google'
    | 'instagram'
    | 'tiktok'
    | 'analytics'
    | 'roi'
    | 'competitors'
    | 'location'
    | 'assistant'
  >('campaigns');

  // AI Prompt State
  const [promptInput, setPromptInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);

  // Assistant Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    { sender: 'ai', text: 'Greeting Commander. Neural AI Marketing Assistant online. How shall we optimize your multi-channel campaign vector today?', time: '16:05:12' },
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleRunAi = (actionType: string) => {
    setIsGenerating(true);
    setGeneratedResult(null);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedResult(`AI Model [Neural-Omni v4.8] successfully synthesized strategy for: ${promptInput || actionType}`);
    }, 1200);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg = { sender: 'user' as const, text: chatInput, time: new Date().toLocaleTimeString() };
    setChatMessages((prev) => [...prev, newMsg]);
    const inputCopy = chatInput;
    setChatInput('');

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Neural Recommendation for "${inputCopy}": Increase TikTok video output by +45%, re-allocate ৳120,000 budget from underperforming static banners to high-intent Google Search Keywords in Mirpur & Gulshan regions. Projected CTR boost: +3.8%.`,
          time: new Date().toLocaleTimeString(),
        },
      ]);
    }, 900);
  };

  // Nav Items Array matching all 15 requirements
  const navTabs = [
    { id: 'campaigns', label: 'Campaign Manager', icon: Megaphone, badge: 'Active (6)' },
    { id: 'image_gen', label: 'AI Image Generator', icon: ImageIcon, badge: 'FLUX Gen' },
    { id: 'video_gen', label: 'AI Video Generator', icon: Video, badge: 'Sora 2.0' },
    { id: 'banner_gen', label: 'AI Banner Generator', icon: Layout, badge: 'Auto-Layout' },
    { id: 'seo', label: 'SEO Studio', icon: Search, badge: 'Rank #1' },
    { id: 'writer', label: 'Content Writer', icon: PenTool, badge: 'GPT-4o' },
    { id: 'facebook', label: 'Facebook Ads', icon: Facebook, badge: 'ROAS 4.8x' },
    { id: 'google', label: 'Google Ads', icon: Globe, badge: 'PMax' },
    { id: 'instagram', label: 'Instagram', icon: Instagram, badge: 'Reels' },
    { id: 'tiktok', label: 'TikTok', icon: TikTokIcon, badge: 'Viral AI' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: 'Realtime' },
    { id: 'roi', label: 'ROI Calculator', icon: TrendingUp, badge: '380%' },
    { id: 'competitors', label: 'Competitor Analysis', icon: Target, badge: 'AI Radar' },
    { id: 'location', label: 'Location Suggestion', icon: MapPin, badge: 'Geo-Target' },
    { id: 'assistant', label: 'AI Marketing Assistant', icon: Bot, badge: 'Online' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      {/* FUTURISTIC HEADER BANNER */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-zinc-950 via-purple-950/40 to-cyan-950/40 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
        {/* Glow grid background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                <Cpu className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                <span>CYBER-MARKETING MATRIX v5.0</span>
              </span>
              <span className="flex items-center space-x-1 text-[11px] font-mono text-emerald-400">
                <Radio className="w-3 h-3 animate-ping" />
                <span>NEURAL ENGINE ONLINE</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <span>AI Marketing Center</span>
              <Sparkles className="w-7 h-7 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            </h1>
            <p className="text-xs sm:text-sm text-cyan-100/70 max-w-2xl">
              Autonomous multi-channel ad orchestration, predictive ROI neural simulation, real-time competitor radar, and instant AI creative studio.
            </p>
          </div>

          {/* Quick HUD Metrics */}
          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-cyan-500/30 text-right backdrop-blur-md">
              <span className="text-[10px] text-zinc-400 block uppercase">Total Ad Reach</span>
              <span className="text-lg font-bold text-cyan-300">2.48M Imp</span>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-purple-500/30 text-right backdrop-blur-md">
              <span className="text-[10px] text-zinc-400 block uppercase">Blended ROAS</span>
              <span className="text-lg font-bold text-purple-300">4.82x</span>
            </div>
          </div>
        </div>
      </div>

      {/* FUTURISTIC 15-MODULE NAVIGATION STRIP */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-800">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl whitespace-nowrap text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] border border-cyan-400/50 scale-[1.02]'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-200' : 'text-zinc-400'}`} />
              <span>{tab.label}</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-black/30 text-cyan-200' : 'bg-zinc-800 text-zinc-500'}`}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* SECTION CONTENT DISPLAY */}

      {/* 1. CAMPAIGN MANAGER */}
      {activeTab === 'campaigns' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-cyan-400" />
                <span>Autonomous Cross-Channel Campaign Orchestrator</span>
              </h2>
              <p className="text-xs text-zinc-400">Manage live ad campaigns running concurrently across Facebook, Google, Instagram & TikTok.</p>
            </div>
            <button
              onClick={() => handleRunAi('Launch New AI Campaign')}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/30 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Auto-Generate Campaign</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Royal Jamdani Bridal Launch 2026', platform: 'Meta + Instagram', spend: '৳ 180,000', leads: 482, roas: '5.2x', status: 'Active' },
              { title: 'Tangail Handloom Silk Flash Sale', platform: 'TikTok Ads + Reels', spend: '৳ 95,000', leads: 890, roas: '4.1x', status: 'Active' },
              { title: 'Google Search - Saree Shop Near Me', platform: 'Google Ads (PMax)', spend: '৳ 120,000', leads: 340, roas: '4.9x', status: 'Active' },
            ].map((c, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-cyan-500/20 hover:border-cyan-500/50 transition-all space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">{c.status}</span>
                  <span className="text-[10px] text-zinc-400 font-mono">{c.platform}</span>
                </div>
                <h3 className="font-bold text-sm text-zinc-100">{c.title}</h3>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-2 border-t border-zinc-800">
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Spent</span>
                    <span className="text-zinc-200 font-bold">{c.spend}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Leads</span>
                    <span className="text-cyan-400 font-bold">{c.leads}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">ROAS</span>
                    <span className="text-purple-400 font-bold">{c.roas}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. AI IMAGE GENERATOR */}
      {activeTab === 'image_gen' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-purple-500/30 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-purple-400" />
              <span>AI High-Fashion Creative Image Synthesizer</span>
            </h2>
            <p className="text-xs text-zinc-400">Synthesize photorealistic luxury bridal saree models and ambient showroom product photos.</p>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Prompt: Ultra-photorealistic Bangladeshi bridal model wearing royal crimson Muslin Jamdani saree with gold zari embroidery, golden hour lighting, 8k cinematic resolution..."
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-zinc-950 border border-purple-500/40 text-xs text-zinc-100 focus:outline-none focus:border-purple-400"
              />
              <button
                onClick={() => handleRunAi('Synthesize Image')}
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Asset</span>
              </button>
            </div>

            {isGenerating && (
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs text-purple-300 font-mono animate-pulse flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
                <span>Synthesizing neural latent space pixels...</span>
              </div>
            )}

            {generatedResult && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-emerald-500/30 text-xs text-emerald-300 font-mono">
                {generatedResult}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. AI VIDEO GENERATOR */}
      {activeTab === 'video_gen' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Video className="w-5 h-5 text-cyan-400" />
              <span>AI Video Reel & Motion Generator (Sora / Kling Engine)</span>
            </h2>
            <p className="text-xs text-zinc-400">Generate 15-second vertical 4K video reels with voiceover and background music for TikTok & Instagram.</p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 block text-[10px]">Video Style</span>
                <span className="font-bold text-cyan-300">Cinematic Slow-Motion Saree Flow</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 block text-[10px]">Audio Track</span>
                <span className="font-bold text-purple-300">Ambient Classical Sitar & Lo-Fi Beats</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 block text-[10px]">Aspect Ratio</span>
                <span className="font-bold text-emerald-300">9:16 Vertical Reel (1080x1920)</span>
              </div>
            </div>

            <button
              onClick={() => handleRunAi('Synthesize 4K Video Reel')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/20"
            >
              Synthesize 15s Motion Video Reel
            </button>
          </div>
        </div>
      )}

      {/* 4. AI BANNER GENERATOR */}
      {activeTab === 'banner_gen' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Layout className="w-5 h-5 text-emerald-400" />
              <span>AI Multi-Size Promotional Banner Generator</span>
            </h2>
            <p className="text-xs text-zinc-400">Automatically format promotional banners into Web Hero, Facebook Cover, Square Post, and Google Display sizes.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {['1200x628 (FB Ad)', '1080x1080 (Insta Square)', '1600x600 (Web Hero)', '300x600 (Google Skyscraper)'].map((size, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-center space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400">{size}</span>
                <div className="h-20 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] text-zinc-500 font-mono">
                  Auto-Layout Render
                </div>
                <button
                  onClick={() => handleRunAi(`Download Banner ${size}`)}
                  className="w-full py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] font-mono"
                >
                  Export PNG
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. SEO STUDIO */}
      {activeTab === 'seo' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" />
              <span>Autonomous SEO Keyword & Content Ranking Studio</span>
            </h2>
            <p className="text-xs text-zinc-400">Analyze high-volume search terms across Dhaka, Chittagong, and international diaspora markets.</p>
          </div>

          <div className="space-y-3">
            {[
              { keyword: 'Original Katan Saree Price in Bangladesh', volume: '48.5K/mo', difficulty: 'Medium (42)', intent: 'Commercial Transactional' },
              { keyword: 'Mirpur Benaroshi Polli Shop Address', volume: '32.1K/mo', difficulty: 'Low (22)', intent: 'Local Intent' },
              { keyword: 'Bridal Saree Price BD 2026', volume: '64.0K/mo', difficulty: 'High (68)', intent: 'Transactional' },
            ].map((k, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center text-xs font-mono">
                <div>
                  <span className="font-bold text-zinc-100 text-sm block">{k.keyword}</span>
                  <span className="text-[10px] text-zinc-500">{k.intent}</span>
                </div>
                <div className="flex gap-4 text-right">
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Search Vol</span>
                    <span className="text-indigo-300 font-bold">{k.volume}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Difficulty</span>
                    <span className="text-amber-400 font-bold">{k.difficulty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CONTENT WRITER */}
      {activeTab === 'writer' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <PenTool className="w-5 h-5 text-rose-400" />
              <span>AI Copywriter & Social Caption Generator</span>
            </h2>
            <p className="text-xs text-zinc-400">Generate bilingual Bangla & English sales copy, hashtags, and storytelling captions.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
            <textarea
              rows={3}
              placeholder="Describe product or topic e.g. Royal Gold Thread Bridal Saree collection with 20% Eid discount..."
              className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100 focus:outline-none"
            />
            <button
              onClick={() => handleRunAi('Generate Sales Copy')}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
            >
              Generate Copywriting Options
            </button>
          </div>
        </div>
      )}

      {/* 7. FACEBOOK ADS */}
      {activeTab === 'facebook' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-blue-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Facebook className="w-5 h-5 text-blue-400" />
              <span>Facebook Ads Manager & Pixel Telemetry</span>
            </h2>
            <p className="text-xs text-zinc-400">Real-time CAPI event tracking, Lookalike Audience 1%, and automated bid capping.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">CPA (Cost per Acquisition)</span>
              <span className="text-lg font-bold text-emerald-400">৳ 240 / Sale</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">FB Pixel Active Events</span>
              <span className="text-lg font-bold text-blue-400">14,820 Events</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Target Audience</span>
              <span className="text-lg font-bold text-purple-300">BD Women 22-45 Bridal</span>
            </div>
          </div>
        </div>
      )}

      {/* 8. GOOGLE ADS */}
      {activeTab === 'google' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Globe className="w-5 h-5 text-amber-400" />
              <span>Google Ads Performance Max & Search Engine Marketing</span>
            </h2>
            <p className="text-xs text-zinc-400">High-intent keyword auction monitoring, Google Shopping feeds, and YouTube TrueView ads.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span>Google Search CTR:</span>
              <span className="text-amber-400 font-bold">8.42% (Top 5% Industry Benchmark)</span>
            </div>
            <div className="flex justify-between">
              <span>Quality Score Average:</span>
              <span className="text-emerald-400 font-bold">9 / 10</span>
            </div>
          </div>
        </div>
      )}

      {/* 9. INSTAGRAM */}
      {activeTab === 'instagram' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-pink-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Instagram className="w-5 h-5 text-pink-400" />
              <span>Instagram Aesthetic Studio & DM Automation Bot</span>
            </h2>
            <p className="text-xs text-zinc-400">Automated price inquiry replies via Instagram Graph API & grid preview planner.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono space-y-2">
            <span className="text-pink-400 font-bold">Auto-DM Trigger: "Send Price" -&gt; Instant Catalog PDF Link Sent</span>
            <p className="text-zinc-400">Monthly DM Inquiries Converted: 1,240 Orders</p>
          </div>
        </div>
      )}

      {/* 10. TIKTOK */}
      {activeTab === 'tiktok' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <TikTokIcon className="w-5 h-5 text-cyan-400" />
              <span>TikTok Spark Ads & Viral Sound Predictor</span>
            </h2>
            <p className="text-xs text-zinc-400">Predict trending audio tracks and auto-hook video structures for Gen-Z reach.</p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono space-y-1">
            <span className="text-cyan-400 font-bold">Top Viral Reel Hook: "How Real Handloom Katan Saree is Weaved"</span>
            <p className="text-zinc-400">Organic Views: 1.8M • Engagement Rate: 12.4%</p>
          </div>
        </div>
      )}

      {/* 11. ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
              <span>Real-Time Multi-Touch Attribution Analytics</span>
            </h2>
            <p className="text-xs text-zinc-400">Track full customer journey from first ad impression to in-store POS purchase.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Blended Conversion Rate</span>
              <strong className="text-lg text-emerald-400">3.85%</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Customer Lifetime Value (LTV)</span>
              <strong className="text-lg text-indigo-300">৳ 48,500</strong>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
              <span className="text-zinc-500 block text-[10px]">Average Order Value (AOV)</span>
              <strong className="text-lg text-purple-300">৳ 18,200</strong>
            </div>
          </div>
        </div>
      )}

      {/* 12. ROI */}
      {activeTab === 'roi' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>Predictive Ad Spend ROI Simulator</span>
            </h2>
            <p className="text-xs text-zinc-400">Simulate revenue outcome when adjusting marketing budget allocations.</p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-zinc-300">Projected Monthly Ad Spend:</span>
              <span className="text-cyan-400 font-bold text-sm">৳ 500,000</span>
            </div>
            <div className="flex justify-between items-center text-emerald-400 font-bold text-base pt-2 border-t border-zinc-800">
              <span>Estimated Sales Return (380% Net Return):</span>
              <span>৳ 2,400,000 Revenue</span>
            </div>
          </div>
        </div>
      )}

      {/* 13. COMPETITOR ANALYSIS */}
      {activeTab === 'competitors' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-400" />
              <span>AI Competitor Ad Radar & Price Monitoring</span>
            </h2>
            <p className="text-xs text-zinc-400">Scan competitor ad frequency, discount offers, and social sentiment in real-time.</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {[
              { competitor: 'Aarong Bridal Division', activeAds: 24, topHook: 'Festive Silk Discount 15%', thread: 'High Social Vol' },
              { competitor: 'Monipuri Handloom Heritage', activeAds: 12, topHook: 'Direct Artisan Weaving', thread: 'Medium Vol' },
            ].map((comp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-zinc-100 text-sm">{comp.competitor}</h4>
                  <span className="text-[10px] text-zinc-500">Top Hook: "{comp.topHook}"</span>
                </div>
                <div className="text-right">
                  <span className="text-purple-400 font-bold block">{comp.activeAds} Active Ads</span>
                  <span className="text-[10px] text-emerald-400">{comp.thread}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 14. LOCATION SUGGESTION */}
      {activeTab === 'location' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-400" />
              <span>Geographic AI High-Intent Location Targeting</span>
            </h2>
            <p className="text-xs text-zinc-400">Suggest optimal ad radius targeting based on affluent purchasing density.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            {[
              { location: 'Dhaka - Gulshan 2 & Banani', intentScore: '98/100', target: 'Bridal & Luxury Katan' },
              { location: 'Dhaka - Mirpur Benaroshi Polli', intentScore: '95/100', target: 'High In-Store Footfall' },
              { location: 'Chittagong - GEC Circle & Nasirabad', intentScore: '91/100', target: 'Wholesale Trade Orders' },
            ].map((loc, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                <span className="px-2 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-400 font-bold">{loc.intentScore} Intent</span>
                <h3 className="font-bold text-zinc-100">{loc.location}</h3>
                <p className="text-[10px] text-zinc-400">{loc.target}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 15. AI MARKETING ASSISTANT */}
      {activeTab === 'assistant' && (
        <div className="p-6 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                <Bot className="w-5 h-5 text-cyan-400" />
                <span>Autonomous AI Chief Marketing Officer Copilot</span>
              </h2>
              <p className="text-xs text-zinc-400">Ask strategic ad allocation questions, budget optimization, or creative feedback.</p>
            </div>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              GPT-4o Marketing Tuned
            </span>
          </div>

          {/* Chat Window */}
          <div className="h-64 overflow-y-auto p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 text-xs font-mono">
            {chatMessages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-xl ${
                    m.sender === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none'
                      : 'bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>
                  <span className="text-[9px] opacity-60 block text-right mt-1">{m.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask AI Copilot: e.g. How do I optimize my TikTok budget for maximum saree sales this week?"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              className="flex-1 px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={handleSendChat}
              className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/30 flex items-center space-x-1"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
