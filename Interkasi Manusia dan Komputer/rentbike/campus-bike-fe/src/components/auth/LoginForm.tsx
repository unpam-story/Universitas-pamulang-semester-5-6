import { createSignal, Show, For, onMount } from 'solid-js';
import { useNavigate } from '@solidjs/router';
import { authStore } from '../../stores/authStore';
import { appStore } from '../../stores/appStore';
import { Eye, EyeOff, Building2, User, Lock, Shield, ArrowRight, Bike, MapPin, Zap, BarChart3, Clock, CheckCircle } from 'lucide-solid';

export default function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [selectedCompany, setSelectedCompany] = createSignal('');
  const [showPassword, setShowPassword] = createSignal(false);
  const [error, setError] = createSignal('');
  const [isAdminLogin, setIsAdminLogin] = createSignal(true);
  const [rememberMe, setRememberMe] = createSignal(false);
  const [isPageLoaded, setIsPageLoaded] = createSignal(false);

  onMount(() => {
    // Ensure smooth page load
    setTimeout(() => setIsPageLoaded(true), 100);
  });

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError('');

    if (!email() || !password()) {
      setError('Email and password are required');
      return;
    }

    // For company users, company selection is required
    // For admin, company selection should not be provided
    const result = await authStore.login(
      email(),
      password(),
      isAdminLogin() ? undefined : selectedCompany()
    );

    if (result.success) {
      if (isAdminLogin()) {
        navigate('/dashboard');
      } else {
        const company = appStore.getCompanyById(selectedCompany());
        if (company) {
          appStore.setCurrentCompany(company);
        }
        navigate('/dashboard');
      }
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const handleRegisterRedirect = () => {
    // Smooth transition without page refresh
    setIsPageLoaded(false);
    const currentElement = document.querySelector('.slide-in-left');
    if (currentElement) {
      currentElement.classList.add('slide-out-left');
      setTimeout(() => {
        navigate('/register');
      }, 300);
    } else {
      setTimeout(() => {
        navigate('/register');
      }, 200);
    }
  };

  return (
    <div class={`min-h-screen flex overflow-hidden absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500 ease-in-out ${
      isPageLoaded() ? 'opacity-100' : 'opacity-0'
    }`}
    style="background-image: url('/bike-uin.webp');">
      {/* Left Side - Login Form with Islamic Blue Background */}
      <div class="w-full lg:w-1/2 bg-gradient-to-br from-[#1E3A8A] via-[#00A86B20] to-[#19197000] relative flex items-center justify-center p-6 slide-in-left animate-fade-in">
        {/* Animated Decorative Elements with Islamic Colors */}
        <div class="absolute inset-0 overflow-hidden">
          <div class="absolute top-10 left-10 w-20 h-20 bg-[#00A86B]/20 rounded-full blur-xl animate-float"></div>
          <div class="absolute bottom-20 right-10 w-16 h-16 bg-[#FFD700]/15 rounded-full blur-lg animate-float-delayed"></div>
          <div class="absolute top-1/2 right-1/4 w-12 h-12 bg-white/20 rounded-full blur-md animate-pulse-slow"></div>
        </div>

        <div class="relative z-10 w-full max-w-sm animate-slide-up">
          {/* Login Card */}
          <div class="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20 transform transition-all duration-500 hover:scale-105 hover-glow-blue">
          <div class="text-center mb-6">
            <div class="mb-4 flex justify-center">
              <div class="w-16 h-16 bg-gradient-to-r from-[#00A86B] to-[#1E3A8A] rounded-full flex items-center justify-center animate-fade-in">
                <Bike class="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 class="text-2xl font-bold mb-2 text-[#1E293B] animate-fade-in-up">Masuk ke Unpam Bike</h1>
            <p class="text-[#1E3A8A] text-sm animate-fade-in-up-delayed">Akses dashboard pengelolaan bike sharing Unpam</p>
          </div>
            {/* Login Type Toggle */}
            <div class="flex mb-4 bg-[#F8FAFC] rounded-xl p-1 animate-fade-in-up" style="animation-delay: 0.1s;">
              <button
                type="button"
                class={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 flex items-center justify-center ${
                  !isAdminLogin() 
                    ? 'bg-white text-[#1E3A8A] shadow-md transform scale-105' 
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
                onClick={() => setIsAdminLogin(false)}
              >
                <Building2 class="w-3 h-3 mr-1" />
                Civitas Akademika
              </button>
              <button
                type="button"
                class={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 flex items-center justify-center ${
                  isAdminLogin() 
                    ? 'bg-white text-[#1E3A8A] shadow-md transform scale-105' 
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
                onClick={() => setIsAdminLogin(true)}
              >
                <Shield class="w-3 h-3 mr-1" />
                Administrator
              </button>
            </div>

            <form onSubmit={handleSubmit} class="space-y-4">
              {/* Company Selection - Only for User login */}
              <Show when={!isAdminLogin()}>
                <div class="animate-fade-in-up" style="animation-delay: 0.2s;">
                  <label class="block text-xs font-medium text-[#1E293B] mb-1">
                    Fakultas/Unit Kerja
                  </label>
                  <div class="relative">
                    <Building2 class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <select
                      value={selectedCompany()}
                      onChange={(e) => setSelectedCompany(e.target.value)}
                      class="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                      required={!isAdminLogin()}
                    >
                      <option value="">Pilih Fakultas/Unit Kerja</option>
                      <For each={appStore.companies}>
                        {(company) => (
                          <option value={company.id}>{company.name}</option>
                        )}
                      </For>
                    </select>
                  </div>
                </div>
              </Show>

              {/* Email */}
              <div class="animate-fade-in-up" style="animation-delay: 0.3s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Email Unpam
                </label>
                <div class="relative">
                  <User class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <input
                    type="email"
                    value={email()}
                    onInput={(e) => setEmail(e.target.value)}
                    class="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] placeholder-[#64748B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                    placeholder="Masukkan email Unpam Anda"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div class="animate-fade-in-up" style="animation-delay: 0.4s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Kata Sandi
                </label>
                <div class="relative">
                  <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <input
                    type={showPassword() ? 'text' : 'password'}
                    value={password()}
                    onInput={(e) => setPassword(e.target.value)}
                    class="w-full pl-9 pr-9 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] placeholder-[#64748B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                    placeholder="Masukkan kata sandi Anda"
                    required
                  />
                  <button
                    type="button"
                    class="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] transition-colors"
                    onClick={() => setShowPassword(!showPassword())}
                  >
                    <Show when={showPassword()} fallback={<Eye class="w-4 h-4" />}>
                      <EyeOff class="w-4 h-4" />
                    </Show>
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div class="flex items-center justify-between text-xs animate-fade-in-up" style="animation-delay: 0.5s;">
                <label class="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe()}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    class="w-3 h-3 text-[#00A86B] border-[#E2E8F0] rounded focus:ring-[#00A86B]"
                  />
                  <span class="ml-1 text-[#64748B]">Ingat saya</span>
                </label>
                <a href="#" class="text-[#1E3A8A] hover:text-[#00A86B] font-medium">
                  Lupa kata sandi?
                </a>
              </div>

              {/* Error Message */}
              <Show when={error()}>
                <div class="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs animate-shake">
                  {error()}
                </div>
              </Show>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={authStore.isLoading}
                class="bg-gradient-to-r from-[#00A86B] to-[#1E3A8A] hover:from-[#00A86B]/90 hover:to-[#1E3A8A]/90 shadow-lg hover:shadow-xl backdrop-blur-sm w-full py-2.5 px-4 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm animate-fade-in-up"
                style=" animation-delay: 0.6s;"
              >
                <Show when={authStore.isLoading} fallback={
                  <>
                    <span>Masuk ke Unpam Bike</span>
                    <ArrowRight class="w-4 h-4 ml-2" />
                  </>
                }>
                  <div class="loading-spinner w-4 h-4 mr-2"></div>
                  Memproses...
                </Show>
              </button>
            </form>

            {/* Register Link */}
            <div class="mt-4 text-center animate-fade-in-up" style="animation-delay: 0.7s;">
              <p class="text-[#64748B] text-xs">
                Belum memiliki akun?{' '}
                <button 
                  type="button"
                  onClick={handleRegisterRedirect}
                  class="font-semibold hover:underline transition-colors duration-300 cursor-pointer text-[#1E3A8A] hover:text-[#00A86B]"
                >
                  Daftar di sini
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Background Image with Info */}
      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden slide-in-right animate-fade-in-right">
        {/* Overlay */}
        <div class="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/80 via-[#00A86B]/70 to-[#191970]"></div>
        
        {/* Content */}
        <div class="relative z-10 flex flex-col justify-center px-12 py-16 text-white">
          <div class="mb-8 animate-slide-up">
            <div class="w-20 h-20 bg-gradient-to-r from-[#00A86B] to-[#FFD700] rounded-full flex items-center justify-center mb-6 animate-fade-in">
              <Bike class="w-10 h-10 text-white" />
            </div>
            <h1 class="text-4xl font-bold mb-4 leading-tight animate-fade-in-up">
              SELAMAT DATANG DI
              <br />
              <span class="text-[#0dd11e] bg-gradient-to-r from-[#00A86B] to-[#FFD700] bg-clip-text text-transparent">Unpam BIKE</span>
            </h1>
            <p class="text-lg text-blue-100 mb-6 leading-relaxed animate-fade-in-up-delayed">
              Sistem bike sharing modern untuk kampus Unpam yang mendukung mobilitas civitas akademika dengan ramah lingkungan.
            </p>
          </div>

          {/* Features */}
          <div class="space-y-4">
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.2s;">
              <div class="w-10 h-10 bg-[#00A86B]/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <BarChart3 class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Monitor Real-time</h3>
                <p class="text-blue-200 text-sm">Pantau performa sepeda secara langsung</p>
              </div>
            </div>
            
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.4s;">
              <div class="w-10 h-10 bg-[#FFD700]/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <Shield class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Keamanan Terjamin</h3>
                <p class="text-blue-200 text-sm">Sistem keamanan enterprise-grade</p>
              </div>
            </div>
            
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.6s;">
              <div class="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <MapPin class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Pemetaan Kampus</h3>
                <p class="text-blue-200 text-sm">Navigasi mudah di seluruh area kampus</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div class="mt-8 grid grid-cols-3 gap-6 animate-fade-in-up hover-scale" style="animation-delay: 0.8s;">
            <div class="text-center">
              <div class="text-2xl font-bold text-white animate-count-up">1000+</div>
              <div class="text-blue-200 text-xs">Mahasiswa Aktif</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-white animate-count-up" style="animation-delay: 0.2s;">50+</div>
              <div class="text-blue-200 text-xs">Sepeda Tersedia</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-white animate-count-up" style="animation-delay: 0.4s;">24/7</div>
              <div class="text-blue-200 text-xs">Layanan</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 