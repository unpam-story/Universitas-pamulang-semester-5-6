import { Component, createSignal, Show, onMount } from 'solid-js';
import { CheckCircle, X, AlertTriangle, Info, AlertCircle } from 'lucide-solid';

export interface ToastProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  onClose?: () => void;
}

const Toast: Component<ToastProps> = (props) => {
  const [isVisible, setIsVisible] = createSignal(true);
  
  const getIcon = () => {
    switch (props.type) {
      case 'success': return CheckCircle;
      case 'error': return AlertCircle;
      case 'warning': return AlertTriangle;
      case 'info': return Info;
      default: return Info;
    }
  };

  const getColors = () => {
    switch (props.type) {
      case 'success': return 'bg-success-50 border-success-200 text-success-800';
      case 'error': return 'bg-error-50 border-error-200 text-error-800';
      case 'warning': return 'bg-warning-50 border-warning-200 text-warning-800';
      case 'info': return 'bg-accent-50 border-accent-200 text-accent-800';
      default: return 'bg-slate-50 border-slate-200 text-slate-800';
    }
  };

  const getIconColors = () => {
    switch (props.type) {
      case 'success': return 'text-success-600';
      case 'error': return 'text-error-600';
      case 'warning': return 'text-warning-600';
      case 'info': return 'text-accent-600';
      default: return 'text-slate-600';
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      props.onClose?.();
    }, 300);
  };

  onMount(() => {
    if (props.duration && props.duration > 0) {
      setTimeout(() => {
        handleClose();
      }, props.duration);
    }
  });

  return (
    <Show when={isVisible()}>
      <div class={`fixed top-4 right-4 z-50 max-w-sm w-full slide-in-right ${
        isVisible() ? 'opacity-100' : 'opacity-0'
      } transition-all duration-300`}>
        <div class={`rounded-xl border-2 p-4 shadow-lg backdrop-blur-sm ${getColors()}`}>
          <div class="flex items-start space-x-3">
            <div class={`flex-shrink-0 ${getIconColors()}`}>
              {getIcon()({ size: 20 })}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-bold text-sm">{props.title}</h3>
              <Show when={props.message}>
                <p class="text-sm mt-1 opacity-90">{props.message}</p>
              </Show>
            </div>
            <button
              onClick={handleClose}
              class="flex-shrink-0 text-current opacity-60 hover:opacity-100 transition-opacity"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </Show>
  );
};

export default Toast; 