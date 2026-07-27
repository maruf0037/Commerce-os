export interface ColorToken {
  name: string;
  hex: string;
  rgb: string;
  wcagLight: string;
  wcagDark: string;
  role: string;
  description: string;
}

export interface TypographyToken {
  level: string;
  size: string;
  lineHeight: string;
  weight: string;
  tracking: string;
  useCase: string;
  sample: string;
}

export interface SpacingToken {
  step: string;
  value: string;
  rem: string;
  useCase: string;
}

export const BRAND_IDENTITY = {
  name: "Commerce OS",
  tagline: "The Operating System for Benaroshi Polli & Luxury Heritage Retail",
  archetype: "Enterprise Heritage Precision",
  inspiration: "Apple + Stripe + Linear + Shopify + Notion + Framer + Figma + Oracle Fusion",
  targetUser: "Benaroshi Polli Business Owners, Master Weavers, Wholesale Traders, and Boutique Managers in Dhaka & Global Heritage Hubs",
  corePrinciples: [
    {
      title: "Tactile Heritage & Digital Precision",
      description: "Rooted in the rich texture of Bengali handloom silks (Katan, Jamdani, Organza), framed with hyper-refined pixel precision."
    },
    {
      title: "Zero-Latency Ergonomics",
      description: "Designed for rapid counter transactions, high-volume inventory scanning, and instant weaver commission ledger calculations."
    },
    {
      title: "Radical Visual Hierarchy",
      description: "Uncluttered surfaces with mathematical baseline rhythm, high contrast ratios (WCAG AAA), and non-distracting depth cues."
    },
    {
      title: "Context-Aware Density",
      description: "Tight 4px spatial rhythm for POS and high-density inventory grids; relaxed 8px spatial rhythm for executive analytics."
    }
  ]
};

