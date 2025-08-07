import { Component, JSX, splitProps } from 'solid-js';

export interface CardProps extends JSX.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'glass-dark' | 'gradient' | 'islamic' | 'eco';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const Card: Component<CardProps> = (props) => {
  const [local, others] = splitProps(props, [
    'variant',
    'hover',
    'padding',
    'children',
    'class'
  ]);

  const baseClasses = 'rounded-2xl transition-all duration-300 ease-out relative overflow-hidden group';

  const variantClasses = {
    default: 'bg-white/10 backdrop-blur-2xl border border-white/30 shadow-lg',
    glass: 'bg-white/15 backdrop-blur-2xl border border-white/30 shadow-xl',
    'glass-dark': 'bg-black/20 backdrop-blur-2xl border border-white/20 shadow-2xl',
    gradient: 'bg-gradient-to-br from-blue-600 via-emerald-600 to-amber-600 text-white shadow-xl',
    islamic: 'bg-white/10 backdrop-blur-2xl border border-white/30 shadow-lg before:absolute before:inset-0 before:bg-[url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] before:opacity-50',
    eco: 'bg-gradient-to-br from-emerald-500/20 via-green-500/20 to-lime-500/20 backdrop-blur-2xl border border-emerald-300/30 shadow-lg'
  };

  const hoverClasses = local.hover ? 'cursor-pointer hover:scale-105 hover:shadow-2xl hover:bg-white/20 hover:border-white/40' : '';

  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8'
  };

  const classes = () => [
    baseClasses,
    variantClasses[local.variant || 'default'],
    hoverClasses,
    paddingClasses[local.padding || 'md'],
    local.class
  ].filter(Boolean).join(' ');

  return (
    <div class={classes()} {...others}>
      {/* Additional glassmorphism layer for enhanced depth */}
      <div class="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
      
      {/* Content wrapper */}
      <div class="relative z-10">
        {local.children}
      </div>
    </div>
  );
};

export default Card; 