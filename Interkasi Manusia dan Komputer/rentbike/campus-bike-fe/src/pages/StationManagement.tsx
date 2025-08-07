import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import { 
  MapPin,
  Bike,
  Battery,
  Wrench,
  Users,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Plus,
  Download,
  Filter,
  Clock,
  Star,
  Activity,
  Zap,
  AlertTriangle,
  CheckCircle,
  Eye,
  Edit,
  Settings,
  Building,
  Gauge,
  BarChart3,
  Calendar,
  School,
  MapIcon,
  Route,
  Wifi,
  Signal,
  Heart,
  Target,
  ArrowUp,
  ArrowDown,
  Minus,
  Navigation,
  Compass,
  Layers,
  Monitor,
  Radio,
  Power,
  Sun,
  CloudRain,
  Thermometer,
  Wind
} from 'lucide-solid';
import StationTable from '../components/table/StationTable';

interface StationStat {
  label: string;
  value: number | string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
  subtitle?: string;
}

interface StationData {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  totalSlots: number;
  availableSlots: number;
  bikesAvailable: number;
  bikesInUse: number;
  bikesMaintenance: number;
  status: 'active' | 'maintenance' | 'offline' | 'full' | 'empty';
  batteryLevel: number;
  lastMaintenance: Date;
  dailyUsage: number;
  weeklyUsage: number;
  popularity: number;
  efficiency: number;
  weatherCondition: string;
  temperature: number;
  connectivity: 'excellent' | 'good' | 'poor' | 'offline';
}

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: any;
  color: string;
  action: () => void;
}

