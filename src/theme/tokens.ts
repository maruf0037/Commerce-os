/**
 * COMMERCE OS GLOBAL DESIGN TOKEN SYSTEM v4.0
 * Inherited by all components across the Business Operating System.
 * Strict adherence to WCAG 2.2 AAA contrast, semantic color mappings, and 8pt rhythm.
 */

export const DESIGN_TOKENS = {
  // Brand & Semantic Colors
  color: {
    brand: {
      primary: 'var(--color-brand-primary, #4f46e5)',
      primaryHover: 'var(--color-brand-primary-hover, #4338ca)',
      accent: 'var(--color-brand-accent, #06b6d4)',
      accentGlow: 'var(--color-brand-accent-glow, rgba(6, 182, 212, 0.15))',
      gold: 'var(--color-brand-gold, #d97706)',
    },
    surface: {
      canvas: 'var(--color-surface-canvas, #09090b)',
      card: 'var(--color-surface-card, #18181b)',
      cardHover: 'var(--color-surface-card-hover, #27272a)',
      elevated: 'var(--color-surface-elevated, #27272a)',
      input: 'var(--color-surface-input, #09090b)',
    },
    text: {
      primary: 'var(--color-text-primary, #f4f4f5)',
      secondary: 'var(--color-text-secondary, #a1a1aa)',
      muted: 'var(--color-text-muted, #71717a)',
      inverse: 'var(--color-text-inverse, #09090b)',
    },
    status: {
      success: 'var(--color-status-success, #10b981)',
      successBg: 'var(--color-status-success-bg, rgba(16, 185, 129, 0.1))',
      warning: 'var(--color-status-warning, #f59e0b)',
      warningBg: 'var(--color-status-warning-bg, rgba(245, 158, 11, 0.1))',
      danger: 'var(--color-status-danger, #f43f5e)',
      dangerBg: 'var(--color-status-danger-bg, rgba(244, 63, 94, 0.1))',
      info: 'var(--color-status-info, #3b82f6)',
      infoBg: 'var(--color-status-info-bg, rgba(59, 130, 246, 0.1))',
    },
    border: {
      subtle: 'var(--color-border-subtle, #27272a)',
      strong: 'var(--color-border-strong, #3f3f46)',
      focus: 'var(--color-border-focus, #6366f1)',
    },
  },

  // Typography Tokens
  typography: {
    fontFamily: {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      serif: 'Playfair Display, Georgia, serif',
      mono: 'JetBrains Mono, Menlo, monospace',
    },
    scale: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',      // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',   // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  // Radius Tokens (Nested Radius Formula: Inner = Outer - Padding)
  radius: {
    sm: '0.5rem',    // 8px
    md: '0.75rem',   // 12px
    lg: '1rem',      // 16px
    xl: '1.5rem',    // 24px
    full: '9999px',
  },

  // Motion Tokens (150ms - 250ms duration limits)
  motion: {
    durationFast: '150ms',
    durationNormal: '250ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },

  // Spacing System (8pt Grid Rhythm)
  spacing: {
    xs: '0.5rem',   // 8px
    sm: '0.75rem',  // 12px
    md: '1rem',     // 16px
    lg: '1.5rem',   // 24px
    xl: '2rem',     // 32px
    '2xl': '3rem',  // 48px
  },

  // Elevation & Shadows
  elevation: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    glow: '0 0 20px -5px rgba(99, 102, 241, 0.3)',
  },
} as const;

export type DesignTokenSystem = typeof DESIGN_TOKENS;
