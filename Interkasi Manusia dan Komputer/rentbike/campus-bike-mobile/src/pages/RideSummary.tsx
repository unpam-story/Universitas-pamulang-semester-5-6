import { Component, createSignal, Show, onMount } from 'solid-js';
import { A, useNavigate, useLocation } from '@solidjs/router';
import { 
  // Navigation & Actions
  ArrowLeft,
  Home,
  RotateCcw,
  Share2,
  Download,
  
  // Stats & Metrics
  Clock,
  Navigation,
  Zap,
  Activity,
  TrendingUp,
  Target,
  
  // Islamic & Environmental
  Leaf,
  Heart,
  Sun,
  Star,
  Award,
  Trophy,
  
  // Bike & Info
  Bike,
  Battery,
  MapPin,
  CheckCircle,
  
  // Rating & Social
  ThumbsUp,
  MessageCircle,
  Users,
  Camera,
  
  // Achievements
  Medal,
  Flame,
  Sparkles
} from 'lucide-solid';

interface RideStats {
  distance: number;
  duration: number;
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

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  earned: boolean;
  isNew: boolean;
}

const RideSummary: Component = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get data from navigation state
  const rideData : any = location.state || {
    rideStats: {
      distance: 2.4,
      duration: 18,
      speed: 8.5,
      avgSpeed: 7.2,
      calories: 45,
      co2Saved: 0.5
    },
    bikeInfo: {
      id: 'UB-2024-001',
      model: 'UNPAM EcoBike Pro',
      batteryLevel: 82,
      estimatedRange: 22
    },
    duration: '18:00'
  };

  const [rideStats] = createSignal<RideStats>(rideData.rideStats);
  const [bikeInfo] = createSignal<BikeInfo>(rideData.bikeInfo);
  const [bikeRating, setBikeRating] = createSignal(0);
  const [showShareModal, setShowShareModal] = createSignal(false);
  const [showAchievements, setShowAchievements] = createSignal(false);

  // Sample achievements
  const [achievements, setAchievements] = createSignal<Achievement[]>([
    {
      id: 'eco_warrior',
      title: 'Eco Warrior',
      description: 'Hemat 0.5kg CO₂ dalam satu perjalanan',
      icon: Leaf,
      earned: true,
      isNew: true
    },
    {
      id: 'speed_demon',
      title: 'Speed Explorer',
      description: 'Mencapai kecepatan 8+ km/jam',
      icon: Zap,
      earned: true,
      isNew: false
    },
    {
      id: 'distance_master',
      title: 'Distance Master',
      description: 'Menempuh jarak 2+ km',
      icon: Target,
      earned: true,
      isNew: true
    },
    {
      id: 'time_keeper',
      title: 'Time Keeper',
      description: 'Berkendara selama 15+ menit',
      icon: Clock,
      earned: true,
      isNew: false
    }
  ]);

  onMount(() => {
    // Show achievements animation after mount
    setTimeout(() => {
      setShowAchievements(true);
    }, 1000);
  });

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    
    if (hours > 0) {
      return `${hours} jam ${mins} menit`;
    }
    return `${mins} menit`;
  };

  const formatDistance = (km: number) => {
    if (km < 1) {
      return `${Math.round(km * 1000)} meter`;
    }
    return `${km.toFixed(1)} km`;
  };

  const getPerformanceGrade = () => {
    const stats = rideStats();
    let score = 0;
    
    // Distance scoring (max 25 points)
    score += Math.min(stats.distance * 10, 25);
    
    // Speed scoring (max 25 points)
    score += Math.min(stats.avgSpeed * 3, 25);
    
    // Duration scoring (max 25 points)
    score += Math.min(stats.duration * 1.5, 25);
    
    // Environmental impact (max 25 points)
    score += Math.min(stats.co2Saved * 50, 25);
    
    if (score >= 80) return { grade: 'A+', color: 'text-emerald-300', bg: 'bg-emerald-500/20' };
    if (score >= 70) return { grade: 'A', color: 'text-emerald-400', bg: 'bg-emerald-500/15' };
    if (score >= 60) return { grade: 'B+', color: 'text-blue-300', bg: 'bg-blue-500/20' };
    if (score >= 50) return { grade: 'B', color: 'text-blue-400', bg: 'bg-blue-500/15' };
    return { grade: 'C+', color: 'text-amber-300', bg: 'bg-amber-500/20' };
  };

  const handleRating = (rating: number) => {
    setBikeRating(rating);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const shareToSocial = (platform: string) => {
    const stats = rideStats();
    const text = `🚴‍♂️ Baru saja menyelesaikan perjalanan UNPAM Bike!\n📍 ${formatDistance(stats.distance)}\n⏱️ ${formatDuration(stats.duration)}\n🌱 Menghemat ${stats.co2Saved.toFixed(1)}kg CO₂\n\n#UNPAMBike #EcoFriendly #Sustainability`;
    
    // In real app, integrate with native share APIs
    console.log(`Sharing to ${platform}:`, text);
    setShowShareModal(false);
  };

  const performance = getPerformanceGrade();

  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 relative">
      {/* Islamic Geometric Background Pattern */}
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style={{
          "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          "animation": "float 20s ease-in-out infinite"
        }}></div>
      </div>

      {/* Share Modal */}
      <Show when={showShareModal()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/30 max-w-sm w-full animate-scale-in">
            <div class="text-center mb-6">
              <h3 class="font-bold text-white text-lg mb-2">Bagikan Pencapaian</h3>
              <p class="text-white/80 text-sm">
                Bagikan perjalanan hijau Anda ke media sosial
              </p>
            </div>
            
            <div class="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => shareToSocial('whatsapp')}
                class="p-4 bg-green-500/20 border border-green-400/30 rounded-xl text-center hover:bg-green-500/30 transition-all duration-300"
              >
                <div class="text-green-300 font-semibold text-sm">WhatsApp</div>
              </button>
              
              <button
                onClick={() => shareToSocial('instagram')}
                class="p-4 bg-pink-500/20 border border-pink-400/30 rounded-xl text-center hover:bg-pink-500/30 transition-all duration-300"
              >
                <div class="text-pink-300 font-semibold text-sm">Instagram</div>
              </button>
              
              <button
                onClick={() => shareToSocial('twitter')}
                class="p-4 bg-blue-500/20 border border-blue-400/30 rounded-xl text-center hover:bg-blue-500/30 transition-all duration-300"
              >
                <div class="text-blue-300 font-semibold text-sm">Twitter</div>
              </button>
              
              <button
                onClick={() => shareToSocial('telegram')}
                class="p-4 bg-blue-400/20 border border-blue-300/30 rounded-xl text-center hover:bg-blue-400/30 transition-all duration-300"
              >
                <div class="text-blue-300 font-semibold text-sm">Telegram</div>
              </button>
            </div>
            
            <button
              onClick={() => setShowShareModal(false)}
              class="w-full py-2 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-sm hover:bg-white/25 transition-all duration-300"
            >
              Tutup
            </button>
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
              <h1 class="font-bold text-white text-lg font-display">Perjalanan Selesai</h1>
              <p class="text-white/80 text-xs">Ringkasan perjalanan Anda</p>
            </div>
          </div>
          
          <button
            onClick={handleShare}
            class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
          >
            <Share2 size={16} class="text-white" />
          </button>
        </div>

        <div class="px-4 space-y-4">
          {/* Completion Celebration */}
          <div class="bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl text-center animate-slide-up">
            <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-blue-400 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle size={32} class="text-white" />
            </div>
            
            <h2 class="font-bold text-white text-xl mb-2 font-display">Selamat! 🎉</h2>
            <p class="text-white/90 text-sm mb-4">
              Anda telah menyelesaikan perjalanan dengan UNPAM Bike dan berkontribusi untuk lingkungan yang lebih hijau!
            </p>
            
            {/* Performance Grade */}
            <div class={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${performance.bg} border border-white/30`}>
              <Trophy size={16} class={performance.color} />
              <span class={`font-bold ${performance.color}`}>Grade: {performance.grade}</span>
            </div>
          </div>

          {/* Main Stats Summary */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.1s">
            <h3 class="font-bold text-white text-sm mb-4 flex items-center space-x-2">
              <TrendingUp size={16} class="text-blue-400" />
              <span>Ringkasan Perjalanan</span>
            </h3>
            
            <div class="grid grid-cols-2 gap-4">
              {/* Duration */}
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <Clock size={20} class="text-blue-400 mx-auto mb-2" />
                <div class="text-white font-bold text-lg">{rideData.duration}</div>
                <div class="text-white/70 text-xs">Durasi</div>
              </div>
              
              {/* Distance */}
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <Navigation size={20} class="text-emerald-400 mx-auto mb-2" />
                <div class="text-white font-bold text-lg">{formatDistance(rideStats().distance)}</div>
                <div class="text-white/70 text-xs">Jarak Tempuh</div>
              </div>
              
              {/* Average Speed */}
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <Zap size={20} class="text-amber-400 mx-auto mb-2" />
                <div class="text-white font-bold text-lg">{rideStats().avgSpeed.toFixed(1)}</div>
                <div class="text-white/70 text-xs">Kecepatan Rata-rata (km/h)</div>
              </div>
              
              {/* Calories */}
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <Activity size={20} class="text-red-400 mx-auto mb-2" />
                <div class="text-white font-bold text-lg">{Math.round(rideStats().calories)}</div>
                <div class="text-white/70 text-xs">Kalori Terbakar</div>
              </div>
            </div>
          </div>

          {/* Environmental Impact */}
          <div class="bg-emerald-500/20 backdrop-blur-2xl rounded-2xl p-4 border border-emerald-400/30 shadow-2xl animate-slide-up" style="animation-delay: 0.2s">
            <h3 class="font-bold text-emerald-300 text-sm mb-4 flex items-center space-x-2">
              <Leaf size={16} class="text-emerald-400" />
              <span>Dampak Lingkungan</span>
            </h3>
            
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div class="text-center">
                <div class="text-emerald-300 font-bold text-2xl">{rideStats().co2Saved.toFixed(1)}kg</div>
                <div class="text-white/80 text-xs">CO₂ Dihemat</div>
              </div>
              <div class="text-center">
                <div class="text-emerald-300 font-bold text-2xl">
                  {Math.round(rideStats().distance * 100) / 100}
                </div>
                <div class="text-white/80 text-xs">Setara Pohon (hari)</div>
              </div>
            </div>
            
            <div class="bg-emerald-600/20 rounded-lg p-3 text-center">
              <p class="text-emerald-300 text-sm font-medium">
                🌱 Anda telah mengurangi jejak karbon setara dengan {Math.round(rideStats().co2Saved * 10)} gram plastik yang tidak digunakan!
              </p>
            </div>
          </div>

          {/* Bike Information */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.3s">
            <h3 class="font-bold text-white text-sm mb-4 flex items-center space-x-2">
              <Bike size={16} class="text-blue-400" />
              <span>Informasi Sepeda</span>
            </h3>
            
            <div class="flex items-center justify-between mb-4">
              <div>
                <div class="font-semibold text-white">{bikeInfo().model}</div>
                <div class="text-white/70 text-sm">ID: {bikeInfo().id}</div>
              </div>
              <div class="text-right">
                <div class="flex items-center space-x-1 mb-1">
                  <Battery size={12} class="text-emerald-400" />
                  <span class="font-bold text-xs text-emerald-400">{bikeInfo().batteryLevel}%</span>
                </div>
                <div class="text-white/60 text-xs">Sisa daya</div>
              </div>
            </div>
            
            {/* Bike Rating */}
            <div class="border-t border-white/20 pt-4">
              <div class="text-white text-sm mb-2">Bagaimana pengalaman Anda dengan sepeda ini?</div>
              <div class="flex items-center space-x-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <button
                    onClick={() => handleRating(i + 1)}
                    class={`p-1 transition-all duration-200 ${
                      i < bikeRating() ? 'text-amber-400' : 'text-white/30'
                    }`}
                  >
                    <Star size={20} fill={i < bikeRating() ? 'currentColor' : 'none'} />
                  </button>
                ))}
                <Show when={bikeRating() > 0}>
                  <span class="text-white/80 text-sm ml-2">
                    {bikeRating() === 5 ? 'Luar biasa!' : 
                     bikeRating() === 4 ? 'Sangat baik!' :
                     bikeRating() === 3 ? 'Baik' :
                     bikeRating() === 2 ? 'Cukup' : 'Perlu perbaikan'}
                  </span>
                </Show>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <Show when={showAchievements()}>
            <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.4s">
              <h3 class="font-bold text-white text-sm mb-4 flex items-center space-x-2">
                <Award size={16} class="text-amber-400" />
                <span>Pencapaian Diperoleh</span>
              </h3>
              
              <div class="grid grid-cols-2 gap-3">
                {achievements().filter(a => a.earned).map((achievement, index) => (
                  <div 
                    class={`p-3 bg-gradient-to-br from-amber-500/20 to-emerald-500/20 rounded-lg border border-amber-400/30 text-center animate-bounce-in ${
                      achievement.isNew ? 'ring-2 ring-amber-400/50' : ''
                    }`}
                    style={`animation-delay: ${index * 0.1}s`}
                  >
                    <achievement.icon size={20} class="text-amber-400 mx-auto mb-2" />
                    <div class="font-semibold text-white text-xs mb-1">{achievement.title}</div>
                    <div class="text-white/70 text-xs">{achievement.description}</div>
                    <Show when={achievement.isNew}>
                      <div class="mt-2">
                        <span class="px-2 py-1 bg-amber-500/30 rounded-full text-amber-300 text-xs font-semibold">
                          BARU!
                        </span>
                      </div>
                    </Show>
                  </div>
                ))}
              </div>
            </div>
          </Show>

          {/* Action Buttons */}
          <div class="grid grid-cols-1 gap-3 animate-slide-up" style="animation-delay: 0.5s">
            <A href="/bike-finder">
              <button class="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105">
                <div class="flex items-center justify-center space-x-2">
                  <RotateCcw size={16} />
                  <span>Mulai Perjalanan Baru</span>
                </div>
              </button>
            </A>
            
            <div class="grid grid-cols-2 gap-3">
              <A href="/dashboard">
                <button class="w-full py-3 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl font-semibold text-white hover:bg-white/25 transition-all duration-300">
                  <div class="flex items-center justify-center space-x-2">
                    <Home size={14} />
                    <span>Dashboard</span>
                  </div>
                </button>
              </A>
              
              <A href="/ride-history">
                <button class="w-full py-3 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl font-semibold text-white hover:bg-white/25 transition-all duration-300">
                  <div class="flex items-center justify-center space-x-2">
                    <Clock size={14} />
                    <span>Riwayat</span>
                  </div>
                </button>
              </A>
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div class="bg-gradient-to-r from-blue-500/20 to-emerald-500/20 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg text-center animate-slide-up" style="animation-delay: 0.6s">
            <h4 class="font-semibold text-white text-sm mb-3">Kontribusi Anda untuk UNPAM Tangsel</h4>
            <div class="grid grid-cols-3 gap-3 text-center">
              <div>
                <div class="text-blue-300 font-bold text-lg">#{Math.floor(Math.random() * 50) + 1}</div>
                <div class="text-white/70 text-xs">Ranking Minggu Ini</div>
              </div>
              <div>
                <div class="text-emerald-300 font-bold text-lg">{Math.floor(rideStats().distance * 15)}</div>
                <div class="text-white/70 text-xs">Poin Eco</div>
              </div>
              <div>
                <div class="text-amber-300 font-bold text-lg">4.8</div>
                <div class="text-white/70 text-xs">Rating App</div>
              </div>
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
        
        @keyframes uin-bounce-in {
          0% { 
            opacity: 0; 
            transform: scale(0.8) translateY(10px); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.05) translateY(-5px); 
          }
          100% { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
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
        
        .animate-bounce-in {
          animation: uin-bounce-in 0.6s ease-out forwards;
        }
        
        .font-display {
          font-family: 'Poppins', sans-serif;
        }
        
        /* Enhanced glassmorphism effect */
        .backdrop-blur-2xl {
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
};

export default RideSummary; 