export default function StationManagement() {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [activeTab, setActiveTab] = createSignal('overview');
  const [autoRefresh, setAutoRefresh] = createSignal(true);
  const [lastUpdate, setLastUpdate] = createSignal(new Date());
  const [selectedView, setSelectedView] = createSignal('map');
  const [filterStatus, setFilterStatus] = createSignal('all');

  onMount(() => {
    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    // Auto refresh data every 30 seconds when enabled
    let refreshInterval: any;
    if (autoRefresh()) {
      refreshInterval = setInterval(() => {
        setLastUpdate(new Date());
        // Simulate real-time updates
      }, 30000);
    }

    return () => {
      clearInterval(timeInterval);
      clearInterval(refreshInterval);
    };
  });

  const [stationStats] = createSignal<StationStat[]>([
    {
      label: 'Total Stasiun',
      value: 24,
      change: 2,
      trend: 'up',
      icon: MapPin,
      color: 'from-blue-500 to-blue-600',
      subtitle: '+2 stasiun baru'
    },
    {
      label: 'Stasiun Aktif',
      value: 22,
      change: 0,
      trend: 'stable',
      icon: CheckCircle,
      color: 'from-emerald-500 to-emerald-600',
      subtitle: '91.7% operational'
    },
    {
      label: 'Total Sepeda',
      value: 180,
      change: 5,
      trend: 'up',
      icon: Bike,
      color: 'from-indigo-500 to-indigo-600',
      subtitle: '7.5 sepeda/stasiun'
    },
    {
      label: 'Tingkat Utilisasi',
      value: '78.5%',
      change: 4.2,
      trend: 'up',
      icon: Activity,
      color: 'from-purple-500 to-purple-600',
      subtitle: 'Rata-rata harian'
    },
    {
      label: 'Efisiensi Operasional',
      value: '92.1%',
      change: 1.3,
      trend: 'up',
      icon: Gauge,
      color: 'from-amber-500 to-amber-600',
      subtitle: 'Performance score'
    },
    {
      label: 'Revenue per Stasiun',
      value: 'Rp 47K',
      change: -2.1,
      trend: 'down',
      icon: TrendingUp,
      color: 'from-pink-500 to-pink-600',
      subtitle: 'Rata-rata harian'
    }
  ]);

  const [quickActions] = createSignal<QuickAction[]>([
    {
      id: 'add_station',
      label: 'Tambah Stasiun Baru',
      description: 'Setup stasiun baru di lokasi strategis',
      icon: Plus,
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => console.log('Add station')
    },
    {
      id: 'maintenance_schedule',
      label: 'Jadwal Maintenance',
      description: 'Kelola jadwal perawatan rutin',
      icon: Wrench,
      color: 'bg-emerald-500 hover:bg-emerald-600',
      action: () => console.log('Schedule maintenance')
    },
    {
      id: 'rebalance_bikes',
      label: 'Rebalancing Sepeda',
      description: 'Optimasi distribusi sepeda antar stasiun',
      icon: Route,
      color: 'bg-indigo-500 hover:bg-indigo-600',
      action: () => console.log('Rebalance bikes')
    },
    {
      id: 'monitor_alerts',
      label: 'Monitor Alert',
      description: 'Cek notifikasi dan alert sistem',
      icon: AlertTriangle,
      color: 'bg-amber-500 hover:bg-amber-600',
      action: () => console.log('Check alerts')
    }
  ]);

  // Mock station data
  const [stationsData] = createSignal<StationData[]>([
    {
      id: 'ST001',
      name: 'Stasiun Masjid Darul Hikmah',
      location: 'Depan Masjid Pusat Unpam',
      coordinates: { lat: -6.3155, lng: 106.7286 },
      totalSlots: 12,
      availableSlots: 4,
      bikesAvailable: 8,
      bikesInUse: 6,
      bikesMaintenance: 0,
      status: 'active',
      batteryLevel: 85,
      lastMaintenance: new Date('2024-01-10'),
      dailyUsage: 89,
      weeklyUsage: 567,
      popularity: 94,
      efficiency: 91,
      weatherCondition: 'sunny',
      temperature: 32,
      connectivity: 'excellent'
    },
    {
      id: 'ST002',
      name: 'Stasiun FIK Building',
      location: 'Gedung Fakultas Ilmu Komputer',
      coordinates: { lat: -6.3145, lng: 106.7295 },
      totalSlots: 15,
      availableSlots: 2,
      bikesAvailable: 13,
      bikesInUse: 8,
      bikesMaintenance: 1,
      status: 'active',
      batteryLevel: 92,
      lastMaintenance: new Date('2024-01-08'),
      dailyUsage: 124,
      weeklyUsage: 789,
      popularity: 98,
      efficiency: 96,
      weatherCondition: 'cloudy',
      temperature: 30,
      connectivity: 'excellent'
    },
    {
      id: 'ST003',
      name: 'Stasiun Perpustakaan Pusat',
      location: 'Gedung Perpustakaan Unpam',
      coordinates: { lat: -6.3165, lng: 106.7275 },
      totalSlots: 10,
      availableSlots: 7,
      bikesAvailable: 3,
      bikesInUse: 2,
      bikesMaintenance: 1,
      status: 'active',
      batteryLevel: 67,
      lastMaintenance: new Date('2024-01-12'),
      dailyUsage: 45,
      weeklyUsage: 298,
      popularity: 67,
      efficiency: 73,
      weatherCondition: 'sunny',
      temperature: 31,
      connectivity: 'good'
    },
    {
      id: 'ST004',
      name: 'Stasiun FITK Building',
      location: 'Fakultas Ilmu Tarbiyah dan Keguruan',
      coordinates: { lat: -6.3175, lng: 106.7305 },
      totalSlots: 8,
      availableSlots: 0,
      bikesAvailable: 8,
      bikesInUse: 5,
      bikesMaintenance: 0,
      status: 'full',
      batteryLevel: 78,
      lastMaintenance: new Date('2024-01-11'),
      dailyUsage: 67,
      weeklyUsage: 423,
      popularity: 85,
      efficiency: 88,
      weatherCondition: 'sunny',
      temperature: 32,
      connectivity: 'excellent'
    }
  ]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return ArrowUp;
      case 'down':
        return ArrowDown;
      default:
        return Minus;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'active':
        return { text: 'Aktif', color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle };
      case 'maintenance':
        return { text: 'Maintenance', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Wrench };
      case 'offline':
        return { text: 'Offline', color: 'bg-red-100 text-red-800 border-red-200', icon: AlertTriangle };
      case 'full':
        return { text: 'Penuh', color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Users };
      case 'empty':
        return { text: 'Kosong', color: 'bg-gray-100 text-gray-800 border-gray-200', icon: AlertTriangle };
      default:
        return { text: 'Unknown', color: 'bg-gray-100 text-gray-800 border-gray-200', icon: AlertTriangle };
    }
  };

  const getConnectivityInfo = (connectivity: string) => {
    switch (connectivity) {
      case 'excellent':
        return { text: 'Excellent', color: 'text-green-600', bars: 4 };
      case 'good':
        return { text: 'Good', color: 'text-blue-600', bars: 3 };
      case 'poor':
        return { text: 'Poor', color: 'text-yellow-600', bars: 2 };
      case 'offline':
        return { text: 'Offline', color: 'text-red-600', bars: 0 };
      default:
        return { text: 'Unknown', color: 'text-gray-600', bars: 1 };
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return Sun;
      case 'cloudy':
        return CloudRain;
      case 'rainy':
        return CloudRain;
      default:
        return Sun;
    }
  };

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header */}
      <div class="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPatternStation" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPatternStation)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <MapPin class="w-8 h-8 text-emerald-400" />
              <h1 class="text-3xl font-bold">Manajemen Stasiun Terpadu</h1>
            </div>
            <p class="text-blue-200 text-lg">
              Kelola seluruh ekosistem stasiun Unpam Bike dengan monitoring real-time
            </p>
            <div class="flex items-center space-x-6 mt-4">
              <div class="flex items-center space-x-2">
                <Clock class="w-5 h-5 text-emerald-400" />
                <span class="text-white font-medium">
                  {currentTime().toLocaleTimeString('id-ID')} WIB
                </span>
              </div>
              <div class="flex items-center space-x-2">
                <Star class="w-5 h-5 text-amber-400" />
                <span class="text-white font-medium">Waktu Shalat: {prayerTime()}</span>
              </div>
              <div class="flex items-center space-x-2">
                <Thermometer class="w-5 h-5 text-orange-400" />
                <span class="text-white font-medium">Suhu: 32°C</span>
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div class="flex items-center space-x-3">
            <select
              value={selectedView()}
              onChange={(e) => setSelectedView(e.target.value)}
              class="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="map" class="text-gray-900">Tampilan Peta</option>
              <option value="list" class="text-gray-900">Tampilan List</option>
              <option value="analytics" class="text-gray-900">Tampilan Analytics</option>
            </select>
            <button
              onClick={() => setAutoRefresh(!autoRefresh())}
              class={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                autoRefresh() 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <RefreshCw class={`w-4 h-4 ${autoRefresh() ? 'animate-spin' : ''}`} />
              <span>Auto Refresh</span>
            </button>
            <button class="flex items-center space-x-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white transition-all">
              <Plus class="w-4 h-4" />
              <span>Tambah Stasiun</span>
            </button>
          </div>
        </div>
      </div>

      {/* Station Statistics */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <For each={stationStats()}>
          {(stat) => {
            const TrendIcon = getTrendIcon(stat.trend);
            return (
              <div class="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200/50 overflow-hidden">
                {/* Islamic Geometric Pattern */}
                <div class="absolute top-0 right-0 w-20 h-20 opacity-5">
                  <svg viewBox="0 0 40 40" fill="none">
                    <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
                  </svg>
                </div>
                
                <div class="relative z-10 flex items-start justify-between">
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-600 mb-2">{stat.label}</p>
                    <p class="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
                    {stat.subtitle && (
                      <p class="text-xs text-gray-500 mb-3">{stat.subtitle}</p>
                    )}
                    <div class="flex items-center space-x-2">
                      <TrendIcon class={`w-4 h-4 ${getTrendColor(stat.trend)}`} />
                      <span class={`text-sm font-semibold ${getTrendColor(stat.trend)}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change}%
                      </span>
                      <span class="text-xs text-gray-500">bulan ini</span>
                    </div>
                  </div>
                  <div class={`relative p-4 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon class="w-7 h-7 text-white" />
                    <div class="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
                
                {/* Glow Effect */}
                <div class={`absolute -inset-1 bg-gradient-to-br ${stat.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
              </div>
            );
          }}
        </For>
      </div>

      {/* Quick Actions */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
            <Zap class="w-6 h-6 text-emerald-600" />
            <span>Aksi Cepat Stasiun</span>
          </h2>
          <span class="text-sm text-gray-500">
            Update terakhir: {lastUpdate().toLocaleTimeString('id-ID')}
          </span>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <For each={quickActions()}>
            {(action) => (
              <button
                onClick={action.action}
                class={`group p-4 rounded-xl ${action.color} text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg`}
              >
                <div class="flex items-start space-x-3">
                  <action.icon class="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <div class="text-left">
                    <h3 class="font-semibold text-sm mb-1">{action.label}</h3>
                    <p class="text-xs opacity-90">{action.description}</p>
                  </div>
                </div>
              </button>
            )}
          </For>
        </div>
      </div>

      {/* Station Status Overview */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Station Status */}
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <Monitor class="w-6 h-6 text-blue-600" />
              <span>Status Stasiun Real-time</span>
            </h2>
            <select
              value={filterStatus()}
              onChange={(e) => setFilterStatus(e.target.value)}
              class="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="maintenance">Maintenance</option>
              <option value="offline">Offline</option>
              <option value="full">Penuh</option>
            </select>
          </div>
          
          <div class="space-y-4 max-h-80 overflow-y-auto">
            <For each={stationsData().filter(station => 
              filterStatus() === 'all' || station.status === filterStatus()
            )}>
              {(station) => {
                const statusInfo = getStatusInfo(station.status);
                const connectivityInfo = getConnectivityInfo(station.connectivity);
                const WeatherIcon = getWeatherIcon(station.weatherCondition);
                const utilizationRate = Math.round((station.bikesInUse / station.totalSlots) * 100);
                
                return (
                  <div class="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div class="flex-shrink-0">
                      <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {station.id.slice(-2)}
                      </div>
                    </div>
                    
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center space-x-2 mb-1">
                        <h3 class="font-medium text-gray-900 truncate">{station.name}</h3>
                        <span class={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${statusInfo.color}`}>
                          <statusInfo.icon class="w-3 h-3 mr-1" />
                          {statusInfo.text}
                        </span>
                      </div>
                      
                      <div class="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                        <div class="flex items-center space-x-1">
                          <Bike class="w-3 h-3" />
                          <span>{station.bikesAvailable}/{station.totalSlots}</span>
                        </div>
                        <div class="flex items-center space-x-1">
                          <Battery class="w-3 h-3" />
                          <span>{station.batteryLevel}%</span>
                        </div>
                        <div class="flex items-center space-x-1">
                          <WeatherIcon class="w-3 h-3" />
                          <span>{station.temperature}°C</span>
                        </div>
                        <div class="flex items-center space-x-1">
                          <Signal class={`w-3 h-3 ${connectivityInfo.color}`} />
                          <span>{connectivityInfo.text}</span>
                        </div>
                      </div>
                      
                      {/* Utilization Bar */}
                      <div class="flex items-center space-x-2">
                        <div class="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div 
                            class={`h-full rounded-full transition-all duration-500 ${
                              utilizationRate > 80 ? 'bg-red-500' :
                              utilizationRate > 60 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${utilizationRate}%` }}
                          ></div>
                        </div>
                        <span class="text-xs font-medium text-gray-600 w-12 text-right">
                          {utilizationRate}%
                        </span>
                      </div>
                    </div>
                    
                    <div class="flex-shrink-0 flex items-center space-x-1">
                      <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                        <Eye class="w-4 h-4" />
                      </button>
                      <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                        <Settings class="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              }}
            </For>
          </div>
        </div>

        {/* Performance Metrics */}
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <BarChart3 class="w-6 h-6 text-emerald-600" />
              <span>Metrik Performa</span>
            </h2>
            <button class="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Lihat Detail
            </button>
          </div>
          
          <div class="space-y-6">
            {/* Top Performing Stations */}
            <div>
              <h3 class="text-sm font-medium text-gray-700 mb-3">Stasiun Terbaik (Berdasarkan Popularitas)</h3>
              <div class="space-y-3">
                <For each={stationsData().sort((a, b) => b.popularity - a.popularity).slice(0, 3)}>
                  {(station, index) => (
                    <div class="flex items-center space-x-3">
                      <div class={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        index() === 0 ? 'bg-yellow-500' :
                        index() === 1 ? 'bg-gray-400' :
                        'bg-amber-600'
                      }`}>
                        {index() + 1}
                      </div>
                      <div class="flex-1">
                        <div class="text-sm font-medium text-gray-900">{station.name}</div>
                        <div class="text-xs text-gray-500">{station.dailyUsage} perjalanan/hari</div>
                      </div>
                      <div class="text-right">
                        <div class="text-sm font-bold text-emerald-600">{station.popularity}%</div>
                        <div class="text-xs text-gray-500">popularitas</div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* System Health */}
            <div>
              <h3 class="text-sm font-medium text-gray-700 mb-3">Kesehatan Sistem</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Konektivitas Rata-rata</span>
                  <span class="text-sm font-bold text-green-600">95.8%</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Level Baterai Rata-rata</span>
                  <span class="text-sm font-bold text-blue-600">80.5%</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Efisiensi Operasional</span>
                  <span class="text-sm font-bold text-purple-600">87.1%</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Waktu Downtime</span>
                  <span class="text-sm font-bold text-gray-600">1.2 jam</span>
                </div>
              </div>
            </div>

            {/* Maintenance Schedule */}
            <div>
              <h3 class="text-sm font-medium text-gray-700 mb-3">Jadwal Maintenance Mendatang</h3>
              <div class="space-y-2">
                <div class="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                  <div class="flex items-center space-x-2">
                    <Wrench class="w-4 h-4 text-yellow-600" />
                    <span class="text-sm font-medium text-yellow-800">ST002 - FIK Building</span>
                  </div>
                  <span class="text-xs text-yellow-600">Besok, 08:00</span>
                </div>
                <div class="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                  <div class="flex items-center space-x-2">
                    <Battery class="w-4 h-4 text-blue-600" />
                    <span class="text-sm font-medium text-blue-800">ST003 - Perpustakaan</span>
                  </div>
                  <span class="text-xs text-blue-600">19 Jan, 14:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex items-center space-x-1 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'overview'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <MapPin class="w-4 h-4" />
            <span>Overview Stasiun</span>
          </button>
          <button
            onClick={() => setActiveTab('bikes')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'bikes'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Bike class="w-4 h-4" />
            <span>Fleet Management</span>
          </button>
          <button
            onClick={() => setActiveTab('maintenance')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'maintenance'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Wrench class="w-4 h-4" />
            <span>Maintenance</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'analytics'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart3 class="w-4 h-4" />
            <span>Analytics Stasiun</span>
          </button>
        </div>

        {/* Tab Content */}
        <div class="mt-6">
          <Show when={activeTab() === 'overview' || activeTab() === 'bikes' || activeTab() === 'maintenance'}>
            <StationTable 
              stationType={activeTab()} 
              viewMode={selectedView()}
            />
          </Show>

          <Show when={activeTab() === 'analytics'}>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Station Performance Chart */}
              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Target class="w-5 h-5 text-blue-500" />
                  <span>Performa Harian</span>
                </h3>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Total Perjalanan Hari Ini</span>
                    <span class="text-lg font-bold text-gray-800">325</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Rata-rata per Stasiun</span>
                    <span class="text-lg font-bold text-gray-800">13.5</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Peak Hour</span>
                    <span class="text-lg font-bold text-blue-600">13:00 - 14:00</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Efisiensi Tertinggi</span>
                    <span class="text-lg font-bold text-green-600">FIK Building (96%)</span>
                  </div>
                </div>
              </div>

              {/* Environmental Conditions */}
              <div class="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6 border border-emerald-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Wind class="w-5 h-5 text-emerald-500" />
                  <span>Kondisi Lingkungan</span>
                </h3>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <Thermometer class="w-4 h-4 text-orange-500" />
                      <span class="text-sm text-gray-600">Suhu Rata-rata</span>
                    </div>
                    <span class="text-lg font-bold text-gray-800">31°C</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <Sun class="w-4 h-4 text-yellow-500" />
                      <span class="text-sm text-gray-600">Cuaca Dominan</span>
                    </div>
                    <span class="text-lg font-bold text-gray-800">Cerah</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <Wind class="w-4 h-4 text-blue-500" />
                      <span class="text-sm text-gray-600">Kecepatan Angin</span>
                    </div>
                    <span class="text-lg font-bold text-gray-800">15 km/h</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <Activity class="w-4 h-4 text-purple-500" />
                      <span class="text-sm text-gray-600">Impact pada Usage</span>
                    </div>
                    <span class="text-lg font-bold text-green-600">+12%</span>
                  </div>
                </div>
              </div>
            </div>
          </Show>
        </div>
      </div>

      {/* Real-time Status */}
      <div class="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span class="text-emerald-800 font-medium">
              Sistem monitoring stasiun aktif - Update terakhir: {lastUpdate().toLocaleTimeString('id-ID')}
            </span>
          </div>
          <div class="flex items-center space-x-4 text-sm text-emerald-700">
            <div class="flex items-center space-x-1">
              <Wifi class="w-4 h-4" />
              <span>Network: Online</span>
            </div>
            <div class="flex items-center space-x-1">
              <Signal class="w-4 h-4" />
              <span>Connectivity: 95.8%</span>
            </div>
            <div class="flex items-center space-x-1">
              <Heart class="w-4 h-4" />
              <span>Station Health: Excellent</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}