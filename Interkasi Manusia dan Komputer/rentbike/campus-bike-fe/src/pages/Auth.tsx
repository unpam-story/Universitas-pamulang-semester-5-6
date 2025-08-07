import { createSignal, Show, createEffect } from 'solid-js';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

export default function Auth() {
  const [isLogin, setIsLogin] = createSignal(true);
  const [isTransitioning, setIsTransitioning] = createSignal(false);
  const [currentForm, setCurrentForm] = createSignal('login');

  // Handle smooth transition between forms
  const switchForm = (formType: 'login' | 'register') => {
    if (currentForm() === formType || isTransitioning()) return;
    
    setIsTransitioning(true);
    
    // Wait for exit animation
    setTimeout(() => {
      setCurrentForm(formType);
      setIsLogin(formType === 'login');
      
      // Wait for enter animation
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 300);
  };

  // Listen for URL changes
  createEffect(() => {
    const path = window.location.pathname;
    if (path === '/login') {
      switchForm('login');
    } else if (path === '/register') {
      switchForm('register');
    }
  });

  return (
    <div class="min-h-screen relative">
      <div class={`transition-opacity duration-300 ${isTransitioning() ? 'opacity-0' : 'opacity-100'}`}>
        <Show when={currentForm() === 'login'}>
          <LoginForm />
        </Show>
        <Show when={currentForm() === 'register'}>
          <RegisterForm />
        </Show>
      </div>
    </div>
  );
} 