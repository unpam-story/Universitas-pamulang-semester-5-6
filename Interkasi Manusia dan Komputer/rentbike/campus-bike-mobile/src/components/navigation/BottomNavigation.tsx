import { Component, For, createMemo, createSignal } from 'solid-js';
import { A, useLocation, useNavigate } from '@solidjs/router';
import { 
  Home, 
  MapPin, 
  QrCode, 
  Wallet, 
  User,
  Bike,
  Leaf
} from 'lucide-solid';
import LogoutModal from '../ui/LogoutModal';

interface NavItem {
  path: string;
  label: string;
  icon: Component<{ size?: number; class?: string }>;
  color: string;
  activeGradient: string;
  isCenter?: boolean;
}

const BottomNavigation: Component = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = createSignal(false);

  const navItems: NavItem[] = [
    {
      path: '/bike-finder',
      label: 'Find',
      icon: MapPin,
      color: 'text-emerald-600',
      activeGradient: 'from-emerald-500 to-emerald-600'
    },
    {
      path: '/wallet',
      label: 'Wallet',
      icon: Wallet,
      color: 'text-blue-600',
      activeGradient: 'from-blue-500 to-blue-600'
    },
    {
      path: '/dashboard',
      label: 'Home',
      icon: Home,
      color: 'text-primary-600',
      activeGradient: 'from-emerald-500 to-blue-600',
      isCenter: true
    },
    {
      path: '/qr-scanner',
      label: 'Scan',
      icon: QrCode,
      color: 'text-amber-600',
      activeGradient: 'from-amber-500 to-amber-600'
    },
    {
      path: '/profile',
      label: 'Profile',
      icon: User,
      color: 'text-purple-600',
      activeGradient: 'from-purple-500 to-purple-600'
    }
  ];

  const isActive = createMemo(() => (path: string) => {
    return location.pathname === path;
  });

  const handleNavClick = (path: string, e: Event) => {
    e.preventDefault();
    if (path === '/logout') {
      setShowLogoutModal(true);
    } else {
      navigate(path);
    }
  };

  return (
    <>
      <nav class="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        {/* Enhanced Glass Background with Islamic Touch */}
        <div class="relative bg-black/20 backdrop-blur-2xl border-t border-white/30 shadow-2xl">
          {/* Subtle Islamic Pattern Top Border */}
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400/60 via-blue-400/60 to-amber-400/60 rounded-full"></div>
          
          {/* Navigation Container */}
          <div class="px-4 py-3">
            <div class="flex items-center justify-center max-w-md mx-auto relative">
              <For each={navItems}>
                {(item) => (
                  <A
                    href={item.path}
                    onClick={(e) => handleNavClick(item.path, e)}
                    class={`relative flex flex-col items-center justify-center transition-all duration-300 ease-out group ${
                      item.isCenter 
                        ? 'mx-6 -mt-6 z-10' // Center item with negative margin for floating effect
                        : 'flex-1 mx-1'
                    } ${
                      isActive()(item.path)
                        ? 'transform scale-105'
                        : 'hover:scale-105'
                    }`}
                  >
                    {/* Center Home Button - Enhanced Floating Design */}
                    {item.isCenter ? (
                      <div style="    margin-left: -10px;  margin-right: -10px; " class="relative flex flex-col items-center">
                        {/* Floating Background Circle */}
                        <div class={`absolute w-16 h-16 rounded-full transition-all duration-500 shadow-2xl ${
                          isActive()(item.path)
                            ? `bg-gradient-to-br ${item.activeGradient} opacity-100 animate-pulse-gentle border-2 border-white/40`
                            : 'bg-white/20 backdrop-blur-xl shadow-xl group-hover:shadow-2xl border-2 border-white/30 group-hover:border-white/50'
                        }`}></div>
                        
                        {/* Center Icon Container */}
                        <div class={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isActive()(item.path)
                            ? 'bg-white/20 backdrop-blur-sm'
                            : 'group-hover:bg-white/10'
                        }`}>
                          {/* Background Bike Icon for Decoration */}
                          <Bike size={20} class={`absolute transition-all duration-500 ${
                            isActive()(item.path) ? 'text-white/20 animate-spin-slow' : 'text-white/10'
                          }`} />
                          
                          {/* Main Icon */}
                          <item.icon 
                            size={24} 
                            class={`transition-all duration-300 relative z-10 ${
                              isActive()(item.path) 
                                ? 'text-white animate-bounce-gentle' 
                                : 'text-white/80 group-hover:text-white group-hover:scale-110'
                            }`} 
                          />
                          
                          {/* Active Indicator Dot */}
                          {isActive()(item.path) && (
                            <div class="absolute -bottom-1 w-2 h-2 bg-white rounded-full animate-pulse shadow-lg"></div>
                          )}
                        </div>
                        
                        {/* Center Label */}
                        <span class={`text-xs font-bold mt-2 transition-all duration-300 ${
                          isActive()(item.path) 
                            ? 'text-emerald-300 scale-110' 
                            : 'text-white/80 group-hover:text-white'
                        }`}>
                          {item.label}
                        </span>
                      </div>
                    ) : (
                      /* Regular Side Buttons - Enhanced Design */
                      <div class="relative flex flex-col items-center w-full py-2">
                        {/* Regular Button Background */}
                        <div style="width: 100%; margin-left: -0.5rem;" class={`absolute inset-x-2 top-1 bottom-6 rounded-2xl transition-all duration-300 ${
                          isActive()(item.path)
                            ? `bg-gradient-to-br ${item.activeGradient} opacity-100 shadow-lg border border-white/30`
                            : 'bg-white/10 group-hover:bg-white/20 border border-white/20 group-hover:border-white/40'
                        }`}></div>
                        
                        {/* Regular Icon Container */}
                        <div class={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isActive()(item.path)
                            ? 'bg-white/20 backdrop-blur-sm'
                            : 'group-hover:bg-white/10'
                        }`}>
                          {/* Eco Leaf Decoration for non-active items */}
                          {!isActive()(item.path) && (
                            <Leaf size={14} class="absolute top-1 right-1 text-white/30 group-hover:text-white/50 transition-colors" />
                          )}
                          
                          <item.icon 
                            size={20} 
                            class={`transition-all duration-300 ${
                              isActive()(item.path) 
                                ? 'text-white drop-shadow-sm' 
                                : 'text-white/80 group-hover:text-white group-hover:scale-110'
                            }`} 
                          />
                        </div>
                        
                        {/* Regular Label */}
                        <span class={`text-xs font-semibold mt-1 transition-all duration-300 ${
                          isActive()(item.path) 
                            ? 'text-emerald-300' 
                            : 'text-white/80 group-hover:text-white'
                        }`}>
                          {item.label}
                        </span>
                        
                        {/* Active Indicator Line */}
                        {isActive()(item.path) && (
                          <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-emerald-300 to-blue-300 rounded-full animate-pulse"></div>
                        )}
                      </div>
                    )}
                  </A>
                )}
              </For>
            </div>
          </div>
          
          {/* Islamic Pattern Bottom Decoration */}
          <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-amber-400/40 via-emerald-400/40 to-blue-400/40 rounded-t-full"></div>
        </div>
      </nav>

      {/* Logout Modal */}
      <LogoutModal 
        isOpen={showLogoutModal()} 
        onClose={() => setShowLogoutModal(false)} 
      />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        
        @keyframes pulse-gentle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
        
        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </>
  );
};

export default BottomNavigation; 