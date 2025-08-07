import { Component, createSignal, Show } from 'solid-js';
import { A } from '@solidjs/router';
import { LogIn, UserPlus, Settings, X, TestTube } from 'lucide-solid';

const FloatingButton: Component = () => {
  const [isOpen, setIsOpen] = createSignal(false);

  const actions = [
    {
      icon: LogIn,
      label: 'Login',
      href: '/login',
      color: 'bg-primary-500 hover:bg-primary-600'
    },
    {
      icon: UserPlus,
      label: 'Register',
      href: '/register',
      color: 'bg-secondary-500 hover:bg-secondary-600'
    },
    {
      icon: TestTube,
      label: 'Test Page',
      href: '/test',
      color: 'bg-accent-500 hover:bg-accent-600'
    }
  ];

  return (
    <div class="fixed bottom-24 right-4 z-40 md:bottom-8">
      {/* Action Menu */}
      <Show when={isOpen()}>
        <div class="mb-4 space-y-3 slide-in-right">
          {actions.map((action) => (
            <A href={action.href}>
              <div class={`flex items-center space-x-3 ${action.color} text-white px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group`}>
                <action.icon size={20} />
                <span class="font-medium">{action.label}</span>
              </div>
            </A>
          ))}
        </div>
      </Show>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen())}
        class={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110 active:scale-95 ${
          isOpen() 
            ? 'bg-error-500 hover:bg-error-600 rotate-45' 
            : 'bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600'
        } flex items-center justify-center text-white`}
      >
        <Show when={isOpen()} fallback={<Settings size={24} />}>
          <X size={24} />
        </Show>
      </button>
    </div>
  );
};

export default FloatingButton; 