import { Component, createSignal, Show, onMount } from 'solid-js';
import { A } from '@solidjs/router';
import { 
  Mail, 
  ArrowLeft, 
  Send, 
  CheckCircle,
  Shield,
  Sparkles,
  RefreshCw,
  Clock,
  Bike,
  Leaf,
  ArrowRight
} from 'lucide-solid';

const ForgotPassword: Component = () => {
  const [email, setEmail] = createSignal('');
  const [isLoading, setIsLoading] = createSignal(false);
  const [isEmailSent, setIsEmailSent] = createSignal(false);
  const [currentTime, setCurrentTime] = createSignal(new Date());

  // Prayer times (mock data)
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

  const handleSendReset = async (e: Event) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate sending reset email
    setTimeout(() => {
      setIsLoading(false);
      setIsEmailSent(true);
    }, 2000);
  };

  const handleResendEmail = () => {
    setIsEmailSent(false);
    setEmail('');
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
          <Show when={!isEmailSent()} fallback={
            // Email Sent Success State
            <div class="text-center animate-slide-up">
              {/* Logo & Success Header */}
              <div class="text-center mb-3">
                <div class="relative mb-3">
                  <div class="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-emerald-600 via-blue-600 to-amber-600 rounded-xl shadow-2xl animate-float relative overflow-hidden">
                    <div class="absolute inset-0 bg-white/20 rounded-xl transform rotate-45 scale-150"></div>
                    <CheckCircle size={20} class="text-white relative z-10" />
                    <div class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full flex items-center justify-center">
                      <Sparkles size={6} class="text-white" />
                    </div>
                  </div>
                </div>
                
                <h1 class="text-xl font-bold text-white mb-1 font-display">
                  Email Terkirim! ✨
                </h1>
                <p class="text-white/80 text-xs font-medium">
                  Link reset password telah dikirim ke email Anda
                </p>
              </div>

              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl border border-white/30 mb-3 relative overflow-hidden">
                {/* Additional glassmorphism layer */}
                <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-2xl"></div>
                <div class="relative z-10 text-center">
                  <div class="w-8 h-8 mx-auto mb-2 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail size={14} class="text-emerald-300" />
                  </div>
                  <p class="text-white/90 font-medium mb-1 text-xs">
                    Cek email Anda di:
                  </p>
                  <p class="text-amber-300 font-bold text-xs mb-3">
                    {email()}
                  </p>
                  <div class="space-y-1 text-xs text-white/70">
                    <p>• Link akan kadaluarsa dalam 24 jam</p>
                    <p>• Cek folder spam jika tidak ada di inbox</p>
                    <p>• Klik link untuk membuat password baru</p>
                  </div>
                </div>
              </div>

              <div class="space-y-2">
                <button
                  onClick={handleResendEmail}
                  class="w-full py-2.5 px-4 rounded-lg font-semibold text-xs bg-gradient-to-r from-blue-500/80 to-emerald-500/80 hover:from-blue-600/90 hover:to-emerald-600/90 text-white shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm transition-all duration-300"
                >
                  <div class="flex items-center justify-center space-x-1">
                    <RefreshCw size={12} />
                    <span>Kirim Ulang Email</span>
                  </div>
                </button>
                
                <A href="/login">
                  <button class="w-full py-2.5 px-4 rounded-lg font-semibold text-xs border border-white/30 text-white/90 hover:border-white/50 hover:text-white transition-all duration-300">
                    Kembali ke Login
                  </button>
                </A>
              </div>
            </div>
          }>
            {/* Reset Password Form */}
            <>
              {/* Logo & Header */}
              <div class="text-center mb-3 animate-slide-up">
                <div class="relative mb-3">
                  <div class="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 via-emerald-600 to-amber-600 rounded-xl shadow-2xl animate-float relative overflow-hidden">
                    <div class="absolute inset-0 bg-white/20 rounded-xl transform rotate-45 scale-150"></div>
                    <Shield size={20} class="text-white relative z-10" />
                    <div class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-amber-400 rounded-full flex items-center justify-center">
                      <Leaf size={6} class="text-white" />
                    </div>
                  </div>
                </div>
                
                <h1 class="text-xl font-bold text-white mb-1 font-display">
                  Reset Password UNPAM Bike 🔐
                </h1>
                <p class="text-white/80 text-xs font-medium">
                  Jangan khawatir, kami akan bantu Anda reset password
                </p>
              </div>

              {/* Reset Form */}
              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl border border-white/30 animate-slide-up relative overflow-hidden" style="animation-delay: 0.2s">
                {/* Additional glassmorphism layer */}
                <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-2xl"></div>
                <div class="relative z-10">
                  <form onSubmit={handleSendReset} class="space-y-3">
                    <div class="text-center mb-3">
                      <h2 class="text-sm font-bold text-white mb-1">Reset Password</h2>
                      <p class="text-white/70 text-xs">
                        Masukkan email UNPAM yang terdaftar untuk menerima link reset
                      </p>
                    </div>

                    {/* Email Input */}
                    <div class="space-y-1">
                      <label for="reset-email" class="block text-xs font-semibold text-white/90">
                        Email UNPAM
                      </label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail size={12} class="text-white/60" />
                        </div>
                        <input
                          id="reset-email"
                          type="email"
                          value={email()}
                          onInput={(e) => setEmail(e.target.value)}
                          placeholder="nama@student.uinjkt.ac.id"
                          class="w-full pl-9 pr-3 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                          required
                        />
                      </div>
                      <p class="text-xs text-white/60">
                        Pastikan email yang Anda masukkan sudah terdaftar di sistem UNPAM Bike
                      </p>
                    </div>

                    {/* Send Reset Button */}
                    <button
                      type="submit"
                      disabled={isLoading() || !email()}
                      class={`w-full py-2.5 px-4 rounded-lg font-semibold text-xs transition-all duration-300 ${
                        isLoading() || !email()
                          ? 'bg-white/20 cursor-not-allowed text-white/60' 
                          : 'bg-gradient-to-r from-emerald-500/80 to-blue-500/80 hover:from-emerald-600/90 hover:to-blue-600/90 shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm text-white'
                      }`}
                    >
                      <Show when={isLoading()} fallback={
                        <div class="flex items-center justify-center space-x-1">
                          <Send size={14} />
                          <span>Kirim Link Reset</span>
                          <Sparkles size={10} />
                        </div>
                      }>
                        <div class="flex items-center justify-center space-x-1">
                          <div class="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Mengirim...</span>
                        </div>
                      </Show>
                    </button>
                  </form>

                  {/* Help Section */}
                  <div class="mt-3 pt-3 border-t border-white/20">
                    <div class="text-center">
                      <h3 class="font-semibold text-white/90 mb-1 text-xs">Butuh Bantuan?</h3>
                      <div class="space-y-1 text-xs text-white/70">
                        <p>• Pastikan email UNPAM Anda sudah terdaftar</p>
                        <p>• Cek koneksi internet Anda</p>
                        <p>• Hubungi IT Support UNPAM jika masih bermasalah</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alternative Actions */}
              <div class="text-center mt-3 space-y-2 animate-slide-up" style="animation-delay: 0.4s">
                <div>
                  <p class="text-white/80 font-medium text-xs">
                    Ingat password Anda?{' '}
                    <A href="/login" class="font-semibold text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center group">
                      Login sekarang
                      <ArrowRight size={10} class="ml-1 group-hover:translate-x-1 transition-transform" />
                    </A>
                  </p>
                </div>
                
                <div>
                  <p class="text-white/80 font-medium text-xs">
                    Belum terdaftar sebagai civitas akademika?{' '}
                    <A href="/register" class="font-semibold text-emerald-300 hover:text-emerald-200 transition-colors inline-flex items-center group">
                      Daftar sekarang
                      <Sparkles size={10} class="ml-1 group-hover:animate-pulse" />
                    </A>
                  </p>
                </div>
              </div>
            </>
          </Show>

          {/* Footer Info */}
          <div class="text-center mt-3 space-y-1 animate-slide-up" style="animation-delay: 0.6s">
            <p class="text-xs text-white/60">
              Link reset password akan dikirim ke email UNPAM yang terdaftar
            </p>
            <p class="text-xs text-white/50 font-medium">
              © 2024 UNPAM Tangsel - UNPAM Bike Sharing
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

export default ForgotPassword; 