import { Component, createSignal, onMount, onCleanup, Show } from 'solid-js';
import { A } from '@solidjs/router';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Square, 
  MapPin, 
  Clock, 
  Battery, 
  Zap,
  Route,
  Target,
  TrendingUp,
  Activity,
  Heart,
  Leaf,
  AlertTriangle,
  Shield,
  Navigation,
  Phone,
  Lock,
  Unlock,
  Camera,
  Sun,
  Moon,
  Wind,
  Cloud,
  Bike,
  Timer,
  Gauge,
  Star,
  Award,
  CheckCircle,
  Bell,
  Settings
} from 'lucide-solid';

interface RideStats {
  duration: string;
  distance: string;
  avgSpeed: string;
  maxSpeed: string;
  calories: number;
  co2Saved: string;
  ecoPoints: number;
}

interface BikeInfo {
  id: string;
  batteryLevel: number;
  condition: 'excellent' | 'good' | 'fair';
  type: 'standard' | 'electric' | 'premium';
}

interface SafetyAlert {
  id: string;
  type: 'boundary' | 'speed' | 'battery' | 'prayer' | 'maintenance';
  message: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
}

const ActiveRide: Component = () => {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [rideStartTime] = createSignal(new Date(Date.now() - 25 * 60 * 1000)); // Started 25 min ago
  const [isRiding, setIsRiding] = createSignal(true);
  const [isPaused, setIsPaused] = createSignal(false);
  const [showEndConfirm, setShowEndConfirm] = createSignal(false);
  const [lockScreenShown, setLockScreenShown] = createSignal(false);

  // Prayer times
  const prayerTimes = {
    fajr: '04:45',
    dhuhr: '12:15', 
    asr: '15:30',
    maghrib: '18:20',
    isha: '19:35'
  };

  const [rideStats, setRideStats] = createSignal<RideStats>({
    duration: '25:32',
    distance: '6.8 km',
    avgSpeed: '16.2 km/h',
    maxSpeed: '22.1 km/h',
    calories: 184,
    co2Saved: '2.1 kg',
    ecoPoints: 45
  });

  const [bikeInfo] = createSignal<BikeInfo>({
    id: 'B201',
    batteryLevel: 78,
    condition: 'excellent',
    type: 'electric'
  });

  const [safetyAlerts, setSafetyAlerts] = createSignal<SafetyAlert[]>([
    {
      id: '1',
      type: 'prayer',
      message: 'Waktu Ashar dalam 15 menit. Siapkan tempat sholat?',
      severity: 'medium',
      timestamp: new Date(Date.now() - 2 * 60 * 1000)
    }
  ]);

  const [currentLocation] = createSignal({
    lat: -6.2936,
    lng: 106.8185,
    address: 'Jl. Ir. H. Djuanda No.95, Ciputat Tim., Ciputat'
  });

  onMount(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      
      // Update ride stats every minute
      if (isRiding() && !isPaused()) {
        const newDuration = formatDuration(Date.now() - rideStartTime().getTime());
        setRideStats(prev => ({
          ...prev,
          duration: newDuration
        }));
      }
    }, 1000);
    
    return () => clearInterval(interval);
  });

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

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

  const getBatteryColor = (level: number) => {
    if (level >= 60) return 'text-emerald-400';
    if (level >= 30) return 'text-amber-400';
    return 'text-red-400';
  };

  const getBikeTypeIcon = (type: string) => {
    switch (type) {
      case 'premium': return Star;
      case 'electric': return Zap;
      case 'standard': return Bike;
      default: return Bike;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500/20 border-red-400/30 text-red-300';
      case 'medium': return 'bg-amber-500/20 border-amber-400/30 text-amber-300';
      case 'low': return 'bg-blue-500/20 border-blue-400/30 text-blue-300';
      default: return 'bg-white/20 border-white/30 text-white';
    }
  };

  const pauseRide = () => {
    setIsPaused(!isPaused());
  };

  const endRide = () => {
    setShowEndConfirm(true);
  };

  const confirmEndRide = () => {
    setIsRiding(false);
    setShowEndConfirm(false);
    // Navigate to completion page
    alert('Perjalanan selesai! Terima kasih telah menggunakan UNPAM Bike.');
  };

  const dismissAlert = (alertId: string) => {
    setSafetyAlerts(prev => prev.filter(alert => alert.id !== alertId));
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
      </div>

      {/* Header */}
      <div class="relative z-10 px-4 pt-6 pb-4">
        <div class="max-w-md mx-auto">
          <div class="flex items-center justify-between mb-4 animate-slide-down">
            <button
              onClick={() => setLockScreenShown(true)}
              class="bg-white/15 backdrop-blur-xl rounded-full p-2 border border-white/30 hover:bg-white/25 transition-all"
            >
              <Lock size={18} class="text-white/90" />
            </button>
            
            <div class="text-center">
              <h1 class="font-bold text-white text-base">Perjalanan Aktif</h1>
              <p class="text-xs text-white/80">Sepeda {bikeInfo().id} • {bikeInfo().type}</p>
            </div>
            
            {/* Prayer Time */}
            <div class="bg-white/15 backdrop-blur-xl rounded-full px-3 py-1.5 border border-white/30">
              <div class="flex items-center space-x-2 text-white/90">
                <Clock size={10} class="text-amber-300" />
                <span class="text-xs font-bold">{getCurrentPrayerInfo().nextTime}</span>
              </div>
            </div>
          </div>

          {/* Status Bar */}
          <div class="flex items-center justify-between mb-4 animate-slide-up">
            <div class="flex items-center space-x-3">
              <div class={`flex items-center space-x-1 px-3 py-1 rounded-full ${isRiding() && !isPaused() ? 'bg-emerald-500/20 border-emerald-400/30' : 'bg-amber-500/20 border-amber-400/30'} border`}>
                {isRiding() && !isPaused() ? (
                  <>
                    <Play size={10} class="text-emerald-300" />
                    <span class="text-xs font-bold text-emerald-300">Berkendara</span>
                  </>
                ) : (
                  <>
                    <Pause size={10} class="text-amber-300" />
                    <span class="text-xs font-bold text-amber-300">Terjeda</span>
                  </>
                )}
              </div>
              
              {/* Battery Status */}
              <div class="flex items-center space-x-1">
                <Battery size={12} class={getBatteryColor(bikeInfo().batteryLevel)} />
                <span class={`text-xs font-bold ${getBatteryColor(bikeInfo().batteryLevel)}`}>
                  {bikeInfo().batteryLevel}%
                </span>
              </div>
            </div>

            {/* Emergency Button */}
            <button class="bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 rounded-full p-2 transition-all">
              <Phone size={14} class="text-red-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Safety Alerts */}
      <Show when={safetyAlerts().length > 0}>
        <div class="relative z-10 px-4 mb-4">
          <div class="max-w-md mx-auto space-y-2">
            {safetyAlerts().map(alert => (
              <div class={`rounded-xl p-3 border backdrop-blur-xl ${getAlertColor(alert.severity)} animate-slide-up`}>
                <div class="flex items-start justify-between">
                  <div class="flex items-start space-x-2 flex-1">
                    <Bell size={14} class="mt-0.5" />
                    <div>
                      <p class="text-xs font-semibold">{alert.message}</p>
                      <p class="text-xs opacity-75 mt-1">
                        {alert.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    class="text-current opacity-60 hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Show>

      {/* Main Stats */}
      <div class="relative z-10 px-4 mb-4">
        <div class="max-w-md mx-auto">
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-5 shadow-2xl border border-white/30 animate-slide-up" style="animation-delay: 0.1s">
            <div class="text-center text-white mb-4">
              <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-emerald-500/30 via-blue-500/30 to-amber-500/30 rounded-full flex items-center justify-center">
                <Timer size={24} class="text-white" />
              </div>
              <h2 class="text-2xl font-bold font-display">{rideStats().duration}</h2>
              <p class="text-xs text-white/80">Durasi Perjalanan</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="text-center">
                <div class="w-10 h-10 mx-auto mb-2 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Route size={14} class="text-emerald-300" />
                </div>
                <p class="text-sm font-bold text-white">{rideStats().distance}</p>
                <p class="text-xs text-white/70">Jarak</p>
              </div>
              <div class="text-center">
                <div class="w-10 h-10 mx-auto mb-2 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Gauge size={14} class="text-blue-300" />
                </div>
                <p class="text-sm font-bold text-white">{rideStats().avgSpeed}</p>
                <p class="text-xs text-white/70">Kecepatan</p>
              </div>
              <div class="text-center">
                <div class="w-10 h-10 mx-auto mb-2 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <Heart size={14} class="text-red-300" />
                </div>
                <p class="text-sm font-bold text-white">{rideStats().calories}</p>
                <p class="text-xs text-white/70">Kalori</p>
              </div>
              <div class="text-center">
                <div class="w-10 h-10 mx-auto mb-2 bg-amber-500/20 rounded-lg flex items-center justify-center">
                  <Leaf size={14} class="text-amber-300" />
                </div>
                <p class="text-sm font-bold text-white">{rideStats().co2Saved}</p>
                <p class="text-xs text-white/70">CO2 Saved</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Speed & Performance */}
      <div class="relative z-10 px-4 mb-4">
        <div class="max-w-md mx-auto">
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-lg border border-white/30 animate-slide-up" style="animation-delay: 0.2s">
            <h3 class="font-bold text-white mb-3 text-sm flex items-center">
              <TrendingUp size={14} class="mr-2 text-blue-300" />
              Performa & Keamanan
            </h3>
            
            <div class="grid grid-cols-3 gap-3 mb-4">
              <div class="bg-white/10 rounded-xl p-3 text-center">
                <p class="text-lg font-bold text-white">{rideStats().maxSpeed}</p>
                <p class="text-xs text-white/70">Max Speed</p>
              </div>
              <div class="bg-white/10 rounded-xl p-3 text-center">
                <p class="text-lg font-bold text-emerald-300">Safe</p>
                <p class="text-xs text-white/70">Status</p>
              </div>
              <div class="bg-white/10 rounded-xl p-3 text-center">
                <p class="text-lg font-bold text-amber-300">{rideStats().ecoPoints}</p>
                <p class="text-xs text-white/70">Eco Points</p>
              </div>
            </div>

            {/* Campus Boundary Status */}
            <div class="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-3">
              <div class="flex items-center space-x-2">
                <Shield size={14} class="text-emerald-300" />
                <div class="flex-1">
                  <p class="text-xs font-semibold text-emerald-300">Dalam Area Kampus</p>
                  <p class="text-xs text-emerald-300/80">Universitas Pamulang</p>
                </div>
                <CheckCircle size={14} class="text-emerald-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Location Info */}
      <div class="relative z-10 px-4 mb-6">
        <div class="max-w-md mx-auto">
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-lg border border-white/30 animate-slide-up" style="animation-delay: 0.3s">
            <h3 class="font-bold text-white mb-3 text-sm flex items-center">
              <MapPin size={14} class="mr-2 text-emerald-300" />
              Lokasi Saat Ini
            </h3>
            
            <div class="space-y-3">
              <div class="bg-white/10 rounded-xl p-3">
                <p class="text-xs font-semibold text-white">{currentLocation().address}</p>
                <p class="text-xs text-white/70 mt-1">
                  {currentLocation().lat.toFixed(6)}, {currentLocation().lng.toFixed(6)}
                </p>
              </div>
              
              <div class="flex space-x-2">
                <button class="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center">
                  <Navigation size={12} class="mr-1" />
                  Navigasi
                </button>
                <button class="flex-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center">
                  <Camera size={12} class="mr-1" />
                  Foto Lokasi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div class="relative z-10 px-4 pb-20">
        <div class="max-w-md mx-auto">
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 shadow-lg border border-white/30 animate-slide-up" style="animation-delay: 0.4s">
            <div class="flex space-x-3">
              <button
                onClick={pauseRide}
                class={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center ${
                  isPaused() 
                    ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30' 
                    : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/30'
                }`}
              >
                {isPaused() ? (
                  <>
                    <Play size={16} class="mr-2" />
                    Lanjutkan
                  </>
                ) : (
                  <>
                    <Pause size={16} class="mr-2" />
                    Jeda
                  </>
                )}
              </button>
              
              <button
                onClick={endRide}
                class="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center border border-red-400/30"
              >
                <Square size={16} class="mr-2" />
                Selesai
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* End Ride Confirmation Modal */}
      <Show when={showEndConfirm()}>
        <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 max-w-sm w-full animate-slide-up">
            <div class="text-center text-white">
              <div class="w-16 h-16 mx-auto mb-4 bg-amber-500/20 rounded-full flex items-center justify-center">
                <AlertTriangle size={24} class="text-amber-300" />
              </div>
              <h3 class="text-lg font-bold mb-2">Selesaikan Perjalanan?</h3>
              <p class="text-sm text-white/80 mb-6">
                Pastikan Anda sudah parkir sepeda di area yang tersedia dengan rapi.
              </p>
              
              <div class="space-y-3">
                <button
                  onClick={confirmEndRide}
                  class="w-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 py-3 rounded-xl font-semibold text-sm transition-all border border-emerald-400/30"
                >
                  Ya, Selesaikan
                </button>
                <button
                  onClick={() => setShowEndConfirm(false)}
                  class="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-semibold text-sm transition-all border border-white/30"
                >
                  Batalkan
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* Lock Screen Modal */}
      <Show when={lockScreenShown()}>
        <div class="fixed inset-0 bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 flex items-center justify-center z-50">
          <div class="text-center text-white p-8">
            <div class="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
              <Lock size={32} class="text-white" />
            </div>
            <h2 class="text-xl font-bold mb-2">Layar Terkunci</h2>
            <p class="text-sm text-white/80 mb-8">Ketuk untuk membuka kunci</p>
            
            <button
              onClick={() => setLockScreenShown(false)}
              class="bg-white/20 hover:bg-white/30 border border-white/30 rounded-full p-4 transition-all"
            >
              <Unlock size={24} class="text-white" />
            </button>
            
            <div class="mt-8 text-xs text-white/70">
              Perjalanan tetap aktif • {rideStats().duration}
            </div>
          </div>
        </div>
      </Show>

      <style>{`
        @keyframes unpam-float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes unpam-slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes unpam-slide-down {
          from { 
            opacity: 0; 
            transform: translateY(-30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-float-slow {
          animation: unpam-float-slow 8s ease-in-out infinite;
        }
        
        .animate-slide-up {
          animation: unpam-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: unpam-slide-down 0.6s ease-out forwards;
        }
        
        .font-display {
          font-family: 'Poppins', sans-serif;
        }
        
        .backdrop-blur-2xl {
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
        }
      `}</style>
    </div>
  );
};

export default ActiveRide;