export const COLOR_PALETTES: { category: string; tokens: ColorToken[] }[] = [
  {
    category: "Heritage Brand & Primary",
    tokens: [
      {
        name: "Heritage Crimson 900",
        hex: "#5C061C",
        rgb: "92, 6, 28",
        wcagLight: "14.2:1 (AAA)",
        wcagDark: "1.5:1",
        role: "Brand Primary (Light Mode)",
        description: "Inspired by deep bridal Benaroshi silk dye. Used for key interactive states, active indicators, and high-tier badges."
      },
      {
        name: "Heritage Crimson 600",
        hex: "#9E1235",
        rgb: "158, 18, 53",
        wcagLight: "7.1:1 (AAA)",
        wcagDark: "3.2:1",
        role: "Primary Hover & Focal Accent",
        description: "Dynamic hover state for primary action buttons and urgent notifications."
      },
      {
        name: "Artisanal Gold 500",
        hex: "#D4AF37",
        rgb: "212, 175, 55",
        wcagLight: "2.1:1 (Large text)",
        wcagDark: "10.4:1 (AAA)",
        role: "Zardozi Metallic Accent & Luxury Tier",
        description: "Replicates gold zari embroidery thread. Used for VIP client status, custom weave indicators, and premium tiers."
      },
      {
        name: "Royal Silk Indigo 800",
        hex: "#1A233D",
        rgb: "26, 35, 61",
        wcagLight: "13.8:1 (AAA)",
        wcagDark: "1.6:1",
        role: "Secondary Brand Accent",
        description: "Deep indigo silk tint for structural navigation bars, executive headers, and dark accents."
      }
    ]
  },
  {
    category: "Neutrals & Canvas (Light Theme)",
    tokens: [
      {
        name: "Raw Linen Canvas (Light Ground)",
        hex: "#FAF8F5",
        rgb: "250, 248, 245",
        wcagLight: "Base Layer",
        wcagDark: "N/A",
        role: "Application Background",
        description: "Ultra-subtle warm neutral canvas (1.5% warmth) that eliminates eye fatigue during 12-hour retail shifts."
      },
      {
        name: "Silk Surface 01",
        hex: "#FFFFFF",
        rgb: "255, 255, 255",
        wcagLight: "1.05:1 (Elevation 1)",
        wcagDark: "N/A",
        role: "Card & Table Elevation",
        description: "Pure white surface for cards, dropdown menus, and popovers sitting on Raw Linen."
      },
      {
        name: "Silk Surface 02",
        hex: "#F3EFEA",
        rgb: "243, 239, 234",
        wcagLight: "1.15:1 (Elevation 2)",
        wcagDark: "N/A",
        role: "Subtle Container & Input Fill",
        description: "Subtle tint for input backgrounds, inactive tabs, and hover states on light cards."
      },
      {
        name: "Woven Border Light",
        hex: "#E5DEC9",
        rgb: "229, 222, 201",
        wcagLight: "1.3:1 (Subtle Divider)",
        wcagDark: "N/A",
        role: "Structural Divider",
        description: "1px crisp container border mimicking fine woven linen threads."
      },
      {
        name: "Text Primary (Light)",
        hex: "#181716",
        rgb: "24, 23, 22",
        wcagLight: "17.8:1 (AAA)",
        wcagDark: "N/A",
        role: "Headings & Critical Data",
        description: "High-contrast off-black text with 2% warm undertone for maximum legibility."
      },
      {
        name: "Text Secondary (Light)",
        hex: "#5C5752",
        rgb: "92, 87, 82",
        wcagLight: "6.8:1 (AA)",
        wcagDark: "N/A",
        role: "Labels & Metadata",
        description: "Muted warm gray for table headers, helper text, and secondary metrics."
      }
    ]
  },
  {
    category: "Neutrals & Canvas (Dark Theme)",
    tokens: [
      {
        name: "Midnight Silk Ground (Dark)",
        hex: "#0F1115",
        rgb: "15, 17, 21",
        wcagLight: "N/A",
        wcagDark: "Base Layer",
        role: "Application Dark Canvas",
        description: "Deep obsidian charcoal canvas with 2% indigo tint for dark mode environments."
      },
      {
        name: "Dark Surface 01",
        hex: "#181B22",
        rgb: "24, 27, 34",
        wcagLight: "N/A",
        wcagDark: "1.2:1 (Elevation 1)",
        role: "Card & Modal Background (Dark)",
        description: "Elevated dark card container with 1px soft rim light border (#2E3440)."
      },
      {
        name: "Dark Surface 02",
        hex: "#222733",
        rgb: "34, 39, 51",
        wcagLight: "N/A",
        wcagDark: "1.5:1 (Elevation 2)",
        role: "Input & Selected Tab (Dark)",
        description: "Secondary dark layer for active controls, hover fills, and table headers."
      },
      {
        name: "Text Primary (Dark)",
        hex: "#F5F6F8",
        rgb: "245, 246, 248",
        wcagLight: "N/A",
        wcagDark: "16.1:1 (AAA)",
        role: "Headings & Crisp Numbers (Dark)",
        description: "Crisp cool white text for ultra-legible reading on dark backgrounds."
      }
    ]
  },
  {
    category: "Semantic & Status Indicators",
    tokens: [
      {
        name: "Emerald Success 600",
        hex: "#0D7D4D",
        rgb: "13, 125, 77",
        wcagLight: "5.2:1 (AA)",
        wcagDark: "7.8:1 (AAA)",
        role: "In Stock / Paid Settlement / Success",
        description: "Indicates completed weaver payouts, confirmed stock arrivals, and paid invoices."
      },
      {
        name: "Amber Warning 600",
        hex: "#D97706",
        rgb: "217, 119, 6",
        wcagLight: "3.2:1 (Large Text)",
        wcagDark: "8.5:1 (AAA)",
        role: "Low Stock Yardage / Pending Fitting",
        description: "Alerts for saree stock under 3 units, pending zardozi fitting, or overdue artisan advance."
      },
      {
        name: "Rose Alert 600",
        hex: "#DC2626",
        rgb: "220, 38, 38",
        wcagLight: "4.8:1 (AA)",
        wcagDark: "6.9:1 (AA)",
        role: "Out of Stock / Defect Saree / Payment Due",
        description: "Critical error states, damaged handloom silk records, or cancelled wholesale orders."
      },
      {
        name: "Sapphire Info 600",
        hex: "#2563EB",
        rgb: "37, 99, 235",
        wcagLight: "4.6:1 (AA)",
        wcagDark: "7.1:1 (AAA)",
        role: "Custom Weave Order / AI Insights",
        description: "Highlights custom bride order status updates and Katan AI recommendations."
      }
    ]
  }
];

