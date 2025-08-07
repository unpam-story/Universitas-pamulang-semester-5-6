import { Component, JSX, splitProps, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';

export interface InputProps extends JSX.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  leftIcon?: Component;
  rightIcon?: Component;
  variant?: 'default' | 'glass' | 'glass-dark' | 'outline';
}

const Input: Component<InputProps> = (props) => {
  const [local, others] = splitProps(props, [
    'label',
    'error',
    'success',
    'leftIcon',
    'rightIcon',
    'variant',
    'class'
  ]);

  const baseClasses = 'w-full px-4 py-3 rounded-lg transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-0 font-medium text-sm placeholder-white/50 backdrop-blur-sm';

  const variantClasses = {
    default: 'bg-white/10 border border-white/30 text-white focus:border-blue-400 focus:ring-blue-400/30 hover:bg-white/15',
    glass: 'bg-white/15 backdrop-blur-2xl border border-white/30 text-white focus:border-emerald-400 focus:ring-emerald-400/30 hover:bg-white/20',
    'glass-dark': 'bg-black/20 backdrop-blur-2xl border border-white/20 text-white focus:border-amber-400 focus:ring-amber-400/30 hover:bg-black/30',
    outline: 'border-2 border-white/30 bg-transparent text-white focus:border-white/60 focus:ring-white/20 hover:border-white/40'
  };

  const stateClasses = () => {
    if (local.error) return 'border-red-400 focus:border-red-400 focus:ring-red-400/30 bg-red-500/10';
    if (local.success) return 'border-emerald-400 focus:border-emerald-400 focus:ring-emerald-400/30 bg-emerald-500/10';
    return '';
  };

  const classes = () => [
    baseClasses,
    variantClasses[local.variant || 'default'],
    stateClasses(),
    local.leftIcon ? 'pl-11' : '',
    local.rightIcon ? 'pr-11' : '',
    local.class
  ].filter(Boolean).join(' ');

  return (
    <div class="relative">
      <Show when={local.label}>
        <label class="block text-xs font-semibold text-white/90 mb-1">
          {local.label}
        </label>
      </Show>
      
      <div class="relative group">
        <Show when={local.leftIcon}>
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
            <Dynamic component={local.leftIcon} size={14} class="text-white/60 group-focus-within:text-white/80 transition-colors" />
          </div>
        </Show>
        
        <input
          class={classes()}
          {...others}
        />
        
        <Show when={local.rightIcon}>
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none z-10">
            <Dynamic component={local.rightIcon} size={14} class="text-white/60 group-focus-within:text-white/80 transition-colors" />
          </div>
        </Show>
        
        {/* Glassmorphism overlay effect */}
        <div class="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
      </div>
      
      <Show when={local.error}>
        <p class="mt-1.5 text-xs text-red-300 animate-slide-down font-medium flex items-center">
          <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
          {local.error}
        </p>
      </Show>
      
      <Show when={local.success}>
        <p class="mt-1.5 text-xs text-emerald-300 animate-slide-down font-medium flex items-center">
          <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          {local.success}
        </p>
      </Show>
    </div>
  );
};

export default Input; 