import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  SlidersHorizontal, 
  MoreVertical, 
  Edit3, 
  Eye, 
  Trash2, 
  Tag, 
  Layers, 
  Barcode, 
  DollarSign, 
  Image as ImageIcon, 
  Globe, 
  Sparkles, 
  UploadCloud, 
  Download, 
  Warehouse, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  ArrowUpDown, 
  FileSpreadsheet, 
  Copy, 
  QrCode, 
  Zap, 
  ShieldCheck, 
  X,
  Check,
  RefreshCw
} from 'lucide-react';

interface ProductManagementProps {
  darkMode: boolean;
}

export const ProductManagementSection: React.FC<ProductManagementProps> = ({ darkMode }) => {
  const [activeSubTab, setActiveSubTab] = useState<
    'list' | 'details' | 'create' | 'categories' | 'variants' | 'pricing' | 'images' | 'seo' | 'ai' | 'bulk' | 'stock'
  >('list');

  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [generatedAiDesc, setGeneratedAiDesc] = useState('');

  // Sample Products Data
  const [products, setProducts] = useState([
    {
      id: 'PROD-001',
      sku: 'SKU-KNT-001',
      name: 'Royal Maroon Pure Katan Silk Saree',
      category: 'Katan Silk',
      brand: 'Benaroshi Polli Heritage',
      price: 125000,
      wholesalePrice: 95000,
      stock: 4,
      warehouse: 'Mirpur Flagship',
      status: 'Low Stock',
      barcode: '8901234567890',
      variantsCount: 3,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80',
      seoTitle: 'Royal Maroon Pure Katan Silk Saree - Benaroshi Polli',
      seoDescription: 'Handwoven in Mirpur with 24k gold zari embroideries. Perfect for regal bridal occasions.'
    },
    {
      id: 'PROD-002',
      sku: 'SKU-ZRD-088',
      name: 'Gold Zardozi Tissue Silk Bridal Saree',
      category: 'Zardozi Silk',
      brand: 'Royal Bridal Atelier',
      price: 185000,
      wholesalePrice: 142000,
      stock: 2,
      warehouse: 'Dhanmondi Vault',
      status: 'Critical',
      barcode: '8901234567891',
      variantsCount: 2,
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&auto=format&fit=crop&q=80',
      seoTitle: 'Gold Zardozi Tissue Silk Bridal Saree | Designer Wear',
      seoDescription: 'Intricate zardozi embroidery over fine tissue silk weave.'
    },
    {
      id: 'PROD-003',
      sku: 'SKU-JMD-104',
      name: 'Antique White Jamdani Handloom Saree',
      category: 'Jamdani Handloom',
      brand: 'Tangail Guild Artisans',
      price: 68000,
      wholesalePrice: 51000,
      stock: 12,
      warehouse: 'Tangail Hub',
      status: 'In Stock',
      barcode: '8901234567892',
      variantsCount: 4,
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&auto=format&fit=crop&q=80',
      seoTitle: 'Antique White Jamdani Handloom Saree - Fine Muslin Weave',
      seoDescription: 'Authentic 200-count cotton muslin jamdani handwoven by master weavers.'
    },
    {
      id: 'PROD-004',
      sku: 'SKU-SLK-302',
      name: 'Crimson Red Raw Silk Lehenga Brocade',
      category: 'Raw Silk',
      brand: 'Benaroshi Polli Heritage',
      price: 145000,
      wholesalePrice: 110000,
      stock: 8,
      warehouse: 'Mirpur Flagship',
      status: 'In Stock',
      barcode: '8901234567893',
      variantsCount: 5,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop&q=80',
      seoTitle: 'Crimson Red Raw Silk Lehenga Brocade | Bridal Collection',
      seoDescription: 'Heavy brocade raw silk lehenga set with metallic zari borders.'
    },
  ]);

  // Categories Data
  const categories = [
    { name: 'Katan Silk', count: 142, icon: Tag, description: 'Traditional heavy gold zari woven sarees' },
    { name: 'Zardozi Silk', count: 88, icon: Sparkles, description: '3D metallic wire and beadwork embellishments' },
    { name: 'Jamdani Handloom', count: 215, icon: Layers, description: 'Geometric motif fine muslin weaving' },
    { name: 'Raw Silk', count: 64, icon: Package, description: 'Textured natural silk threads for dupattas & lehengas' },
  ];

  // Form State for Product Creation
  const [newProduct, setNewProduct] = useState({
    title: '',
    sku: 'SKU-' + Math.floor(100000 + Math.random() * 900000),
    category: 'Katan Silk',
    brand: 'Benaroshi Polli Heritage',
    retailPrice: '',
    wholesalePrice: '',
    stock: '',
    barcode: '890' + Math.floor(1000000000 + Math.random() * 9000000000),
    description: '',
    seoTitle: '',
    seoDescription: '',
    variants: [
      { color: 'Crimson Red', size: 'Standard (6.5 Yards)', price: 125000, stock: 5 },
      { color: 'Royal Maroon', size: 'Standard (6.5 Yards)', price: 125000, stock: 2 }
    ]
  });

  const handleAiCopywriter = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setGeneratedAiDesc(
        `Exquisitely handwoven in the historic looms of Mirpur, this ${newProduct.category || 'Katan Silk'} masterpiece features pure silk spools intertwined with high-karat metallic zari wire. Showcasing traditional paisley and floral motifs, this bridal ensemble embodies timeless elegance, lightweight drape, and rich heritage craftsmanship.`
      );
      setNewProduct(prev => ({
        ...prev,
        description: `Exquisitely handwoven in the historic looms of Mirpur, this ${newProduct.category || 'Katan Silk'} masterpiece features pure silk spools intertwined with high-karat metallic zari wire. Showcasing traditional paisley and floral motifs, this bridal ensemble embodies timeless elegance, lightweight drape, and rich heritage craftsmanship.`
      }));
      setAiGenerating(false);
    }, 1200);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategoryFilter === 'All' || p.category === selectedCategoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Module Header */}
      <div className={`p-6 sm:p-8 rounded-2xl border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${
        darkMode ? 'bg-zinc-900 border-zinc-800 ring-1 ring-white/5' : 'bg-white border-[#E5DEC9]'
      }`}>
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Enterprise Product Architecture
            </span>
            <span className="text-xs text-zinc-500">• 509 Active SKUs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-100 tracking-tight">
            Product Management System
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Complete inventory cataloging, multi-tier pricing, barcode matrix, variant manager, and AI copywriter.
          </p>
        </div>

        {/* Global Module Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setActiveSubTab('create')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Product</span>
          </button>
          <button
            onClick={() => setActiveSubTab('ai')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-indigo-300 border border-zinc-700 text-xs font-medium transition-all"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI Assistant</span>
          </button>
          <button
            onClick={() => setActiveSubTab('bulk')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-medium transition-all"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Bulk Import / Export</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-zinc-800 text-xs font-medium scrollbar-none">
        {[
          { id: 'list', label: 'Product List', icon: Package },
          { id: 'create', label: 'Create Product', icon: Plus },
          { id: 'categories', label: 'Categories & Brands', icon: Tag },
          { id: 'variants', label: 'Variants & Barcodes', icon: Barcode },
          { id: 'pricing', label: 'Multi-Tier Pricing', icon: DollarSign },
          { id: 'images', label: 'Media Gallery', icon: ImageIcon },
          { id: 'seo', label: 'SEO & Social Meta', icon: Globe },
          { id: 'ai', label: 'AI Product Assistant', icon: Sparkles },
          { id: 'bulk', label: 'Bulk Import/Export', icon: UploadCloud },
          { id: 'stock', label: 'Stock Matrix Summary', icon: Warehouse },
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

      {/* SUB-VIEW 1: PRODUCT LIST */}
      {activeSubTab === 'list' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row justify-between items-center gap-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, Saree Name, Barcode..."
                className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-zinc-400">Category:</span>
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                >
                  <option value="All">All Categories</option>
                  <option value="Katan Silk">Katan Silk</option>
                  <option value="Zardozi Silk">Zardozi Silk</option>
                  <option value="Jamdani Handloom">Jamdani Handloom</option>
                  <option value="Raw Silk">Raw Silk</option>
                </select>
              </div>

              <span className="text-xs text-zinc-500 font-mono">
                {filteredProducts.length} Products
              </span>
            </div>
          </div>

          {/* Products Table */}
          <div className={`rounded-2xl border overflow-hidden ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="bg-zinc-950/80 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Product / SKU</th>
                    <th className="p-4">Category & Brand</th>
                    <th className="p-4">Retail Price</th>
                    <th className="p-4">Wholesale Price</th>
                    <th className="p-4">Stock & Warehouse</th>
                    <th className="p-4">Barcode</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-12 h-12 rounded-lg object-cover border border-zinc-700/80 flex-shrink-0"
                          />
                          <div>
                            <span className="font-semibold text-zinc-100 block text-xs leading-snug">
                              {product.name}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-500 block">
                              {product.sku} • {product.variantsCount} Variants
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="font-medium text-zinc-200 block">{product.category}</span>
                        <span className="text-[10px] text-zinc-500 block">{product.brand}</span>
                      </td>

                      <td className="p-4 font-mono font-bold text-zinc-100">
                        ৳ {product.price.toLocaleString()}
                      </td>

                      <td className="p-4 font-mono text-emerald-400 font-semibold">
                        ৳ {product.wholesalePrice.toLocaleString()}
                      </td>

                      <td className="p-4">
                        <div className="space-y-1">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                            product.status === 'In Stock'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : product.status === 'Low Stock'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}>
                            {product.stock} units ({product.status})
                          </span>
                          <span className="text-[10px] text-zinc-500 block font-mono">
                            {product.warehouse}
                          </span>
                        </div>
                      </td>

                      <td className="p-4 font-mono text-[11px] text-zinc-400">
                        <div className="flex items-center space-x-1.5">
                          <Barcode className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{product.barcode}</span>
                        </div>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => {
                              setSelectedProduct(product);
                              setActiveSubTab('details');
                            }}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                            title="View Full Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setActiveSubTab('create')}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-indigo-400 transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: PRODUCT DETAILS */}
      {activeSubTab === 'details' && (
        <div className="space-y-6">
          <button
            onClick={() => setActiveSubTab('list')}
            className="text-xs text-indigo-400 hover:underline flex items-center space-x-1 font-medium"
          >
            <span>← Back to Product List</span>
          </button>

          {selectedProduct ? (
            <div className={`p-6 sm:p-8 rounded-2xl border space-y-8 ${
              darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
            }`}>
              {/* Product Header */}
              <div className="flex flex-col lg:flex-row justify-between items-start gap-6 border-b border-zinc-800 pb-6">
                <div className="flex items-start space-x-4">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="w-24 h-24 rounded-xl object-cover border border-zinc-700/80 shadow-md flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {selectedProduct.sku}
                      </span>
                      <span className="text-xs text-zinc-500">• {selectedProduct.category}</span>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-zinc-100">{selectedProduct.name}</h2>
                    <p className="text-xs text-zinc-400">Brand: {selectedProduct.brand}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right pr-4 border-r border-zinc-800">
                    <span className="text-[10px] text-zinc-500 font-mono block">RETAIL PRICE</span>
                    <span className="text-xl font-mono font-bold text-zinc-100">৳ {selectedProduct.price.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 font-mono block">WHOLESALE</span>
                    <span className="text-xl font-mono font-bold text-emerald-400">৳ {selectedProduct.wholesalePrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">Loom & Weave Specifications</h3>
                  <ul className="text-xs text-zinc-300 space-y-1">
                    <li>Yarn Count: <strong className="text-zinc-100">80/100 Pure Mulberry Silk</strong></li>
                    <li>Zari Karat: <strong className="text-zinc-100">24K Electroplated Metallic Wire</strong></li>
                    <li>Loom Type: <strong className="text-zinc-100">Mirpur Handloom Pit Loom #04</strong></li>
                    <li>Weave Duration: <strong className="text-zinc-100">45 Days per Unit</strong></li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">Inventory & Barcode</h3>
                  <ul className="text-xs text-zinc-300 space-y-1">
                    <li>Barcode (EAN-13): <strong className="text-zinc-100 font-mono">{selectedProduct.barcode}</strong></li>
                    <li>Primary Warehouse: <strong className="text-zinc-100">{selectedProduct.warehouse}</strong></li>
                    <li>Safety Stock Reorder Level: <strong className="text-amber-400 font-bold">5 Units</strong></li>
                    <li>Current Available Stock: <strong className="text-emerald-400 font-bold">{selectedProduct.stock} Units</strong></li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">SEO & Metadata</h3>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-indigo-400">{selectedProduct.seoTitle}</p>
                    <p className="text-zinc-400 text-[11px] line-clamp-2">{selectedProduct.seoDescription}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-2xl border text-center text-zinc-400">
              Select a product from the Product List to inspect deep specifications.
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 3: PRODUCT CREATE / EDIT FORM */}
      {activeSubTab === 'create' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Create New Handloom Product</h2>
              <p className="text-xs text-zinc-400">Add a new SKU into the Benaroshi Polli enterprise inventory ledger.</p>
            </div>
            <span className="font-mono text-xs text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-xl border border-indigo-500/20 font-bold">
              Auto SKU: {newProduct.sku}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 8 Cols: Main Form Inputs */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Product Title</label>
                <input
                  type="text"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  placeholder="e.g. Royal Maroon Pure Katan Silk Saree"
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Katan Silk">Katan Silk</option>
                    <option value="Zardozi Silk">Zardozi Silk</option>
                    <option value="Jamdani Handloom">Jamdani Handloom</option>
                    <option value="Raw Silk">Raw Silk</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Brand Atelier</label>
                  <input
                    type="text"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Description & AI Generator */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-zinc-300">Product Craft Description</label>
                  <button
                    type="button"
                    onClick={handleAiCopywriter}
                    disabled={aiGenerating}
                    className="flex items-center space-x-1.5 text-[11px] text-indigo-400 hover:text-indigo-300 font-medium"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{aiGenerating ? 'Generating via Katan AI...' : 'Auto-Generate AI Copy'}</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Describe thread count, zari embroidery, loom origin, and occasion guidelines..."
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              {/* Pricing Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800/80">
                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">Retail Price (৳)</label>
                  <input
                    type="number"
                    value={newProduct.retailPrice}
                    onChange={(e) => setNewProduct({ ...newProduct, retailPrice: e.target.value })}
                    placeholder="125000"
                    className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">Wholesale Price (৳)</label>
                  <input
                    type="number"
                    value={newProduct.wholesalePrice}
                    onChange={(e) => setNewProduct({ ...newProduct, wholesalePrice: e.target.value })}
                    placeholder="95000"
                    className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    placeholder="10"
                    className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Image Dropzone & Barcode Preview */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-center space-y-3">
                <span className="text-xs font-semibold text-zinc-300 block">Product High-Res Image Upload</span>
                <div className="p-6 border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 rounded-xl cursor-pointer transition-all space-y-2">
                  <UploadCloud className="w-8 h-8 text-indigo-400 mx-auto" />
                  <p className="text-xs text-zinc-400">Drag & drop weave image file here or click to browse</p>
                  <span className="text-[10px] text-zinc-500 block">PNG, JPG, WEBP up to 20MB</span>
                </div>
              </div>

              {/* Barcode Tag Card */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Generated Barcode</span>
                  <span className="font-mono text-[10px] text-indigo-400">EAN-13</span>
                </div>
                <div className="bg-white p-3 rounded-lg text-center font-mono text-black font-bold tracking-widest text-sm shadow-inner">
                  ||||| ||| |||||| |||| ||
                  <span className="block text-[10px] mt-1 font-sans">{newProduct.barcode}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  alert('New Handloom Product Successfully Saved to Inventory!');
                  setActiveSubTab('list');
                }}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Save Product to Catalog</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: CATEGORIES & BRANDS */}
      {activeSubTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Categories Card */}
          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <h3 className="font-serif font-bold text-base text-zinc-100 flex items-center space-x-2">
              <Tag className="w-4 h-4 text-indigo-400" />
              <span>Weaving Categories Matrix</span>
            </h3>

            <div className="space-y-3">
              {categories.map((cat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-zinc-100">{cat.name}</h4>
                    <p className="text-[11px] text-zinc-400">{cat.description}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {cat.count} SKUs
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Brands Atelier Card */}
          <div className={`p-6 rounded-2xl border space-y-4 ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
          }`}>
            <h3 className="font-serif font-bold text-base text-zinc-100 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Registered Craft Ateliers & Brands</span>
            </h3>

            <div className="space-y-3">
              {[
                { name: 'Benaroshi Polli Heritage', items: 310, location: 'Mirpur Weaving Sector' },
                { name: 'Tangail Guild Artisans', items: 120, location: 'Tangail Handloom Hub' },
                { name: 'Royal Bridal Atelier', items: 79, location: 'Dhanmondi Vault' },
              ].map((brand, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-zinc-100">{brand.name}</h4>
                    <p className="text-[11px] text-zinc-400">{brand.location}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {brand.items} Products
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 5: VARIANTS & BARCODES */}
      {activeSubTab === 'variants' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Barcode & Variant Generator</h2>
              <p className="text-xs text-zinc-400">Print Code-128 barcode labels and generate color/length variants.</p>
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              <QrCode className="w-4 h-4" />
              <span>Batch Print Barcode Labels</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-3">
                <div className="flex items-center space-x-3">
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-zinc-100 line-clamp-1">{p.name}</h4>
                    <span className="font-mono text-[10px] text-zinc-500">{p.sku}</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-lg text-center text-black font-mono font-bold text-xs tracking-wider">
                  |||||| ||||| ||||||| |||
                  <span className="block text-[10px] mt-1 font-sans">{p.barcode}</span>
                </div>

                <div className="flex justify-between items-center text-[11px] text-zinc-400 pt-1">
                  <span>Stock: <strong>{p.stock} units</strong></span>
                  <button className="text-indigo-400 hover:underline">Print Tag</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 6: MULTI-TIER PRICING */}
      {activeSubTab === 'pricing' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Multi-Tier Pricing Ledger</h2>
            <p className="text-xs text-zinc-400">Configure retail, wholesale, VIP bridal, and export tariff pricing.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 border-b border-zinc-800 text-[11px] font-mono text-zinc-400 uppercase">
                <tr>
                  <th className="p-4">SKU / Product</th>
                  <th className="p-4">Standard Retail</th>
                  <th className="p-4">Wholesale Guild</th>
                  <th className="p-4">VIP Bridal Tier</th>
                  <th className="p-4">Margin Yield</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-800/30">
                    <td className="p-4 font-semibold text-zinc-100">{p.name}</td>
                    <td className="p-4 font-mono font-bold text-zinc-100">৳ {p.price.toLocaleString()}</td>
                    <td className="p-4 font-mono text-emerald-400 font-bold">৳ {p.wholesalePrice.toLocaleString()}</td>
                    <td className="p-4 font-mono text-amber-400 font-bold">৳ {(p.price * 0.9).toLocaleString()}</td>
                    <td className="p-4 font-mono text-indigo-400 font-bold">+29.4%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-VIEW 7: MEDIA GALLERY */}
      {activeSubTab === 'images' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-serif font-bold text-zinc-100">Handloom Product Media Vault</h2>
            <button className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
              Upload New High-Res Photography
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {products.map((p) => (
              <div key={p.id} className="group relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-2 text-xs">
                  <span className="font-semibold text-zinc-200 block truncate">{p.name}</span>
                  <span className="text-[10px] text-zinc-500 font-mono">{p.sku}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 8: SEO & SOCIAL META */}
      {activeSubTab === 'seo' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Search Engine & OpenGraph Metadata</h2>
            <p className="text-xs text-zinc-400">Live preview of Google SERP snippet for bridal search queries.</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
            <div className="text-xs text-emerald-400 font-mono">https://benaroshipolli.com/products/royal-maroon-katan</div>
            <h3 className="text-base font-bold text-blue-400 hover:underline cursor-pointer">
              Royal Maroon Pure Katan Silk Saree - Benaroshi Polli Heritage
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">
              Handwoven in Mirpur with 24k gold zari embroideries. Authentic bridal collection with certified weaver serial tags. Free worldwide shipping.
            </p>
          </div>
        </div>
      )}

      {/* SUB-VIEW 9: AI PRODUCT ASSISTANT */}
      {activeSubTab === 'ai' && (
        <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-zinc-100">Katan AI Product Copilot</h2>
              <p className="text-xs text-zinc-400">Automated craft copywriter, fabric tagger, and price sensitivity model.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
              <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider font-mono">Generate Craft Story</h3>
              <input
                type="text"
                placeholder="Product title (e.g. Muslin Jamdani 200 Count)"
                className="w-full px-3 py-2 rounded-xl text-xs bg-zinc-900 border border-zinc-800 text-zinc-100 focus:outline-none"
              />
              <button
                onClick={handleAiCopywriter}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
              >
                {aiGenerating ? 'Writing Story...' : 'Generate AI Story & SEO Tags'}
              </button>
            </div>

            <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
              <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider font-mono">AI Output Preview</h3>
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                {generatedAiDesc || 'Click "Generate AI Story" to produce high-converting craft descriptions tailored for luxury bridal clients.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 10: BULK IMPORT & EXPORT */}
      {activeSubTab === 'bulk' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Bulk Product Import & Export</h2>
            <p className="text-xs text-zinc-400">Synchronize thousand-SKU catalogs via Excel / CSV format.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 text-center space-y-3">
              <UploadCloud className="w-10 h-10 text-indigo-400 mx-auto" />
              <h3 className="text-xs font-bold text-zinc-200">Import CSV Catalog</h3>
              <p className="text-[11px] text-zinc-400">Drag your CSV product file here to validate and batch upload.</p>
              <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
                Browse File
              </button>
            </div>

            <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 text-center space-y-3">
              <Download className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-xs font-bold text-zinc-200">Export Inventory Data</h3>
              <p className="text-[11px] text-zinc-400">Export all 509 active product records with full pricing and barcode tags.</p>
              <button className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                Download Full Ledger (.XLSX)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 11: STOCK MATRIX SUMMARY */}
      {activeSubTab === 'stock' && (
        <div className={`p-6 rounded-2xl border space-y-6 ${
          darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E5DEC9]'
        }`}>
          <div>
            <h2 className="text-lg font-serif font-bold text-zinc-100">Warehouse Stock Distribution Matrix</h2>
            <p className="text-xs text-zinc-400">Real-time inventory distribution across regional showroom vaults.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-300">Mirpur Flagship Showroom</h3>
              <div className="text-xl font-mono font-bold text-indigo-400">842 Units</div>
              <p className="text-[10px] text-zinc-500">Valuation: ৳ 11.2M</p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-300">Dhanmondi Bridal Vault</h3>
              <div className="text-xl font-mono font-bold text-emerald-400">380 Units</div>
              <p className="text-[10px] text-zinc-500">Valuation: ৳ 5.4M</p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <h3 className="text-xs font-bold text-zinc-300">Tangail Guild Central Hub</h3>
              <div className="text-xl font-mono font-bold text-amber-400">198 Units</div>
              <p className="text-[10px] text-zinc-500">Valuation: ৳ 1.85M</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