export const TYPOGRAPHY_SCALE: TypographyToken[] = [
  {
    level: "Display Ultra",
    size: "40px / 2.5rem",
    lineHeight: "48px / 1.2",
    weight: "700 Bold",
    tracking: "-0.025em",
    useCase: "Hero KPI Totals, Annual Revenue Highlights, POS Grand Total Screen",
    sample: "৳ 14,850,000"
  },
  {
    level: "Display Large",
    size: "32px / 2.0rem",
    lineHeight: "40px / 1.25",
    weight: "600 SemiBold",
    tracking: "-0.02em",
    useCase: "Main Screen Titles, Executive Overview Headers",
    sample: "Benaroshi Polli Omni-Channel Hub"
  },
  {
    level: "Heading 1 (H1)",
    size: "24px / 1.5rem",
    lineHeight: "32px / 1.33",
    weight: "600 SemiBold",
    tracking: "-0.015em",
    useCase: "Section Titles, Modal Dialog Headers, Drawer Headings",
    sample: "Handloom Weaver Commission Ledger"
  },
  {
    level: "Heading 2 (H2)",
    size: "20px / 1.25rem",
    lineHeight: "28px / 1.4",
    weight: "600 SemiBold",
    tracking: "-0.01em",
    useCase: "Card Headers, Widget Titles, Sub-section Anchors",
    sample: "Katan Silk Yardage Forecast"
  },
  {
    level: "Heading 3 (H3)",
    size: "16px / 1.0rem",
    lineHeight: "24px / 1.5",
    weight: "600 SemiBold",
    tracking: "0em",
    useCase: "Table Group Headers, Form Step Titles",
    sample: "Custom Zardozi Fitting Work Order #8421"
  },
  {
    level: "Body Large",
    size: "16px / 1.0rem",
    lineHeight: "24px / 1.5",
    weight: "400 Regular / 500 Medium",
    tracking: "0em",
    useCase: "Primary Paragraphs, Modal Descriptions, Detailed Notes",
    sample: "Master Weaver Jalaluddin completed 12 meters of pure gold zari Katan saree."
  },
  {
    level: "Body Standard",
    size: "14px / 0.875rem",
    lineHeight: "20px / 1.43",
    weight: "400 Regular / 500 Medium",
    tracking: "0em",
    useCase: "Table Data Rows, Form Input Field Values, Sidebar Links",
    sample: "SKU-BPM-2026-K9 | Bridal Pure Silk Katan Saree | Maroon & Gold"
  },
  {
    level: "Caption / Mono Numeric",
    size: "12px / 0.75rem",
    lineHeight: "16px / 1.33",
    weight: "500 Medium (Tabular Figures)",
    tracking: "+0.02em",
    useCase: "Table Column Metadata, Timestamps, Serial Numbers, Financial Line Items",
    sample: "2026-07-26 15:24 | BARCODE: 880942001"
  }
];

export const SPACING_SYSTEM: SpacingToken[] = [
  { step: "Space 1 (0.25rem)", value: "4px", rem: "0.25rem", useCase: "Tight inline padding between badge icons and labels, input borders" },
  { step: "Space 2 (0.5rem)", value: "8px", rem: "0.5rem", useCase: "Gap between button icons and text, table cell vertical padding" },
  { step: "Space 3 (0.75rem)", value: "12px", rem: "0.75rem", useCase: "Input box internal padding, list item gaps, small card padding" },
  { step: "Space 4 (1.0rem)", value: "16px", rem: "1.0rem", useCase: "Standard card padding, default form grid gap, topbar height offset" },
  { step: "Space 6 (1.5rem)", value: "24px", rem: "1.5rem", useCase: "Section container padding, dashboard widget margins" },
  { step: "Space 8 (2.0rem)", value: "32px", rem: "2.0rem", useCase: "Page outer margin on desktop, drawer width padding" },
  { step: "Space 12 (3.0rem)", value: "48px", rem: "3.0rem", useCase: "Major visual block separation, hero metrics stack gap" }
];

export const COMPONENT_CATEGORIES = [
  "Color System",
  "Typography",
  "Spacing & Layout",
  "Buttons & Actions",
  "Inputs & Form Controls",
  "Data Tables & Ledgers",
  "Cards & Elevation",
  "Navigation & Command",
  "Feedback & Skeletons",
  "AI Assistant (Katan AI)",
  "POS Terminal UI",
  "Page Templates"
];
