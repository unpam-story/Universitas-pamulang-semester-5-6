import { Component, JSX, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';

export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'glass' | 'eco';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  leftIcon?: Component;
  rightIcon?: Component;
  as?: keyof JSX.IntrinsicElements;
}

const Button: Component<ButtonProps> = (props) => {
  const [local, others] = splitProps(props, [
    'variant',
    'size',
    'loading',
    'leftIcon',
    'rightIcon',
    'children',
    'class',
    'as'
  ]);

  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 relative overflow-hidden group';

  const variantClasses = {
    primary: 'bg-gradient-to-r from-blue-600 via-emerald-600 to-amber-600 hover:from-blue-700 hover:via-emerald-700 hover:to-amber-700 text-white focus:ring-blue-500 hover:scale-105 hover:shadow-2xl shadow-lg backdrop-blur-sm border border-white/20',
    secondary: 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white focus:ring-emerald-500 hover:scale-105 hover:shadow-xl shadow-lg',
    outline: 'border-2 border-white/30 text-white bg-white/10 backdrop-blur-xl hover:bg-white/20 hover:border-white/50 focus:ring-white/50 hover:scale-105 hover:shadow-lg',
    ghost: 'text-white/80 hover:text-white hover:bg-white/20 focus:ring-white/30 backdrop-blur-sm',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white focus:ring-red-500 hover:scale-105 hover:shadow-xl shadow-lg',
    glass: 'bg-white/10 backdrop-blur-2xl border border-white/30 text-white hover:bg-white/20 hover:border-white/40 focus:ring-white/50 hover:scale-105 hover:shadow-xl shadow-lg',
    eco: 'bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 hover:from-emerald-600 hover:via-green-600 hover:to-lime-600 text-white focus:ring-emerald-500 hover:scale-105 hover:shadow-xl shadow-lg'
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  };

  const classes = () => [
    baseClasses,
    variantClasses[local.variant || 'primary'],
    sizeClasses[local.size || 'md'],
    local.class
  ].filter(Boolean).join(' ');

  const LoadingSpinner = () => (
    <svg class="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <Dynamic
      component={local.as || 'button'}
      class={classes()}
      disabled={local.loading}
      {...others}
    >
      {/* Glassmorphism overlay effect */}
      <div class="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
      
      {/* Content */}
      <div class="relative z-10 flex items-center justify-center">
        {local.loading && <LoadingSpinner />}
        {local.leftIcon && <local.leftIcon />}
        {local.children}
        {local.rightIcon && <local.rightIcon />}
      </div>
    </Dynamic>
  );
};

export default Button; 