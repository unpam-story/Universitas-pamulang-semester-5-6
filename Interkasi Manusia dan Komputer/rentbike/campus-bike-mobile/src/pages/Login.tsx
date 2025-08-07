import { Component, createSignal, Show, onMount } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  LogIn, 
  ArrowRight,
  Fingerprint,
  Smartphone,
  Bike,
  Sparkles,
  X,
  Leaf,
  Clock,
  MapPin,
  Star
} from 'lucide-solid';

const Login: Component = () => {
  const navigate = useNavigate();
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [showPassword, setShowPassword] = createSignal(false);
  const [isLoading, setIsLoading] = createSignal(false);
  const [rememberMe, setRememberMe] = createSignal(false);
  const [showBiometricModal, setShowBiometricModal] = createSignal(false);
  const [biometricType, setBiometricType] = createSignal<'fingerprint' | 'faceid' | null>(null);
  const [currentTime, setCurrentTime] = createSignal(new Date());

  // Prayer times (mock data for )
  const prayerTimes = {
    fajr: '04:45',
    dhuhr: '12:15',
    asr: '15:30',
    maghrib: '18:20',
    isha: '19:35'
  };

  onMount(() => {
    // Update time every minute
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    return () => clearInterval(interval);
  });

  const getCurrentPrayerInfo = () => {
    const now = currentTime();
    const timeStr = now.toTimeString().slice(0, 5);
    
    // Simple prayer time logic
    if (timeStr >= prayerTimes.fajr && timeStr < prayerTimes.dhuhr) {
      return { current: 'Dhuha', next: 'Dzuhur', nextTime: prayerTimes.dhuhr };
    } else if (timeStr >= prayerTimes.dhuhr && timeStr < prayerTimes.asr) {
      return { current: 'Dzuhur', next: 'Ashar', nextTime: prayerTimes.asr };
    } else if (timeStr >= prayerTimes.asr && timeStr < prayerTimes.maghrib) {
      return { current: 'Ashar', next: 'Maghrib', nextTime: prayerTimes.maghrib };
    } else if (timeStr >= prayerTimes.maghrib && timeStr < prayerTimes.isha) {
      return { current: 'Maghrib', next: 'Isya', nextTime: prayerTimes.isha };
    } else {
      return { current: 'Isya', next: 'Subuh', nextTime: prayerTimes.fajr };
    }
  };

  const getIslamicGreeting = () => {
    const hour = currentTime().getHours();
    if (hour < 12) return 'Assalamu\'alaikum, Selamat Pagi! ☀️';
    if (hour < 15) return 'Assalamu\'alaikum, Selamat Siang! 🌤️';
    if (hour < 18) return 'Assalamu\'alaikum, Selamat Sore! 🌅';
    return 'Assalamu\'alaikum, Selamat Malam! 🌙';
  };

  const handleLogin = async (e: Event) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2500);
  };

  const handleBiometricAuth = (type: 'fingerprint' | 'faceid') => {
    setBiometricType(type);
    setShowBiometricModal(true);
  };

  const loginBiometricAuth = () => {
    setTimeout(() => {
      setShowBiometricModal(false);
      setBiometricType(null);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 relative overflow-hidden">
      {/* Islamic Geometric Background Pattern */}
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style={{
          "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          "animation": "float 20s ease-in-out infinite"
        }}></div>
      </div>

      {/* Floating Animation Elements */}
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-16 left-16 w-24 h-24 bg-white/5 rounded-full animate-float-slow"></div>
        <div class="absolute top-32 right-24 w-16 h-16 bg-emerald-400/10 rounded-full animate-float-slow" style="animation-delay: 2s"></div>
        <div class="absolute bottom-24 left-32 w-14 h-14 bg-amber-400/10 rounded-full animate-float-slow" style="animation-delay: 4s"></div>
        <div class="absolute bottom-16 right-16 w-28 h-28 bg-blue-400/5 rounded-full animate-float-slow" style="animation-delay: 1s"></div>
      </div>

      {/* Biometric Authentication Modal */}
      <Show when={showBiometricModal()}>
        <div class="fixed inset-0 bg-black/60 backdrop-blur-lg z-50 flex items-center justify-center p-4">
          <div class="bg-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20 max-w-sm w-full animate-scale-in">
            <div class="text-center">
              <button
                onClick={() => setShowBiometricModal(false)}
                class="absolute top-3 right-3 text-white/60 hover:text-white/80 transition-colors p-1 rounded-full hover:bg-white/10"
              >
                <X size={16} />
              </button>
              
              <div class="mb-4">
                <Show when={biometricType() === 'fingerprint'} fallback={
                  <div onClick={loginBiometricAuth} class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-emerald-500 to-amber-500 rounded-full flex items-center justify-center animate-pulse cursor-pointer hover:scale-110 transition-transform">
                    <Smartphone size={28} class="text-white animate-bounce" />
                  </div>
                }>
                  <div onClick={loginBiometricAuth} class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center animate-pulse cursor-pointer hover:scale-110 transition-transform">
                    <Fingerprint size={28} class="text-white animate-spin-slow" />
                  </div>
                </Show>
              </div>
              
              <h3 class="text-lg font-bold text-white mb-2 font-display">
                {biometricType() === 'fingerprint' ? 'Autentikasi Sidik Jari' : 'Autentikasi Face ID'}
              </h3>
              <p class="text-xs text-white/80 mb-4">
                {biometricType() === 'fingerprint' 
                  ? 'Letakkan jari Anda pada sensor untuk akses cepat' 
                  : 'Posisikan wajah Anda di depan kamera'
                }
              </p>
              
              <div class="flex justify-center">
                <div class="flex space-x-1">
                  <div class="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div class="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce delay-100"></div>
                  <div class="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* Prayer Time Widget - Floating Top Right */}
      <div class="fixed top-4 right-4 z-20 animate-slide-down">
        <div class="bg-white/15 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30 shadow-lg">
          <div class="flex items-center space-x-3 text-white/90">
            <div class="flex items-center space-x-1">
              <Clock size={12} class="text-amber-300" />
              <span class="text-xs font-semibold">{getCurrentPrayerInfo().next}</span>
            </div>
            <div class="w-px h-4 bg-white/30"></div>
            <span class="text-xs font-bold text-amber-300">{getCurrentPrayerInfo().nextTime}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div class="relative z-10 min-h-screen flex items-center justify-center p-3">
        <div class="w-full max-w-sm">
          {/* Logo & Welcome Section */}
          <div class="text-center mb-4 animate-slide-up">
            <div class="relative mb-4">
              <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 via-emerald-600 to-amber-600 rounded-xl shadow-2xl animate-float relative overflow-hidden">
                <div class="absolute inset-0 bg-white/20 rounded-xl transform rotate-45 scale-150"></div>
                <Bike size={24} class="text-white relative z-10" />
                <div class="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center">
                  <Leaf size={8} class="text-white" />
                </div>
              </div>
            </div>
            
            <h1 class="text-2xl font-bold text-white mb-1 font-display">
              UNPAM Bike 🚴‍♂️
            </h1>
            <p class="text-white/80 text-sm font-medium mb-1">
              {getIslamicGreeting()}
            </p>
            <p class="text-white/70 text-xs">
              Sistem Bike Sharing Ramah Lingkungan UNPAM 
            </p>
            
            {/* Stats Preview */}
            {/* <div class="flex justify-center mt-3 space-x-4">
              <div class="text-center">
                <div class="text-amber-300 font-bold text-sm">24/7</div>
                <div class="text-white/60 text-xs">Tersedia</div>
              </div>
              <div class="text-center">
                <div class="text-emerald-300 font-bold text-sm">100%</div>
                <div class="text-white/60 text-xs">Eco-Friendly</div>
              </div>
              <div class="text-center">
                <div class="text-blue-300 font-bold text-sm">5★</div>
                <div class="text-white/60 text-xs">Rating</div>
              </div>
            </div> */}
          </div>

          {/* Login Form with Enhanced Glassmorphism */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-5 shadow-2xl border border-white/30 animate-slide-up relative overflow-hidden" style="animation-delay: 0.2s">
            {/* Additional glassmorphism layer */}
            <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-2xl"></div>
            <div class="relative z-10">
              <form onSubmit={handleLogin} class="space-y-4">
                {/* Email Input */}
                <div class="space-y-1">
                  <label for="email" class="block text-xs font-semibold text-white/90">
                    Email 
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail size={14} class="text-white/60" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email()}
                      onInput={(e) => setEmail(e.target.value)}
                      placeholder="nama@student.uinjkt.ac.id"
                      class="w-full pl-10 pr-3 py-3 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div class="space-y-1">
                  <label for="password" class="block text-xs font-semibold text-white/90">
                    Password
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock size={14} class="text-white/60" />
                    </div>
                    <input
                      id="password"
                      type={showPassword() ? 'text' : 'password'}
                      value={password()}
                      onInput={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan password Anda"
                      class="w-full pl-10 pr-10 py-3 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword())}
                      class="absolute inset-y-0 right-0 pr-3 flex items-center text-white/60 hover:text-white/80 transition-colors"
                    >
                      <Show when={showPassword()} fallback={<Eye size={14} />}>
                        <EyeOff size={14} />
                      </Show>
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div class="flex items-center justify-between pt-1">
                  <label class="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe()}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      class="w-3 h-3 text-blue-400 border border-white/30 rounded focus:ring-1 focus:ring-blue-400/30 transition-all bg-white/10"
                    />
                    <span class="text-xs font-medium text-white/90">Ingat saya</span>
                  </label>
                  <A href="/forgot-password" class="text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors">
                    Lupa password?
                  </A>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading()}
                  class={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 text-sm ${
                    isLoading() 
                      ? 'bg-white/20 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-emerald-500/80 to-blue-500/80 hover:from-emerald-600/90 hover:to-blue-600/90 shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm'
                  }`}
                >
                  <Show when={isLoading()} fallback={
                    <>
                      <LogIn size={16} />
                      <span>Masuk ke UNPAM Bike</span>
                      <ArrowRight size={14} />
                    </>
                  }>
                    <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Memverifikasi...</span>
                  </Show>
                </button>
              </form>

              {/* Biometric Login Options */}
              <div class="mt-4">
                <p class="text-center text-xs text-white/80 mb-3 font-medium">Akses Cepat</p>
                <div class="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => handleBiometricAuth('fingerprint')}
                    class="flex flex-col items-center justify-center space-y-1 py-3 px-2 rounded-lg border border-white/30 hover:border-blue-400/50 bg-white/10 hover:bg-white/20 transition-all duration-300 group hover:scale-105 backdrop-blur-sm"
                  >
                    <Fingerprint size={18} class="text-white/80 group-hover:text-blue-300 transition-colors" />
                    <span class="font-medium text-xs text-white/90 group-hover:text-blue-300">Sidik Jari</span>
                  </button>
                  <button 
                    onClick={() => handleBiometricAuth('faceid')}
                    class="flex flex-col items-center justify-center space-y-1 py-3 px-2 rounded-lg border border-white/30 hover:border-emerald-400/50 bg-white/10 hover:bg-white/20 transition-all duration-300 group hover:scale-105 backdrop-blur-sm"
                  >
                    <Smartphone size={18} class="text-white/80 group-hover:text-emerald-300 transition-colors" />
                    <span class="font-medium text-xs text-white/90 group-hover:text-emerald-300">Face ID</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Register Link */}
          <div class="text-center mt-3 animate-slide-up" style="animation-delay: 0.4s">
            <p class="text-white/80 font-medium text-xs">
              Belum terdaftar sebagai civitas akademika?{' '}
              <A href="/register" class="font-semibold text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center group">
                Daftar sekarang
                <Sparkles size={10} class="ml-1 group-hover:animate-pulse" />
              </A>
            </p>
          </div>

          {/* Campus Info */}
          <div class="mt-3 bg-white/10 backdrop-blur-xl rounded-xl p-3 border border-white/20 animate-slide-up" style="animation-delay: 0.6s">
            <div class="flex items-center justify-between text-white/90">
              <div class="flex items-center space-x-2">
                <MapPin size={12} class="text-emerald-300" />
                <span class="text-xs font-medium">UNPAM  Campus</span>
              </div>
              <div class="flex items-center space-x-1">
                <Star size={10} class="text-amber-300 fill-current" />
                <span class="text-xs">50+ Sepeda Tersedia</span>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div class="text-center mt-3 space-y-1 animate-slide-up" style="animation-delay: 0.8s">
            <p class="text-xs text-white/60">
              Dengan masuk, Anda menyetujui{' '}
              <A href="/terms" class="text-amber-300 hover:underline">Syarat & Ketentuan</A>{' '}
              dan{' '}
              <A href="/privacy" class="text-amber-300 hover:underline">Kebijakan Privasi</A>
            </p>
            <p class="text-xs text-white/50 font-medium">
              © 2024 UNPAM - UNPAM Bike Sharing
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes uin-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        
        @keyframes uin-float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes uin-slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes uin-slide-down {
          from { 
            opacity: 0; 
            transform: translateY(-30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes uin-scale-in {
          from { 
            opacity: 0; 
            transform: scale(0.9); 
          }
          to { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        
        @keyframes uin-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: uin-float 6s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: uin-float-slow 8s ease-in-out infinite;
        }
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: uin-slide-down 0.6s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: uin-scale-in 0.3s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: uin-spin-slow 3s linear infinite;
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
    </div>
  );
};

export default Login; 