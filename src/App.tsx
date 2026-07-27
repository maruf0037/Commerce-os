import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SettingsSection } from './components/sections/SettingsSection';
import { ReportsCenterSection } from './components/sections/ReportsCenterSection';
import { AiMarketingCenterSection } from './components/sections/AiMarketingCenterSection';
import { InventoryManagementSection } from './components/sections/InventoryManagementSection';
import { StorefrontSection } from './components/sections/StorefrontSection';
import { AccountingSection } from './components/sections/AccountingSection';
import { PurchaseManagementSection } from './components/sections/PurchaseManagementSection';
import { ProductManagementSection } from './components/sections/ProductManagementSection';
import { ExecutiveDashboardSection } from './components/sections/ExecutiveDashboardSection';
import { OverviewSection } from './components/sections/OverviewSection';
import { ColorSection } from './components/sections/ColorSection';
import { TypographySection } from './components/sections/TypographySection';
import { SpacingSection } from './components/sections/SpacingSection';
import { ComponentsSection } from './components/sections/ComponentsSection';
import { NavigationSection } from './components/sections/NavigationSection';
import { PosSection } from './components/sections/PosSection';
import { TemplatesSection } from './components/sections/TemplatesSection';
import { AiSection } from './components/sections/AiSection';
import { GuidelinesSection } from './components/sections/GuidelinesSection';
import { ConstitutionSection } from './components/sections/ConstitutionSection';
import { CommandPaletteModal } from './components/sections/CommandPaletteModal';
import { AiEngineDrawer } from './components/ai/AiEngineDrawer';
import { FloatingAiButton } from './components/ai/FloatingAiButton';

export default function App() {
  const [activeTab, setActiveTab] = useState('settings');
  const [darkMode, setDarkMode] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);

  // Global Keyboard Shortcuts (⌘K for Search, ⌘J / Ctrl+J for AI Side Panel)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen(prev => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
        e.preventDefault();
        setAiPanelOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-indigo-900 selection:text-indigo-200 ${
      darkMode ? 'bg-[#09090b] text-zinc-100' : 'bg-[#FAF8F5] text-[#181716]'
    }`}>
      {/* Top Header Navigation */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenCommand={() => setCommandOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onToggleAi={() => setAiPanelOpen(prev => !prev)}
        aiOpen={aiPanelOpen}
      />

      {/* Main Body Layout */}
      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar Nav */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          darkMode={darkMode}
        />

        {/* Dynamic Section Content Stage */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'settings' && (
            <SettingsSection darkMode={darkMode} />
          )}
          {activeTab === 'reports' && (
            <ReportsCenterSection darkMode={darkMode} />
          )}
          {activeTab === 'aimarketing' && (
            <AiMarketingCenterSection darkMode={darkMode} />
          )}
          {activeTab === 'accounting' && (
            <AccountingSection darkMode={darkMode} />
          )}
          {activeTab === 'storefront' && (
            <StorefrontSection darkMode={darkMode} />
          )}
          {activeTab === 'inventory' && (
            <InventoryManagementSection darkMode={darkMode} />
          )}
          {activeTab === 'purchase' && (
            <PurchaseManagementSection darkMode={darkMode} />
          )}
          {activeTab === 'products' && (
            <ProductManagementSection darkMode={darkMode} />
          )}
          {activeTab === 'dashboard' && (
            <ExecutiveDashboardSection darkMode={darkMode} />
          )}
          {activeTab === 'overview' && (
            <OverviewSection darkMode={darkMode} onNavigate={setActiveTab} />
          )}
          {activeTab === 'colors' && (
            <ColorSection darkMode={darkMode} />
          )}
          {activeTab === 'typography' && (
            <TypographySection darkMode={darkMode} />
          )}
          {activeTab === 'spacing' && (
            <SpacingSection darkMode={darkMode} />
          )}
          {activeTab === 'components' && (
            <ComponentsSection darkMode={darkMode} />
          )}
          {activeTab === 'navigation' && (
            <NavigationSection darkMode={darkMode} onOpenCommand={() => setCommandOpen(true)} />
          )}
          {activeTab === 'pos' && (
            <PosSection darkMode={darkMode} />
          )}
          {activeTab === 'templates' && (
            <TemplatesSection darkMode={darkMode} />
          )}
          {activeTab === 'ai' && (
            <AiSection darkMode={darkMode} />
          )}
          {activeTab === 'guidelines' && (
            <GuidelinesSection darkMode={darkMode} />
          )}
          {activeTab === 'constitution' && (
            <ConstitutionSection darkMode={darkMode} />
          )}
        </main>
      </div>

      {/* Living Command Palette (⌘K) */}
      <CommandPaletteModal
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={setActiveTab}
        darkMode={darkMode}
      />

      {/* Omnipresent Floating AI Trigger Button */}
      <FloatingAiButton
        isOpen={aiPanelOpen}
        onClick={() => setAiPanelOpen(prev => !prev)}
        activeTab={activeTab}
      />

      {/* Context-Aware AI Side Panel Drawer */}
      <AiEngineDrawer
        isOpen={aiPanelOpen}
        onClose={() => setAiPanelOpen(false)}
        activeTab={activeTab}
        darkMode={darkMode}
      />
    </div>
  );
}
