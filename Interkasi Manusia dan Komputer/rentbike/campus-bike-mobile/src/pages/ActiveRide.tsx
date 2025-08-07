import { Component, createSignal, Show, onMount, onCleanup } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  // Navigation & Controls
  ArrowLeft,
  Pause,
  Play,
  Square,
  Navigation,
  MapPin,
  
  // Bike & Status Icons
  Bike,
  Battery,
  Zap,
  
  // Stats & Metrics
  Clock,
  Activity,
  TrendingUp,
  Target,
  
  // Islamic & Environmental
  Leaf,
  Heart,
  Sun,
  
  // Safety & Alerts
  Shield,
  AlertTriangle,
  CheckCircle,
  Bell,
  
  // Actions
  Camera,
  Phone,
  Settings
} from 'lucide-solid';

interface RideStats {
  distance: number;
  duration: number; // in minutes
  speed: number;
  avgSpeed: number;
  calories: number;
  co2Saved: number;
}

interface BikeInfo {
  id: string;
  model: string;
  batteryLevel: number;
  estimatedRange: number;
}

interface LocationInfo {
  current: string;
  zone: 'campus' | 'boundary' | 'outside';
  nearestStation: string;
  distanceToStation: number;
}

interface PrayerAlert {
  name: string;
  time: string;
  timeUntil: number; // minutes
  isActive: boolean;
}

