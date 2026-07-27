import React from 'react';
import { LucideIcon } from 'lucide-react';
import { DESIGN_TOKENS } from '../../theme/tokens';

// --- 1. BUTTON PRIMITIVE ---
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-mono font-bold transition-all duration-150 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-[11px] gap-1.5 min-h-[32px]',
    md: 'px-4 py-2 text-xs gap-2 min-h-[40px]',
    lg: 'px-6 py-3 text-sm gap-2.5 min-h-[48px]',
  };

  const variantStyles = {
    primary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500/30',
    secondary: 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700',
    outline: 'bg-transparent hover:bg-zinc-800/60 text-zinc-300 border border-zinc-800 hover:border-zinc-700',
    ghost: 'bg-transparent hover:bg-zinc-800/50 text-zinc-400 hover:text-zinc-100',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white border border-rose-500/30 shadow-lg shadow-rose-600/20',
    gold: 'bg-amber-600 hover:bg-amber-500 text-white border border-amber-500/30 shadow-lg shadow-amber-600/20',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-3.5 h-3.5 shrink-0" />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon className="w-3.5 h-3.5 shrink-0" />}
        </>
      )}
    </button>
  );
};

// --- 2. INPUT PRIMITIVE ---
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  icon: Icon,
  rightElement,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full space-y-1.5 font-sans">
      {label && (
        <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          ref={ref}
          className={`w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all ${
            Icon ? 'pl-10' : 'pl-3.5'
          } ${rightElement ? 'pr-10' : 'pr-3.5'} ${error ? 'border-rose-500/80 focus:border-rose-500' : ''} ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 text-zinc-400">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-[10px] font-mono text-rose-400">{error}</p>}
    </div>
  );
});
Input.displayName = 'Input';

// --- 3. BADGE PRIMITIVE ---
export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'indigo' | 'gold';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const variantStyles = {
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    info: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    neutral: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    indigo: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    gold: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  };

  const dotColors = {
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-rose-400',
    info: 'bg-cyan-400',
    neutral: 'bg-zinc-400',
    indigo: 'bg-indigo-400',
    gold: 'bg-amber-400',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[9px]',
    md: 'px-2.5 py-1 text-[10px]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider rounded-md border ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse`} />}
      <span>{children}</span>
    </span>
  );
};

// --- 4. AVATAR PRIMITIVE ---
export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'busy';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  src,
  size = 'md',
  status,
  className = '',
}) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const sizeStyles = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
  };

  const statusColors = {
    online: 'bg-emerald-400',
    offline: 'bg-zinc-500',
    busy: 'bg-rose-400',
  };

  return (
    <div className="relative inline-block">
      {src ? (
        <img
          src={src}
          alt={name}
          className={`rounded-xl object-cover border border-zinc-800 ${sizeStyles[size]} ${className}`}
        />
      ) : (
        <div
          className={`rounded-xl bg-gradient-to-tr from-indigo-950 via-zinc-900 to-zinc-800 border border-zinc-700/60 font-mono font-bold text-indigo-300 flex items-center justify-center ${sizeStyles[size]} ${className}`}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-zinc-950 ${statusColors[status]}`}
        />
      )}
    </div>
  );
};

// --- 5. ICON WRAPPER PRIMITIVE ---
export interface IconProps {
  icon: LucideIcon;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'cyan' | 'gold' | 'rose' | 'emerald' | 'muted';
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  icon: LucideComp,
  size = 'md',
  variant = 'primary',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-6 h-6',
  };

  const variantStyles = {
    primary: 'text-indigo-400',
    cyan: 'text-cyan-400',
    gold: 'text-amber-400',
    rose: 'text-rose-400',
    emerald: 'text-emerald-400',
    muted: 'text-zinc-500',
  };

  return <LucideComp className={`${sizeStyles[size]} ${variantStyles[variant]} ${className}`} />;
};

// --- 6. DIVIDER PRIMITIVE ---
export interface DividerProps {
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  label,
  orientation = 'horizontal',
  className = '',
}) => {
  if (orientation === 'vertical') {
    return <div className={`w-px h-full bg-zinc-800/80 ${className}`} />;
  }

  return (
    <div className={`relative flex items-center my-4 ${className}`}>
      <div className="flex-grow border-t border-zinc-800/80" />
      {label && (
        <span className="px-3 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">
          {label}
        </span>
      )}
      <div className="flex-grow border-t border-zinc-800/80" />
    </div>
  );
};

// --- 7. SPACER PRIMITIVE ---
export interface SpacerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Spacer: React.FC<SpacerProps> = ({ size = 'md' }) => {
  const sizeMap = {
    xs: 'h-2',  // 8px
    sm: 'h-3',  // 12px
    md: 'h-4',  // 16px
    lg: 'h-6',  // 24px
    xl: 'h-8',  // 32px
  };

  return <div className={sizeMap[size]} />;
};
