import { Component, createSignal, Show, For, onMount } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Phone,
  MapPin,
  Calendar,
  UserPlus,
  ArrowRight,
  ArrowLeft,
  Check,
  Shield,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Clock,
  Bike,
  Leaf,
  Home
} from 'lucide-solid';

const Register: Component = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = createSignal(1);
  const [isLoading, setIsLoading] = createSignal(false);
  const [currentTime, setCurrentTime] = createSignal(new Date());
  
  // Form data
  const [formData, setFormData] = createSignal({
    // Step 1: Personal Info
    fullName: '',
    email: '',
    nim: '',
    faculty: '',
    
    // Step 2: Security
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    agreePrivacy: false
  });
  
  const [showPassword, setShowPassword] = createSignal(false);
  const [showConfirmPassword, setShowConfirmPassword] = createSignal(false);
  const [passwordStrength, setPasswordStrength] = createSignal(0);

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

  const faculties = [
    'Fakultas Syariah dan Hukum',
    'Fakultas Ilmu Tarbiyah dan Keguruan',
    'Fakultas Ushuluddin',
    'Fakultas Adab dan Humaniora',
    'Fakultas Dakwah dan Ilmu Komunikasi',
    'Fakultas Dirasat Islamiyah',
    'Fakultas Ilmu Komputer',
    'Fakultas Ekonomi dan Bisnis',
    'Fakultas Ilmu Sosial dan Ilmu Politik',
    'Fakultas Psikologi',
    'Fakultas Kedokteran dan Ilmu Kesehatan'
  ];

  const steps = [
    { number: 1, title: 'Info Civitas', icon: User },
    { number: 2, title: 'Keamanan', icon: Shield }
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Check password strength
    if (field === 'password') {
      const strength = calculatePasswordStrength(value);
      setPasswordStrength(strength);
    }
  };

  const calculatePasswordStrength = (password: string): number => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength() < 25) return 'bg-red-500';
    if (passwordStrength() < 50) return 'bg-amber-500';
    if (passwordStrength() < 75) return 'bg-blue-500';
    return 'bg-emerald-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength() < 25) return 'Lemah';
    if (passwordStrength() < 50) return 'Sedang';
    if (passwordStrength() < 75) return 'Kuat';
    return 'Sangat Kuat';
  };

  const nextStep = () => {
    if (currentStep() < 2) {
      setCurrentStep(currentStep() + 1);
    }
  };

  const prevStep = () => {
    if (currentStep() > 1) {
      setCurrentStep(currentStep() - 1);
    }
  };

  const handleRegister = async (e: Event) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate registration process
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 2500);
  };

  const isStepComplete = (step: number) => {
    const data = formData();
    switch (step) {
      case 1:
        return data.fullName && data.email && data.nim && data.faculty;
      case 2:
        return data.password && data.confirmPassword && data.agreeTerms && data.agreePrivacy && 
               data.password === data.confirmPassword;
      default:
        return false;
    }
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
        <div class="w-full max-w-md">
          {/* Logo & Welcome Section */}
          <div class="text-center mb-3 animate-slide-up">
            <div class="relative mb-3">
              <div class="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 via-emerald-600 to-amber-600 rounded-xl shadow-2xl animate-float relative overflow-hidden">
                <div class="absolute inset-0 bg-white/20 rounded-xl transform rotate-45 scale-150"></div>
                <Bike size={20} class="text-white relative z-10" />
                <div class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-amber-400 rounded-full flex items-center justify-center">
                  <Leaf size={6} class="text-white" />
                </div>
              </div>
            </div>
            
            <h1 class="text-xl font-bold text-white mb-1 font-display">
              Bergabung dengan UNPAM Bike! 🚴‍♂️
            </h1>
            <p class="text-white/80 text-xs font-medium">
              Assalamu'alaikum, Mari daftar sebagai civitas akademika UNPAM Tangsel
            </p>
          </div>

          {/* Progress Steps */}
          <div class="flex items-center justify-center mb-3 animate-slide-up" style="animation-delay: 0.1s">
            <div class="flex items-center space-x-3">
              <For each={steps}>
                {(step, index) => (
                  <>
                    <div class={`flex items-center space-x-2 ${
                      currentStep() === step.number ? 'scale-110' : ''
                    } transition-all duration-300`}>
                      <div class={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                        currentStep() === step.number
                          ? 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white shadow-lg'
                          : isStepComplete(step.number)
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/50 text-white/60 border-2 border-white/30'
                      }`}>
                        <Show when={isStepComplete(step.number) && currentStep() !== step.number} fallback={
                          <step.icon size={10} />
                        }>
                          <Check size={10} />
                        </Show>
                      </div>
                      <div class="hidden sm:block">
                        <p class={`text-xs font-bold ${
                          currentStep() === step.number ? 'text-amber-300' : 'text-white/80'
                        }`}>
                          {step.title}
                        </p>
                      </div>
                    </div>
                    <Show when={index() < steps.length - 1}>
                      <div class={`w-8 h-0.5 rounded-full transition-all duration-500 ${
                        isStepComplete(step.number) ? 'bg-emerald-400' : 'bg-white/30'
                      }`}></div>
                    </Show>
                  </>
                )}
              </For>
            </div>
          </div>

          {/* Registration Form */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl border border-white/30 animate-slide-up relative overflow-hidden" style="animation-delay: 0.2s">
            {/* Additional glassmorphism layer */}
            <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-2xl"></div>
            <div class="relative z-10">
              <form onSubmit={handleRegister}>
                {/* Step 1: Personal Information */}
                <Show when={currentStep() === 1}>
                  <div class="space-y-3 animate-slide-up">
                    <div class="text-center mb-3">
                      <h2 class="text-sm font-bold text-white mb-1">Informasi Civitas Akademika</h2>
                      <p class="text-white/70 text-xs">Masukkan data diri sesuai identitas UNPAM Tangsel</p>
                    </div>

                    {/* Full Name */}
                    <div class="space-y-1">
                      <label class="block text-xs font-semibold text-white/90">
                        Nama Lengkap *
                      </label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User size={12} class="text-white/60" />
                        </div>
                        <input
                          type="text"
                          value={formData().fullName}
                          onInput={(e) => updateFormData('fullName', e.target.value)}
                          placeholder="Nama lengkap sesuai KTP"
                          class="w-full pl-9 pr-3 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div class="space-y-1">
                      <label class="block text-xs font-semibold text-white/90">
                        Email UNPAM *
                      </label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail size={12} class="text-white/60" />
                        </div>
                        <input
                          type="email"
                          value={formData().email}
                          onInput={(e) => updateFormData('email', e.target.value)}
                          placeholder="nama@student.uinjkt.ac.id"
                          class="w-full pl-9 pr-3 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                          required
                        />
                      </div>
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                      {/* NIM */}
                      <div class="space-y-1">
                        <label class="block text-xs font-semibold text-white/90">
                          NIM/NIP *
                        </label>
                        <div class="relative">
                          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar size={12} class="text-white/60" />
                          </div>
                          <input
                            type="text"
                            value={formData().nim}
                            onInput={(e) => updateFormData('nim', e.target.value)}
                            placeholder="11220001"
                            class="w-full pl-9 pr-3 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                            required
                          />
                        </div>
                      </div>

                      {/* Faculty */}
                      <div class="space-y-1">
                        <label class="block text-xs font-semibold text-white/90">
                          Fakultas *
                        </label>
                        <div class="relative">
                          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Home size={12} class="text-white/60" />
                          </div>
                          <select
                            value={formData().faculty}
                            onChange={(e) => updateFormData('faculty', e.target.value)}
                            class="w-full pl-9 pr-3 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium bg-white/10 backdrop-blur-sm text-white appearance-none"
                            required
                          >
                            <option value="" class="text-slate-900">Pilih Fakultas</option>
                            <For each={faculties}>
                              {(faculty) => (
                                <option value={faculty} class="text-slate-900">{faculty}</option>
                              )}
                            </For>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </Show>

                {/* Step 2: Security */}
                <Show when={currentStep() === 2}>
                  <div class="space-y-3 animate-slide-up">
                    <div class="text-center mb-3">
                      <h2 class="text-sm font-bold text-white mb-1">Keamanan Akun</h2>
                      <p class="text-white/70 text-xs">Buat password yang kuat untuk melindungi akun Anda</p>
                    </div>

                    {/* Password */}
                    <div class="space-y-1">
                      <label class="block text-xs font-semibold text-white/90">
                        Password *
                      </label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock size={12} class="text-white/60" />
                        </div>
                        <input
                          type={showPassword() ? 'text' : 'password'}
                          value={formData().password}
                          onInput={(e) => updateFormData('password', e.target.value)}
                          placeholder="Minimal 8 karakter"
                          class="w-full pl-9 pr-9 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword())}
                          class="absolute inset-y-0 right-0 pr-3 flex items-center text-white/60 hover:text-white/80 transition-colors"
                        >
                          <Show when={showPassword()} fallback={<Eye size={12} />}>
                            <EyeOff size={12} />
                          </Show>
                        </button>
                      </div>
                      
                      {/* Password Strength Indicator */}
                      <Show when={formData().password}>
                        <div class="space-y-1">
                          <div class="flex items-center justify-between text-xs">
                            <span class="text-white/70">Kekuatan:</span>
                            <span class={`font-bold text-xs ${
                              passwordStrength() < 50 ? 'text-red-300' : 
                              passwordStrength() < 75 ? 'text-amber-300' : 'text-emerald-300'
                            }`}>
                              {getPasswordStrengthText()}
                            </span>
                          </div>
                          <div class="w-full bg-white/20 rounded-full h-1">
                            <div 
                              class={`h-1 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                              style={`width: ${passwordStrength()}%`}
                            />
                          </div>
                        </div>
                      </Show>
                    </div>

                    {/* Confirm Password */}
                    <div class="space-y-1">
                      <label class="block text-xs font-semibold text-white/90">
                        Konfirmasi Password *
                      </label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock size={12} class="text-white/60" />
                        </div>
                        <input
                          type={showConfirmPassword() ? 'text' : 'password'}
                          value={formData().confirmPassword}
                          onInput={(e) => updateFormData('confirmPassword', e.target.value)}
                          placeholder="Ulangi password"
                          class="w-full pl-9 pr-9 py-2.5 border border-white/30 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30 transition-all duration-300 text-xs font-medium placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword())}
                          class="absolute inset-y-0 right-0 pr-3 flex items-center text-white/60 hover:text-white/80 transition-colors"
                        >
                          <Show when={showConfirmPassword()} fallback={<Eye size={12} />}>
                            <EyeOff size={12} />
                          </Show>
                        </button>
                      </div>
                      
                      {/* Password Match Indicator */}
                      <Show when={formData().confirmPassword}>
                        <div class={`flex items-center space-x-1 text-xs ${
                          formData().password === formData().confirmPassword ? 'text-emerald-300' : 'text-red-300'
                        }`}>
                          <Show when={formData().password === formData().confirmPassword} fallback={<AlertCircle size={10} />}>
                            <CheckCircle size={10} />
                          </Show>
                          <span class="text-xs">
                            {formData().password === formData().confirmPassword ? 'Password cocok' : 'Password tidak cocok'}
                          </span>
                        </div>
                      </Show>
                    </div>

                    {/* Terms and Privacy */}
                    <div class="space-y-2">
                      <label class="flex items-start space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData().agreeTerms}
                          onChange={(e) => updateFormData('agreeTerms', e.target.checked)}
                          class="w-3 h-3 text-blue-400 border border-white/30 rounded focus:ring-1 focus:ring-blue-400/30 transition-all bg-white/10 mt-0.5"
                          required
                        />
                        <span class="text-xs text-white/90">
                          Saya menyetujui{' '}
                          <A href="/terms" class="text-amber-300 hover:underline font-medium">
                            Syarat & Ketentuan
                          </A>{' '}
                          UNPAM Bike *
                        </span>
                      </label>
                      
                      <label class="flex items-start space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData().agreePrivacy}
                          onChange={(e) => updateFormData('agreePrivacy', e.target.checked)}
                          class="w-3 h-3 text-blue-400 border border-white/30 rounded focus:ring-1 focus:ring-blue-400/30 transition-all bg-white/10 mt-0.5"
                          required
                        />
                        <span class="text-xs text-white/90">
                          Saya menyetujui{' '}
                          <A href="/privacy" class="text-amber-300 hover:underline font-medium">
                            Kebijakan Privasi
                          </A>{' '}
                          yang berlaku *
                        </span>
                      </label>
                    </div>
                  </div>
                </Show>

                {/* Navigation Buttons */}
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-white/20">
                  <Show when={currentStep() > 1}>
                    <button
                      type="button"
                      onClick={prevStep}
                      class="flex items-center space-x-1 px-3 py-2 rounded-lg border border-white/30 text-white/90 hover:border-white/50 hover:text-white transition-all duration-300 font-medium text-xs"
                    >
                      <ArrowLeft size={12} />
                      <span>Kembali</span>
                    </button>
                  </Show>

                  <Show when={currentStep() < 2} fallback={
                    <button
                      type="submit"
                      disabled={isLoading() || !isStepComplete(2)}
                      class={`px-4 py-2.5 rounded-lg font-semibold text-xs transition-all duration-300 ml-auto ${
                        isLoading() || !isStepComplete(2)
                          ? 'bg-white/20 cursor-not-allowed text-white/60' 
                          : 'bg-gradient-to-r from-emerald-500/80 to-blue-500/80 hover:from-emerald-600/90 hover:to-blue-600/90 shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm text-white'
                      }`}
                    >
                      <Show when={isLoading()} fallback={
                        <div class="flex items-center justify-center space-x-1">
                          <UserPlus size={14} />
                          <span>Daftar Sekarang</span>
                          <Sparkles size={10} />
                        </div>
                      }>
                        <div class="flex items-center justify-center space-x-1">
                          <div class="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Membuat akun...</span>
                        </div>
                      </Show>
                    </button>
                  }>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStepComplete(currentStep())}
                      class={`flex items-center space-x-1 px-3 py-2 rounded-lg font-medium transition-all duration-300 ml-auto text-xs ${
                        isStepComplete(currentStep())
                          ? 'bg-gradient-to-r from-blue-500/80 to-emerald-500/80 hover:from-blue-600/90 hover:to-emerald-600/90 text-white shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm'
                          : 'bg-white/20 text-white/60 cursor-not-allowed'
                      }`}
                    >
                      <span>Lanjutkan</span>
                      <ArrowRight size={12} />
                    </button>
                  </Show>
                </div>
              </form>
            </div>
          </div>

          {/* Login Link */}
          <div class="text-center mt-3 animate-slide-up" style="animation-delay: 0.4s">
            <p class="text-white/80 font-medium text-xs">
              Sudah terdaftar sebagai civitas akademika?{' '}
              <A href="/login" class="font-semibold text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center group">
                Masuk sekarang
                <ArrowRight size={10} class="ml-1 group-hover:translate-x-1 transition-transform" />
              </A>
            </p>
          </div>

          {/* Footer Info */}
          <div class="text-center mt-2 space-y-1 animate-slide-up" style="animation-delay: 0.6s">
            <p class="text-xs text-white/60">
              Dengan mendaftar, Anda menyetujui{' '}
              <A href="/terms" class="text-amber-300 hover:underline">Syarat & Ketentuan</A>{' '}
              dan{' '}
              <A href="/privacy" class="text-amber-300 hover:underline">Kebijakan Privasi</A>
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

export default Register; 