const ActiveRide: Component = () => {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = createSignal(false);
  const [isRideActive, setIsRideActive] = createSignal(true);
  const [showEndRideConfirm, setShowEndRideConfirm] = createSignal(false);
  const [showPrayerAlert, setShowPrayerAlert] = createSignal(false);
  const [currentTime, setCurrentTime] = createSignal(new Date());
  
  // Ride statistics
  const [rideStats, setRideStats] = createSignal<RideStats>({
    distance: 2.4,
    duration: 18,
    speed: 8.5,
    avgSpeed: 7.2,
    calories: 45,
    co2Saved: 0.5
  });

  // Bike information
  const [bikeInfo, setBikeInfo] = createSignal<BikeInfo>({
    id: 'UB-2024-001',
    model: 'UNPAM EcoBike Pro',
    batteryLevel: 82,
    estimatedRange: 22
  });

  // Location tracking
  const [locationInfo, setLocationInfo] = createSignal<LocationInfo>({
    current: 'Fakultas Sains & Teknologi',
    zone: 'campus',
    nearestStation: 'Perpustakaan Pusat',
    distanceToStation: 120
  });

  // Prayer time alert
  const [prayerAlert, setPrayerAlert] = createSignal<PrayerAlert>({
    name: 'Dzuhur',
    time: '12:15',
    timeUntil: 5,
    isActive: false
  });

  onMount(() => {
    // Update time and stats every second
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      updateRideStats();
      checkPrayerTime();
      checkBoundaries();
    }, 1000);

    // Show prayer alert after 3 seconds (simulation)
    setTimeout(() => {
      setShowPrayerAlert(true);
      setPrayerAlert(prev => ({ ...prev, isActive: true }));
    }, 3000);

    onCleanup(() => {
      clearInterval(interval);
    });
  });

  const updateRideStats = () => {
    if (!isPaused() && isRideActive()) {
      setRideStats(prev => ({
        ...prev,
        duration: prev.duration + (1/60), // Add 1 second
        distance: prev.distance + (prev.speed / 3600), // Approximate distance increment
        calories: prev.calories + 0.002, // Approximate calories increment
        co2Saved: prev.co2Saved + 0.0001 // Approximate CO2 saved increment
      }));
    }
  };

  const checkPrayerTime = () => {
    const now = currentTime();
    const timeUntilPrayer = prayerAlert().timeUntil;
    
    if (timeUntilPrayer <= 5 && timeUntilPrayer > 0 && !showPrayerAlert()) {
    //   setShowPrayerAlert(true);
    }
  };

  const checkBoundaries = () => {
    // Simulate boundary checking
    const currentZone = locationInfo().zone;
    if (currentZone === 'boundary') {
      // Show warning for approaching campus boundary
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused());
  };

  const handleEndRide = () => {
    setIsRideActive(false);
    navigate('/ride-summary', { 
      state: { 
        rideStats: rideStats(),
        bikeInfo: bikeInfo(),
        duration: formatDuration(rideStats().duration)
      }
    });
  };

  const handlePrayerPause = () => {
    setIsPaused(true);
    setShowPrayerAlert(false);
    setPrayerAlert(prev => ({ ...prev, isActive: false }));
    
  };

  const dismissPrayerAlert = () => {
    setShowPrayerAlert(false);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    const secs = Math.floor((minutes % 1) * 60);
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDistance = (km: number) => {
    if (km < 1) {
      return `${Math.round(km * 1000)}m`;
    }
    return `${km.toFixed(1)}km`;
  };

  const getBatteryColor = (level: number) => {
    if (level >= 80) return 'text-emerald-400';
    if (level >= 50) return 'text-amber-400';
    return 'text-red-400';
  };

  const getZoneColor = (zone: string) => {
    switch (zone) {
      case 'campus': return 'text-emerald-400';
      case 'boundary': return 'text-amber-400';
      case 'outside': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getZoneText = (zone: string) => {
    switch (zone) {
      case 'campus': return 'Area Kampus';
      case 'boundary': return 'Batas Kampus';
      case 'outside': return 'Luar Kampus';
      default: return 'Unknown';
    }
  };

  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 relative">
      {/* Islamic Geometric Background Pattern */}
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style={{
          "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          "animation": "float 20s ease-in-out infinite"
        }}></div>
      </div>

      {/* Prayer Time Alert Modal */}
      <Show when={showPrayerAlert()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/30 max-w-sm w-full animate-scale-in">
            <div class="text-center">
              <div class="w-16 h-16 mx-auto mb-4 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
                <Clock size={24} class="text-blue-400" />
              </div>
              
              <h3 class="font-bold text-white text-lg mb-2">Waktu Sholat {prayerAlert().name}</h3>
              <p class="text-white/80 text-sm mb-4">
                Waktu sholat {prayerAlert().name} akan tiba dalam {prayerAlert().timeUntil} menit ({prayerAlert().time}).
              </p>
              <p class="text-amber-300 text-sm mb-6">
                🕌 Silakan parkir sepeda di tempat yang aman untuk menunaikan ibadah sholat.
              </p>
              
              <div class="space-y-3">
                <button
                  onClick={handlePrayerPause}
                  class="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg font-semibold text-white text-sm transition-all duration-300 hover:scale-105"
                >
                  Pause & Cari Tempat Sholat
                </button>
                
                <button
                  onClick={dismissPrayerAlert}
                  class="w-full py-2 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-sm hover:bg-white/25 transition-all duration-300"
                >
                  Lanjutkan Berkendara
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* End Ride Confirmation Modal */}
      <Show when={showEndRideConfirm()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/30 max-w-sm w-full animate-scale-in">
            <div class="text-center">
              <div class="w-16 h-16 mx-auto mb-4 bg-amber-500/20 rounded-full flex items-center justify-center">
                <Square size={24} class="text-amber-400" />
              </div>
              
              <h3 class="font-bold text-white text-lg mb-2">Akhiri Perjalanan?</h3>
              <p class="text-white/80 text-sm mb-6">
                Apakah Anda yakin ingin mengakhiri perjalanan ini? Pastikan sepeda sudah diparkir di area yang tepat.
              </p>
              
              <div class="space-y-3">
                <button
                  onClick={handleEndRide}
                  class="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-amber-500 rounded-lg font-semibold text-white text-sm transition-all duration-300 hover:scale-105"
                >
                  Ya, Akhiri Perjalanan
                </button>
                
                <button
                  onClick={() => setShowEndRideConfirm(false)}
                  class="w-full py-2 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-sm hover:bg-white/25 transition-all duration-300"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* Main Content */}
      <div class="relative z-10 min-h-screen">
        {/* Header */}
        <div class="flex items-center justify-between p-4 animate-slide-down">
          <div class="flex items-center space-x-3">
            <A href="/dashboard">
              <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
                <ArrowLeft size={18} class="text-white" />
              </button>
            </A>
            <div>
              <h1 class="font-bold text-white text-lg font-display">Active Ride</h1>
              <p class="text-white/80 text-xs">
                {isPaused() ? 'Perjalanan dijeda' : 'Sedang berkendara'}
              </p>
            </div>
          </div>
          
          <div class="flex items-center space-x-2">
            <Show when={prayerAlert().isActive}>
              <div class="animate-pulse">
                <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
              </div>
            </Show>
            
            <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
              <Bell size={16} class="text-white" />
            </button>
          </div>
        </div>

        <div class="px-4 space-y-4">
          {/* Current Status Card */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Bike size={20} class="text-white" />
                </div>
                <div>
                  <h3 class="font-bold text-white text-sm">{bikeInfo().model}</h3>
                  <p class="text-white/70 text-xs">ID: {bikeInfo().id}</p>
                </div>
              </div>
              
              <div class="text-right">
                <div class="flex items-center space-x-1 mb-1">
                  <Battery size={12} class={getBatteryColor(bikeInfo().batteryLevel)} />
                  <span class={`font-bold text-xs ${getBatteryColor(bikeInfo().batteryLevel)}`}>
                    {bikeInfo().batteryLevel}%
                  </span>
                </div>
                <p class="text-white/60 text-xs">~{bikeInfo().estimatedRange}km tersisa</p>
              </div>
            </div>

            {/* Status Indicator */}
            <div class="flex items-center justify-center mb-4">
              <div class={`flex items-center space-x-2 px-4 py-2 rounded-full border ${
                isPaused() 
                  ? 'bg-amber-500/20 border-amber-400/50' 
                  : 'bg-emerald-500/20 border-emerald-400/50'
              }`}>
                <div class={`w-2 h-2 rounded-full ${
                  isPaused() ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'
                }`}></div>
                <span class={`font-semibold text-xs ${
                  isPaused() ? 'text-amber-300' : 'text-emerald-300'
                }`}>
                  {isPaused() ? 'Perjalanan Dijeda' : 'Sedang Berkendara'}
                </span>
              </div>
            </div>

            {/* Large Time Display */}
            <div class="text-center mb-4">
              <div class="text-3xl font-bold text-white mb-1 font-display">
                {formatDuration(rideStats().duration)}
              </div>
              <p class="text-white/60 text-xs">Durasi Perjalanan</p>
            </div>
          </div>

          {/* Real-time Stats Grid */}
          <div class="grid grid-cols-2 gap-3 animate-slide-up" style="animation-delay: 0.1s">
            {/* Distance */}
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg">
              <div class="flex items-center space-x-2 mb-2">
                <Navigation size={14} class="text-blue-400" />
                <h4 class="font-semibold text-white text-xs">Jarak</h4>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-lg">{formatDistance(rideStats().distance)}</p>
                <p class="text-white/60 text-xs">Total perjalanan</p>
              </div>
            </div>

            {/* Current Speed */}
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg">
              <div class="flex items-center space-x-2 mb-2">
                <Zap size={14} class="text-amber-400" />
                <h4 class="font-semibold text-white text-xs">Kecepatan</h4>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-lg">{rideStats().speed.toFixed(1)}</p>
                <p class="text-white/60 text-xs">km/jam</p>
              </div>
            </div>

            {/* Calories */}
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg">
              <div class="flex items-center space-x-2 mb-2">
                <Activity size={14} class="text-red-400" />
                <h4 class="font-semibold text-white text-xs">Kalori</h4>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-lg">{Math.round(rideStats().calories)}</p>
                <p class="text-white/60 text-xs">Terbakar</p>
              </div>
            </div>

            {/* CO2 Saved */}
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg">
              <div class="flex items-center space-x-2 mb-2">
                <Leaf size={14} class="text-emerald-400" />
                <h4 class="font-semibold text-white text-xs">CO₂</h4>
              </div>
              <div class="text-center">
                <p class="text-white font-bold text-lg">{rideStats().co2Saved.toFixed(1)}</p>
                <p class="text-white/60 text-xs">kg dihemat</p>
              </div>
            </div>
          </div>

          {/* Location & Zone Info */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg animate-slide-up" style="animation-delay: 0.2s">
            <div class="flex items-center space-x-2 mb-3">
              <MapPin size={14} class="text-emerald-400" />
              <h4 class="font-semibold text-white text-sm">Lokasi Saat Ini</h4>
            </div>
            
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-semibold text-white text-sm">{locationInfo().current}</p>
                  <p class="text-white/70 text-xs">Lokasi terkini</p>
                </div>
                <div class="text-right">
                  <span class={`px-2 py-1 rounded-full text-xs font-semibold ${
                    locationInfo().zone === 'campus' ? 'bg-emerald-500/20 text-emerald-300' :
                    locationInfo().zone === 'boundary' ? 'bg-amber-500/20 text-amber-300' :
                    'bg-red-500/20 text-red-300'
                  }`}>
                    {getZoneText(locationInfo().zone)}
                  </span>
                </div>
              </div>
              
              <div class="flex items-center justify-between text-xs">
                <span class="text-white/70">Stasiun terdekat:</span>
                <span class="text-blue-300 font-medium">
                  {locationInfo().nearestStation} ({locationInfo().distanceToStation}m)
                </span>
              </div>
            </div>

            {/* Zone Warning */}
            <Show when={locationInfo().zone === 'boundary'}>
              <div class="mt-3 p-2 bg-amber-500/20 rounded-lg border border-amber-400/30">
                <div class="flex items-center space-x-2">
                  <AlertTriangle size={12} class="text-amber-300" />
                  <p class="text-amber-300 text-xs">
                    Anda mendekati batas kampus. Sepeda akan terkunci otomatis jika keluar area.
                  </p>
                </div>
              </div>
            </Show>
          </div>

          {/* Control Buttons */}
          <div class="grid grid-cols-2 gap-3 animate-slide-up" style="animation-delay: 0.3s">
            <button
              onClick={togglePause}
              class={`py-4 px-6 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-105 ${
                isPaused()
                  ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-red-500 text-white'
              }`}
            >
              <div class="flex items-center justify-center space-x-2">
                {isPaused() ? <Play size={16} /> : <Pause size={16} />}
                <span>{isPaused() ? 'Lanjutkan' : 'Jeda'}</span>
              </div>
            </button>
            
            <button
              onClick={() => setShowEndRideConfirm(true)}
              class="py-4 px-6 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl font-semibold text-white text-sm hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300"
            >
              <div class="flex items-center justify-center space-x-2">
                <Square size={16} />
                <span>Akhiri</span>
              </div>
            </button>
          </div>

          {/* Additional Actions */}
          <div class="grid grid-cols-3 gap-3 animate-slide-up" style="animation-delay: 0.4s">
            <button class="py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-xs hover:bg-white/20 transition-all duration-300">
              <div class="flex flex-col items-center space-y-1">
                <Camera size={14} />
                <span>Foto</span>
              </div>
            </button>
            
            <button class="py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-xs hover:bg-white/20 transition-all duration-300">
              <div class="flex flex-col items-center space-y-1">
                <Phone size={14} />
                <span>Darurat</span>
              </div>
            </button>
            
            <button class="py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-xs hover:bg-white/20 transition-all duration-300">
              <div class="flex flex-col items-center space-y-1">
                <Settings size={14} />
                <span>Pengaturan</span>
              </div>
            </button>
          </div>

          {/* Environmental Impact */}
          <div class="bg-emerald-500/20 backdrop-blur-2xl rounded-xl p-4 border border-emerald-400/30 shadow-lg animate-slide-up" style="animation-delay: 0.5s">
            <div class="flex items-center space-x-2 mb-3">
              <Heart size={14} class="text-emerald-300" />
              <h4 class="font-semibold text-emerald-300 text-sm">Dampak Lingkungan Real-time</h4>
            </div>
            <div class="grid grid-cols-2 gap-3 text-center">
              <div>
                <p class="text-emerald-300 font-bold text-lg">{rideStats().co2Saved.toFixed(2)}kg</p>
                <p class="text-white/80 text-xs">CO₂ dihemat hari ini</p>
              </div>
              <div>
                <p class="text-emerald-300 font-bold text-lg">
                  {Math.round(rideStats().calories / 100 * 10) / 10}
                </p>
                <p class="text-white/80 text-xs">Setara jalan kaki (km)</p>
              </div>
            </div>
            <div class="mt-3 text-center">
              <p class="text-emerald-300 text-xs">
                🌱 Terima kasih telah berkontribusi untuk lingkungan yang lebih hijau!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Space */}
        <div class="h-20"></div>
      </div>

      <style>{`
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
        
        @keyframes uin-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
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
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: uin-slide-down 0.6s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: uin-fade-in 0.3s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: uin-scale-in 0.3s ease-out forwards;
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

export default ActiveRide; 