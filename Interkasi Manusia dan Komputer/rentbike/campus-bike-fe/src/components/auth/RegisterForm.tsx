import { createSignal, Show, For, onMount } from 'solid-js';
import { useNavigate } from '@solidjs/router';
import { authStore } from '../../stores/authStore';
import { appStore } from '../../stores/appStore';
import { Eye, EyeOff, Building2, User, Lock, Mail, UserPlus, ArrowRight, CheckCircle, Zap, Clock, Shield, Bike } from 'lucide-solid';

export default function RegisterForm() {
  const navigate = useNavigate();
  const [name, setName] = createSignal('');
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [confirmPassword, setConfirmPassword] = createSignal('');
  const [selectedCompany, setSelectedCompany] = createSignal('');
  const [showPassword, setShowPassword] = createSignal(false);
  const [showConfirmPassword, setShowConfirmPassword] = createSignal(false);
  const [error, setError] = createSignal('');
  const [agreeTerms, setAgreeTerms] = createSignal(false);
  const [isPageLoaded, setIsPageLoaded] = createSignal(false);

  onMount(() => {
    // Ensure smooth page load
    setTimeout(() => setIsPageLoaded(true), 100);
  });

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError('');

    if (!name() || !email() || !password() || !confirmPassword() || !selectedCompany()) {
      setError('All fields are required');
      return;
    }

    if (password() !== confirmPassword()) {
      setError('Password and confirmation password do not match');
      return;
    }

    if (password().length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!agreeTerms()) {
      setError('You must agree to the terms and conditions');
      return;
    }

    const result = await authStore.register({
      name: name(),
      email: email(),
      password: password(),
      companyId: selectedCompany(),
    });

    if (result.success) {
      const company = appStore.getCompanyById(selectedCompany());
      if (company) {
        appStore.setCurrentCompany(company);
      }
      navigate('/dashboard');
    } else {
      setError(result.error || 'Registration failed');
    }
  };

  const passwordStrength = () => {
    const pwd = password();
    if (pwd.length === 0) return { strength: 0, text: '', color: '' };
    if (pwd.length < 6) return { strength: 25, text: 'Weak', color: 'bg-red-500' };
    if (pwd.length < 8) return { strength: 50, text: 'Fair', color: 'bg-yellow-500' };
    if (pwd.length >= 8 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) {
      return { strength: 100, text: 'Strong', color: 'bg-green-500' };
    }
    return { strength: 75, text: 'Good', color: 'bg-blue-500' };
  };

  const handleLoginRedirect = () => {
    // Smooth transition without page refresh
    setIsPageLoaded(false);
    const currentElement = document.querySelector('.slide-in-left');
    if (currentElement) {
      currentElement.classList.add('slide-out-left');
      setTimeout(() => {
        navigate('/login');
      }, 300);
    } else {
      setTimeout(() => {
        navigate('/login');
      }, 200);
    }
  };

  return (
    <div class={`min-h-screen flex overflow-hidden absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500 ease-in-out ${
      isPageLoaded() ? 'opacity-100' : 'opacity-0'
    }`}
    style="background-image: url('/bike-uin.webp');">
      {/* Left Side - Register Form with Islamic Blue Background */}
      <div class="w-full lg:w-1/2 bg-gradient-to-br from-[#1E3A8A] via-[#00A86B20] to-[#19197000] relative flex items-center justify-center p-6 slide-in-left animate-fade-in">
        {/* Animated Decorative Elements with Islamic Colors */}
        <div class="absolute inset-0 overflow-hidden">
          <div class="absolute top-10 right-10 w-20 h-20 bg-[#FFD700]/20 rounded-full blur-xl animate-float"></div>
          <div class="absolute bottom-20 left-10 w-16 h-16 bg-[#00A86B]/15 rounded-full blur-lg animate-float-delayed"></div>
          <div class="absolute top-1/2 left-1/4 w-12 h-12 bg-white/20 rounded-full blur-md animate-pulse-slow"></div>
        </div>

        <div class="relative z-10 w-full max-w-sm animate-slide-up">
          {/* Register Card */}
          <div class="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20 transform transition-all duration-500 hover:scale-105 hover-glow-blue">
          <div class="text-center mb-6">
            <div class="mb-4 flex justify-center">
              <div class="w-16 h-16 bg-gradient-to-r from-[#00A86B] to-[#1E3A8A] rounded-full flex items-center justify-center animate-fade-in">
                <UserPlus class="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 class="text-2xl font-bold mb-2 text-[#1E293B] animate-fade-in-up">Daftar Unpam Bike</h1>
            <p class="text-[#1E3A8A] text-sm animate-fade-in-up-delayed">Bergabunglah dengan komunitas bike sharing Unpam</p>
          </div>
            <form onSubmit={handleSubmit} class="space-y-3">
              {/* Company Selection */}
              <div class="animate-fade-in-up" style="animation-delay: 0.1s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Fakultas/Unit Kerja
                </label>
                <div class="relative">
                  <Building2 class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <select
                    value={selectedCompany()}
                    onChange={(e) => setSelectedCompany(e.target.value)}
                    class="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                    required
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

              {/* Name */}
              <div class="animate-fade-in-up" style="animation-delay: 0.2s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Nama Lengkap
                </label>
                <div class="relative">
                  <User class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <input
                    type="text"
                    value={name()}
                    onInput={(e) => setName(e.target.value)}
                    class="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] placeholder-[#64748B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                    placeholder="Masukkan nama lengkap Anda"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div class="animate-fade-in-up" style="animation-delay: 0.3s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Email Unpam
                </label>
                <div class="relative">
                  <Mail class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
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
                    placeholder="Kata sandi (min. 6 karakter)"
                    required
                    minLength={6}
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
                
                {/* Password Strength Indicator */}
                <Show when={password().length > 0}>
                  <div class="mt-1 animate-fade-in">
                    <div class="flex items-center justify-between text-xs text-[#64748B] mb-1">
                      <span>Kekuatan</span>
                      <span class={`font-medium ${
                        passwordStrength().strength >= 75 ? 'text-[#00A86B]' :
                        passwordStrength().strength >= 50 ? 'text-[#F59E0B]' :
                        'text-[#EF4444]'
                      }`}>{passwordStrength().text}</span>
                    </div>
                    <div class="w-full bg-[#E2E8F0] rounded-full h-1.5">
                      <div 
                        class={`h-1.5 rounded-full transition-all duration-500 ${
                          passwordStrength().strength >= 75 ? 'bg-[#00A86B]' :
                          passwordStrength().strength >= 50 ? 'bg-[#F59E0B]' :
                          'bg-[#EF4444]'
                        }`}
                        style={`width: ${passwordStrength().strength}%`}
                      ></div>
                    </div>
                  </div>
                </Show>
              </div>

              {/* Confirm Password */}
              <div class="animate-fade-in-up" style="animation-delay: 0.5s;">
                <label class="block text-xs font-medium text-[#1E293B] mb-1">
                  Konfirmasi Kata Sandi
                </label>
                <div class="relative">
                  <Lock class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <input
                    type={showConfirmPassword() ? 'text' : 'password'}
                    value={confirmPassword()}
                    onInput={(e) => setConfirmPassword(e.target.value)}
                    class="w-full pl-9 pr-9 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B]/20 focus:border-[#00A86B] text-[#1E293B] placeholder-[#64748B] text-sm transition-all duration-300 hover:border-[#1E3A8A]"
                    placeholder="Ulangi kata sandi"
                    required
                  />
                  <button
                    type="button"
                    class="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] transition-colors"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword())}
                  >
                    <Show when={showConfirmPassword()} fallback={<Eye class="w-4 h-4" />}>
                      <EyeOff class="w-4 h-4" />
                    </Show>
                  </button>
                </div>
                
                {/* Password Match Indicator */}
                <Show when={confirmPassword().length > 0}>
                  <div class="mt-1 flex items-center text-xs animate-fade-in">
                    <Show when={password() === confirmPassword() && confirmPassword().length > 0} fallback={
                      <span class="text-[#EF4444] flex items-center">
                        <div class="w-3 h-3 rounded-full bg-red-100 border border-red-300 mr-1 flex items-center justify-center">
                          <div class="w-1.5 h-1.5 bg-[#EF4444] rounded-full"></div>
                        </div>
                        Kata sandi tidak cocok
                      </span>
                    }>
                      <span class="text-[#00A86B] flex items-center">
                        <CheckCircle class="w-3 h-3 mr-1" />
                        Kata sandi cocok
                      </span>
                    </Show>
                  </div>
                </Show>
              </div>

              {/* Terms Agreement */}
              <div class="flex items-start space-x-2 animate-fade-in-up" style="animation-delay: 0.6s;">
                <input
                  type="checkbox"
                  checked={agreeTerms()}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  class="w-3 h-3 text-[#00A86B] border-[#E2E8F0] rounded focus:ring-[#00A86B] mt-0.5"
                  required
                />
                <label class="text-xs text-[#64748B] leading-relaxed">
                  Saya menyetujui{' '}
                  <a href="#" class="text-[#1E3A8A] hover:text-[#00A86B] font-medium">
                    Syarat & Ketentuan
                  </a>{' '}
                  dan{' '}
                  <a href="#" class="text-[#1E3A8A] hover:text-[#00A86B] font-medium">
                    Kebijakan Privasi
                  </a>{' '}
                  Unpam Bike
                </label>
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
                class="bg-gradient-to-r from-[#00A86B] to-[#1E3A8A] hover:from-[#00A86B]/90 hover:to-[#1E3A8A]/90 w-full py-2.5 px-4 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm animate-fade-in-up"
                style="animation-delay: 0.7s;"
              >
                <Show when={authStore.isLoading} fallback={
                  <>
                    <span>Daftar Sekarang</span>
                    <ArrowRight class="w-4 h-4 ml-2" />
                  </>
                }>
                  <div class="loading-spinner w-4 h-4 mr-2"></div>
                  Memproses...
                </Show>
              </button>
            </form>

            {/* Login Link */}
            <div class="mt-4 text-center animate-fade-in-up" style="animation-delay: 0.8s;">
              <p class="text-[#64748B] text-xs">
                Sudah memiliki akun?{' '}
                <button 
                  type="button"
                  onClick={handleLoginRedirect}
                  class="font-semibold hover:underline transition-colors duration-300 cursor-pointer text-[#1E3A8A] hover:text-[#00A86B]"
                >
                  Masuk di sini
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
            <div class="w-20 h-20 bg-gradient-to-r from-[#FFD700] to-[#00A86B] rounded-full flex items-center justify-center mb-6 animate-fade-in">
              <Bike class="w-10 h-10 text-white" />
            </div>
            <h1 class="text-4xl font-bold mb-4 leading-tight animate-fade-in-up">
              BERGABUNG
              <br />
              <span class="text-[#0dd11e] bg-gradient-to-r from-[#00A86B] to-[#FFD700] bg-clip-text text-transparent">Unpam BIKE</span>
            </h1>
            <p class="text-lg text-blue-100 mb-6 leading-relaxed animate-fade-in-up-delayed">
              Bergabunglah dengan revolusi transportasi hijau di kampus Unpam dan rasakan kemudahan mobilitas yang ramah lingkungan.
            </p>
          </div>

          {/* Benefits */}
          <div class="space-y-4">
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.2s;">
              <div class="w-10 h-10 bg-[#00A86B]/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <Zap class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Pendaftaran Cepat</h3>
                <p class="text-blue-200 text-sm">Mulai dalam hitungan menit, bukan hari</p>
              </div>
            </div>
            
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.4s;">
              <div class="w-10 h-10 bg-[#FFD700]/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <Clock class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Akses 24/7</h3>
                <p class="text-blue-200 text-sm">Gunakan sepeda kapan saja, di mana saja</p>
              </div>
            </div>
            
            <div class="flex items-center space-x-3 animate-slide-in-right hover-scale" style="animation-delay: 0.6s;">
              <div class="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center animate-pulse-slow">
                <Shield class="w-5 h-5" />
              </div>
              <div>
                <h3 class="font-semibold">Keamanan Terjamin</h3>
                <p class="text-blue-200 text-sm">Tim dukungan kami siap membantu Anda</p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          {/* <div class="mt-8 p-4 bg-white/10 rounded-xl backdrop-blur-sm animate-fade-in-up hover-scale" style="animation-delay: 0.8s;">
            <div class="flex items-center mb-3">
              <div class="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div class="w-3 h-3 text-yellow-400 fill-current animate-twinkle" style={`animation-delay: ${i * 0.1}s;`}>⭐</div>
                ))}
              </div>
              <span class="ml-2 text-xs text-blue-200">5.0 from 500+ reviews</span>
            </div>
            <p class="text-blue-100 italic text-sm">
              "RELOGICA transformed how we manage assets. Efficiency increased by 300% in the first 6 months."
            </p>
            <div class="mt-3 text-xs text-blue-200">
              - CEO PT. Advanced Technology
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
} 