import { Component, createSignal, Show, For, onMount } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  // Navigation & Controls
  ArrowLeft,
  Search,
  Filter,
  Calendar,
  Download,
  
  // Stats & Metrics
  Clock,
  Navigation,
  Zap,
  Activity,
  TrendingUp,
  BarChart3,
  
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
  
  // Time & Date
  CalendarDays,
  Timer,
  Route,
  
  // Actions & Status
  Eye,
  Share2,
  MoreVertical,
  ChevronRight,
  Target
} from 'lucide-solid';

interface RideRecord {
  id: string;
  date: string;
  time: string;
  duration: number; // in minutes
  distance: number; // in km
  avgSpeed: number;
  calories: number;
  co2Saved: number;
  startLocation: string;
  endLocation: string;
  bikeId: string;
  bikeModel: string;
  rating: number;
  status: 'completed' | 'cancelled';
  achievements: string[];
}

interface PeriodStats {
  totalRides: number;
  totalDistance: number;
  totalDuration: number;
  totalCalories: number;
  totalCO2Saved: number;
  avgSpeed: number;
}

const RideHistory: Component = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = createSignal<'week' | 'month' | 'year'>('week');
  const [searchQuery, setSearchQuery] = createSignal('');
  const [showFilters, setShowFilters] = createSignal(false);
  const [sortBy, setSortBy] = createSignal<'date' | 'distance' | 'duration'>('date');

  // Sample ride data
  const [rideHistory, setRideHistory] = createSignal<RideRecord[]>([
    {
      id: 'ride_001',
      date: '2024-12-26',
      time: '08:30',
      duration: 18,
      distance: 2.4,
      avgSpeed: 7.2,
      calories: 45,
      co2Saved: 0.5,
      startLocation: 'Fakultas Sains & Teknologi',
      endLocation: 'Perpustakaan Pusat',
      bikeId: 'UB-2024-001',
      bikeModel: 'UNPAM EcoBike Pro',
      rating: 5,
      status: 'completed',
      achievements: ['eco_warrior', 'speed_explorer']
    },
    {
      id: 'ride_002',
      date: '2024-12-25',
      time: '14:15',
      duration: 12,
      distance: 1.8,
      avgSpeed: 9.0,
      calories: 32,
      co2Saved: 0.3,
      startLocation: 'Masjid UNPAM',
      endLocation: 'Fakultas Ilmu Dakwah',
      bikeId: 'UB-2024-015',
      bikeModel: 'UNPAM EcoBike Standard',
      rating: 4,
      status: 'completed',
      achievements: ['time_keeper']
    },
    {
      id: 'ride_003',
      date: '2024-12-24',
      time: '10:45',
      duration: 25,
      distance: 3.2,
      avgSpeed: 7.7,
      calories: 68,
      co2Saved: 0.7,
      startLocation: 'Gerbang Utama',
      endLocation: 'Fakultas Ekonomi & Bisnis',
      bikeId: 'UB-2024-008',
      bikeModel: 'UNPAM EcoBike Pro',
      rating: 5,
      status: 'completed',
      achievements: ['distance_master', 'eco_warrior', 'endurance_rider']
    },
    {
      id: 'ride_004',
      date: '2024-12-23',
      time: '16:20',
      duration: 8,
      distance: 1.2,
      avgSpeed: 9.0,
      calories: 22,
      co2Saved: 0.2,
      startLocation: 'Kantin Pusat',
      endLocation: 'Fakultas Ushuluddin',
      bikeId: 'UB-2024-003',
      bikeModel: 'UNPAM EcoBike Standard',
      rating: 3,
      status: 'completed',
      achievements: []
    },
    {
      id: 'ride_005',
      date: '2024-12-22',
      time: '07:30',
      duration: 15,
      distance: 2.1,
      avgSpeed: 8.4,
      calories: 38,
      co2Saved: 0.4,
      startLocation: 'Parkir Motor',
      endLocation: 'Gedung Rektorat',
      bikeId: 'UB-2024-012',
      bikeModel: 'UNPAM EcoBike Pro',
      rating: 4,
      status: 'completed',
      achievements: ['morning_rider']
    }
  ]);

  // Calculate period statistics
  const getPeriodStats = (): PeriodStats => {
    const rides = rideHistory().filter(ride => ride.status === 'completed');
    
    return {
      totalRides: rides.length,
      totalDistance: rides.reduce((sum, ride) => sum + ride.distance, 0),
      totalDuration: rides.reduce((sum, ride) => sum + ride.duration, 0),
      totalCalories: rides.reduce((sum, ride) => sum + ride.calories, 0),
      totalCO2Saved: rides.reduce((sum, ride) => sum + ride.co2Saved, 0),
      avgSpeed: rides.length > 0 ? rides.reduce((sum, ride) => sum + ride.avgSpeed, 0) / rides.length : 0
    };
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}j ${mins}m`;
  };

  const formatDistance = (km: number) => {
    if (km < 1) return `${Math.round(km * 1000)}m`;
    return `${km.toFixed(1)}km`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hari ini';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Kemarin';
    } else {
      return date.toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'short',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const getAchievementIcon = (achievement: string) => {
    switch (achievement) {
      case 'eco_warrior': return '🌱';
      case 'speed_explorer': return '⚡';
      case 'distance_master': return '🎯';
      case 'time_keeper': return '⏰';
      case 'endurance_rider': return '💪';
      case 'morning_rider': return '🌅';
      default: return '🏆';
    }
  };

  const filteredRides = () => {
    let filtered = rideHistory();
    
    if (searchQuery()) {
      const query = searchQuery().toLowerCase();
      filtered = filtered.filter(ride => 
        ride.startLocation.toLowerCase().includes(query) ||
        ride.endLocation.toLowerCase().includes(query) ||
        ride.bikeModel.toLowerCase().includes(query)
      );
    }
    
    // Sort by selected criteria
    filtered.sort((a, b) => {
      switch (sortBy()) {
        case 'distance':
          return b.distance - a.distance;
        case 'duration':
          return b.duration - a.duration;
        default: // date
          return new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime();
      }
    });
    
    return filtered;
  };

  const periodStats = getPeriodStats();

  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 relative">
      {/* Islamic Geometric Background Pattern */}
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style={{
          "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          "animation": "float 20s ease-in-out infinite"
        }}></div>
      </div>

      {/* Filters Modal */}
      <Show when={showFilters()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/30 max-w-sm w-full animate-scale-in">
            <div class="text-center mb-6">
              <h3 class="font-bold text-white text-lg mb-2">Filter & Urutkan</h3>
              <p class="text-white/80 text-sm">Atur tampilan riwayat perjalanan</p>
            </div>
            
            <div class="space-y-4 mb-6">
              <div>
                <label class="text-white text-sm font-medium mb-2 block">Urutkan berdasarkan:</label>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSortBy('date')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      sortBy() === 'date' 
                        ? 'bg-blue-500/30 text-blue-300 border border-blue-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Tanggal
                  </button>
                  <button
                    onClick={() => setSortBy('distance')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      sortBy() === 'distance' 
                        ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Jarak
                  </button>
                  <button
                    onClick={() => setSortBy('duration')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      sortBy() === 'duration' 
                        ? 'bg-amber-500/30 text-amber-300 border border-amber-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Durasi
                  </button>
                </div>
              </div>
              
              <div>
                <label class="text-white text-sm font-medium mb-2 block">Periode:</label>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSelectedPeriod('week')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      selectedPeriod() === 'week' 
                        ? 'bg-blue-500/30 text-blue-300 border border-blue-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Minggu
                  </button>
                  <button
                    onClick={() => setSelectedPeriod('month')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      selectedPeriod() === 'month' 
                        ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Bulan
                  </button>
                  <button
                    onClick={() => setSelectedPeriod('year')}
                    class={`p-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      selectedPeriod() === 'year' 
                        ? 'bg-amber-500/30 text-amber-300 border border-amber-400/50' 
                        : 'bg-white/10 text-white/70 border border-white/20'
                    }`}
                  >
                    Tahun
                  </button>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setShowFilters(false)}
              class="w-full py-2 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-lg font-medium text-white text-sm hover:bg-white/25 transition-all duration-300"
            >
              Terapkan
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
              <h1 class="font-bold text-white text-lg font-display">Riwayat Perjalanan</h1>
              <p class="text-white/80 text-xs">History perjalanan UNPAM Bike Anda</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(true)}
              class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
            >
              <Filter size={16} class="text-white" />
            </button>
            <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
              <Download size={16} class="text-white" />
            </button>
          </div>
        </div>

        <div class="px-4 space-y-4">
          {/* Search Bar */}
          <div class="relative animate-slide-up">
            <input
              type="text"
              placeholder="Cari lokasi atau sepeda..."
              value={searchQuery()}
              onInput={(e) => setSearchQuery(e.target.value)}
              class="w-full py-3 px-4 pl-10 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all duration-300"
            />
            <Search size={16} class="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" />
          </div>

          {/* Period Statistics */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.1s">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-bold text-white text-sm flex items-center space-x-2">
                <BarChart3 size={16} class="text-blue-400" />
                <span>Statistik {selectedPeriod() === 'week' ? 'Minggu' : selectedPeriod() === 'month' ? 'Bulan' : 'Tahun'} Ini</span>
              </h3>
              
              <div class="flex items-center space-x-1">
                <Calendar size={12} class="text-white/60" />
                <span class="text-white/60 text-xs">{periodStats.totalRides} perjalanan</span>
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-3">
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <div class="text-emerald-300 font-bold text-lg">{formatDistance(periodStats.totalDistance)}</div>
                <div class="text-white/70 text-xs">Total Jarak</div>
              </div>
              
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <div class="text-blue-300 font-bold text-lg">{formatDuration(periodStats.totalDuration)}</div>
                <div class="text-white/70 text-xs">Total Waktu</div>
              </div>
              
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <div class="text-amber-300 font-bold text-lg">{Math.round(periodStats.totalCalories)}</div>
                <div class="text-white/70 text-xs">Kalori Terbakar</div>
              </div>
              
              <div class="text-center p-3 bg-white/10 rounded-xl border border-white/20">
                <div class="text-emerald-400 font-bold text-lg">{periodStats.totalCO2Saved.toFixed(1)}kg</div>
                <div class="text-white/70 text-xs">CO₂ Dihemat</div>
              </div>
            </div>
          </div>

          {/* Environmental Impact Summary */}
          <div class="bg-emerald-500/20 backdrop-blur-2xl rounded-xl p-4 border border-emerald-400/30 shadow-lg animate-slide-up" style="animation-delay: 0.2s">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-semibold text-emerald-300 text-sm flex items-center space-x-2">
                <Leaf size={14} class="text-emerald-400" />
                <span>Dampak Lingkungan Total</span>
              </h4>
              <Trophy size={14} class="text-amber-400" />
            </div>
            
            <div class="grid grid-cols-3 gap-3 text-center">
              <div>
                <div class="text-emerald-300 font-bold text-lg">{periodStats.totalCO2Saved.toFixed(1)}kg</div>
                <div class="text-white/80 text-xs">CO₂ Dihemat</div>
              </div>
              <div>
                <div class="text-emerald-300 font-bold text-lg">{Math.round(periodStats.totalDistance * 15)}</div>
                <div class="text-white/80 text-xs">Poin Eco</div>
              </div>
              <div>
                <div class="text-emerald-300 font-bold text-lg">{Math.round(periodStats.avgSpeed * 10) / 10}</div>
                <div class="text-white/80 text-xs">Rata-rata (km/h)</div>
              </div>
            </div>
          </div>

          {/* Ride History List */}
          <div class="space-y-3 animate-slide-up" style="animation-delay: 0.3s">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-bold text-white text-sm">Perjalanan Terbaru</h3>
              <span class="text-white/60 text-xs">{filteredRides().length} dari {rideHistory().length} perjalanan</span>
            </div>
            
            <For each={filteredRides()}>
              {(ride, index) => (
                <div 
                  class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg hover:bg-white/15 transition-all duration-300 cursor-pointer"
                  style={`animation-delay: ${0.4 + index() * 0.05}s`}
                >
                  <div class="flex items-start justify-between mb-3">
                    <div class="flex-1">
                      <div class="flex items-center space-x-2 mb-1">
                        <span class="font-semibold text-white text-sm">{formatDate(ride.date)}</span>
                        <span class="text-white/60 text-xs">{ride.time}</span>
                        <Show when={ride.achievements.length > 0}>
                          <div class="flex items-center space-x-1">
                            {ride.achievements.slice(0, 2).map(achievement => (
                              <span class="text-xs">{getAchievementIcon(achievement)}</span>
                            ))}
                            <Show when={ride.achievements.length > 2}>
                              <span class="text-white/60 text-xs">+{ride.achievements.length - 2}</span>
                            </Show>
                          </div>
                        </Show>
                      </div>
                      
                      <div class="flex items-center space-x-2 mb-2">
                        <MapPin size={12} class="text-blue-400" />
                        <span class="text-white/80 text-xs">{ride.startLocation}</span>
                        <ChevronRight size={10} class="text-white/60" />
                        <span class="text-white/80 text-xs">{ride.endLocation}</span>
                      </div>
                      
                      <div class="text-white/60 text-xs mb-2">
                        {ride.bikeModel} • ID: {ride.bikeId}
                      </div>
                    </div>
                    
                    <div class="text-right">
                      <div class="flex items-center space-x-1 mb-1">
                        {Array.from({ length: ride.rating }, (_, i) => (
                          <Star size={10} class="text-amber-400" fill="currentColor" />
                        ))}
                      </div>
                      <button class="p-1 hover:bg-white/20 rounded-full transition-all duration-200">
                        <MoreVertical size={12} class="text-white/60" />
                      </button>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-4 gap-3 text-center">
                    <div>
                      <div class="text-white font-semibold text-sm">{formatDistance(ride.distance)}</div>
                      <div class="text-white/60 text-xs">Jarak</div>
                    </div>
                    <div>
                      <div class="text-white font-semibold text-sm">{formatDuration(ride.duration)}</div>
                      <div class="text-white/60 text-xs">Durasi</div>
                    </div>
                    <div>
                      <div class="text-white font-semibold text-sm">{ride.avgSpeed.toFixed(1)}</div>
                      <div class="text-white/60 text-xs">km/h</div>
                    </div>
                    <div>
                      <div class="text-emerald-400 font-semibold text-sm">{ride.co2Saved.toFixed(1)}kg</div>
                      <div class="text-white/60 text-xs">CO₂</div>
                    </div>
                  </div>
                </div>
              )}
            </For>
            
            <Show when={filteredRides().length === 0}>
              <div class="text-center py-8">
                <div class="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                  <Search size={24} class="text-white/60" />
                </div>
                <h3 class="font-semibold text-white mb-2">Tidak ada hasil</h3>
                <p class="text-white/60 text-sm">Coba ubah kata kunci pencarian atau filter</p>
              </div>
            </Show>
          </div>

          {/* Quick Actions */}
          <div class="grid grid-cols-2 gap-3 animate-slide-up" style="animation-delay: 0.5s">
            <A href="/bike-finder">
              <button class="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105">
                <div class="flex items-center justify-center space-x-2">
                  {/* <Bike size={14} /> */}
                  <span>Mulai Berkendara</span>
                </div>
              </button>
            </A>
            
            <A href="/rewards">
              <button class="w-full py-3 px-4 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl font-semibold text-white hover:bg-white/25 transition-all duration-300">
                <div class="flex items-center justify-center space-x-2">
                  <Award size={14} />
                  <span>Lihat Reward</span>
                </div>
              </button>
            </A>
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
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
};

export default RideHistory; 