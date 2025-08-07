import { Component, Show } from 'solid-js';
import { useNavigate } from '@solidjs/router';
import { LogOut, X, AlertTriangle, Leaf } from 'lucide-solid';
import Button from './Button';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LogoutModal: Component<LogoutModalProps> = (props) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored user data/tokens
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('authEntryPoint');
    sessionStorage.removeItem('inAuthArea');
    
    // Close modal first
    props.onClose();
    
    // Navigate to login after short delay for smooth animation
    setTimeout(() => {
      navigate('/login');
    }, 200);
  };

  return (
    <Show when={props.isOpen}>
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Enhanced Backdrop with Islamic Pattern */}
        <div 
          class="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={props.onClose}
          style={{
            "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        {/* Enhanced Modal with Glassmorphism */}
        <div class="relative bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/30 max-w-sm w-full animate-scale-in">
          {/* Close Button */}
          <button
            onClick={props.onClose}
            class="absolute top-4 right-4 text-white/60 hover:text-white hover:bg-white/10 rounded-full p-1 transition-all duration-300"
          >
            <X size={20} />
          </button>
          
          {/* Icon with Islamic Touch */}
          <div class="text-center mb-4">
            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-red-500 rounded-2xl flex items-center justify-center animate-pulse-scale relative shadow-2xl">
              <AlertTriangle size={28} class="text-white" />
              {/* Decorative Islamic Pattern */}
              <div class="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Leaf size={10} class="text-white" />
              </div>
            </div>
          </div>
          
          {/* Content with UNPAM Bike Branding */}
          <div class="text-center mb-6">
            <h3 class="text-lg font-bold text-white mb-2 font-display">
              Konfirmasi Logout
            </h3>
            <p class="text-sm text-white/80 leading-relaxed">
              Apakah Anda yakin ingin keluar dari aplikasi <span class="text-emerald-300 font-semibold">UNPAM Bike</span>? 
              Anda perlu login kembali untuk mengakses fitur bike sharing.
            </p>
            <div class="mt-3 text-xs text-white/60">
              Terima kasih telah berkontribusi untuk lingkungan
            </div>
          </div>
          
          {/* Enhanced Action Buttons */}
          <div class="flex space-x-3">
            <Button 
              variant="ghost" 
              class="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300 rounded-xl font-semibold" 
              onClick={props.onClose}
            >
              Batal
            </Button>
            <Button 
              variant="danger" 
              class="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 border-0 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              onClick={handleLogout}
            >
              <LogOut size={16} class="mr-2" />
              Logout
            </Button>
          </div>
          
          {/* Eco Stats Footer */}
          <div class="mt-4 pt-4 border-t border-white/20">
            <div class="flex items-center justify-center space-x-4 text-xs">
              <div class="flex items-center space-x-1">
                <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span class="text-white/70">Session: 45 min</span>
              </div>
              <div class="flex items-center space-x-1">
                <Leaf size={10} class="text-emerald-400" />
                <span class="text-white/70">CO₂ saved today</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes uin-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes uin-scale-in {
          from { 
            opacity: 0; 
            transform: scale(0.9) translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
          }
        }
        
        @keyframes uin-pulse-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .animate-fade-in {
          animation: uin-fade-in 0.3s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: uin-scale-in 0.4s ease-out forwards;
        }
        
        .animate-pulse-scale {
          animation: uin-pulse-scale 2s ease-in-out infinite;
        }
        
        .font-display {
          font-family: 'Poppins', sans-serif;
        }
        
        /* Enhanced glassmorphism effect */
        .backdrop-blur-2xl {
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
        }
      `}</style>
    </Show>
  );
};

export default LogoutModal; 