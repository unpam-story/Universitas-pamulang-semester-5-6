import { JSX, createSignal, onMount } from 'solid-js';

interface PageTransitionProps {
  children: JSX.Element;
  class?: string;
}

export default function PageTransition(props: PageTransitionProps) {
  const [isVisible, setIsVisible] = createSignal(false);

  onMount(() => {
    // Small delay to ensure smooth transition
    setTimeout(() => setIsVisible(true), 50);
  });

  return (
    <div 
      class={`transition-all duration-500 ease-in-out ${
        isVisible() 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-4'
      } ${props.class || ''}`}
    >
      {props.children}
    </div>
  );
} 