import { createSignal, createEffect, For, Show, onMount, onCleanup } from 'solid-js';
import { 
  Activity,
  Zap,
  Globe,
  Server,
  Wifi,
  Battery,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Shield,
  Users,
  Bike,
  Clock,
  Thermometer,
  Wind,
  Eye,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Bell,
  Heart,
  Navigation,
  Settings,
  Filter,
  Download,
  Maximize2,
  Sun,
  Cloud,
  CloudRain,
  Star,
  School
} from 'lucide-solid';
import BikeMonitoringTable from '../components/table/BikeMonitoringTable';

interface SystemMetric {
  id: string;
  label: string;
  value: string;
  status: 'good' | 'warning' | 'critical';
  icon: any;
  trend: 'up' | 'down' | 'stable';
  change: string;
}

interface WeatherData {
  temperature: string;
  condition: string;
  humidity: string;
  windSpeed: string;
  icon: any;
}

interface LiveCounter {
  label: string;
  value: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  icon: any;
  color: string;
}

export default function RealtimeMonitoring() {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [isConnected, setIsConnected] = createSignal(true);
  const [lastUpdate, setLastUpdate] = createSignal(new Date());
  const [activeTab, setActiveTab] = createSignal('bikes');
  const [autoRefresh, setAutoRefresh] = createSignal(true);

  // WebSocket simulation
  let refreshInterval: any;

  onMount(() => {
    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    // Auto refresh data every 5 seconds when enabled
    const startAutoRefresh = () => {
      if (autoRefresh()) {
        refreshInterval = setInterval(() => {
          setLastUpdate(new Date());
          // Simulate real-time data updates
          refreshSystemData();
        }, 5000);
      }
    };

    startAutoRefresh();

    createEffect(() => {
      if (autoRefresh()) {
        startAutoRefresh();
      } else {
        clearInterval(refreshInterval);
      }
    });

    onCleanup(() => {
      clearInterval(timeInterval);
      clearInterval(refreshInterval);
    });
  });

  const refreshSystemData = () => {
    // Simulate real-time data updates
    setSystemMetrics(prev => prev.map(metric => ({
      ...metric,
      value: generateRandomValue(metric.id),
      trend: Math.random() > 0.5 ? 'up' : 'down'
    })));
  };

  const generateRandomValue = (metricId: string) => {
    switch (metricId) {
      case 'api_response':
        return `${Math.floor(Math.random() * 50 + 20)}ms`;
      case 'server_load':
        return `${Math.floor(Math.random() * 30 + 15)}%`;
      case 'db_connections':
        return `${Math.floor(Math.random() * 50 + 80)}`;
      case 'network_latency':
        return `${Math.floor(Math.random() * 20 + 5)}ms`;
      case 'active_users':
        return `${Math.floor(Math.random() * 100 + 850)}`;
      case 'system_uptime':
        return `99.${Math.floor(Math.random() * 9 + 1)}%`;
      default:
        return '100%';
    }
  };

  const [systemMetrics, setSystemMetrics] = createSignal<SystemMetric[]>([
    {
      id: 'api_response',
      label: 'Response Time API',
      value: '28ms',
      status: 'good',
      icon: Zap,
      trend: 'stable',
      change: '-2ms'
    },
    {
      id: 'server_load',
      label: 'Beban Server',
      value: '23%',
      status: 'good',
      icon: Server,
      trend: 'down',
      change: '-5%'
    },
    {
      id: 'db_connections',
      label: 'Koneksi Database',
      value: '94',
      status: 'good',
      icon: Activity,
      trend: 'up',
      change: '+3'
    },
    {
      id: 'network_latency',
      label: 'Latensi Jaringan',
      value: '12ms',
      status: 'good',
      icon: Wifi,
      trend: 'stable',
      change: '0ms'
    },
    {
      id: 'active_users',
      label: 'Pengguna Aktif',
      value: '892',
      status: 'good',
      icon: Users,
      trend: 'up',
      change: '+47'
    },
    {
      id: 'system_uptime',
      label: 'Uptime Sistem',
      value: '99.8%',
      status: 'good',
      icon: CheckCircle,
      trend: 'stable',
      change: '0%'
    }
  ]);

  const [weatherData] = createSignal<WeatherData>({
    temperature: '28°C',
    condition: 'Cerah Berawan',
    humidity: '65%',
    windSpeed: '8 km/h',
    icon: Sun
  });

  const [liveCounters] = createSignal<LiveCounter[]>([
    {
      label: 'Perjalanan Aktif',
      value: 247,
      trend: 'up',
      change: 12,
      icon: Navigation,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Sepeda Tersedia',
      value: 423,
      trend: 'down',
      change: -8,
      icon: Bike,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      label: 'Stasiun Aktif',
      value: 32,
      trend: 'stable',
      change: 0,
      icon: MapPin,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      label: 'Alert Aktif',
      value: 3,
      trend: 'down',
      change: -2,
      icon: AlertTriangle,
      color: 'from-amber-500 to-amber-600'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-amber-600 bg-amber-100';
      case 'critical':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return TrendingUp;
      case 'down':
        return TrendingDown;
      default:
        return () => <div class="w-4 h-4 bg-gray-400 rounded-full"></div>;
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

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header with Real-time Status */}
      <div class="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPattern)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <School class="w-8 h-8 text-emerald-400" />
              <h1 class="text-3xl font-bold">Real-time Monitoring Unpam Bike</h1>
            </div>
            <p class="text-blue-200 text-lg">
              Monitoring & Surveillance System 24/7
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
                <Sun class="w-5 h-5 text-orange-400" />
                <span class="text-white font-medium">{weatherData().temperature} - {weatherData().condition}</span>
              </div>
            </div>
          </div>
          
          {/* Connection Status & Controls */}
          <div class="flex items-center space-x-3">
            <div class="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div class={`w-3 h-3 rounded-full ${isConnected() ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <span class="text-white font-medium">
                {isConnected() ? 'Terhubung' : 'Terputus'}
              </span>
            </div>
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
            <button class="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-xl text-white transition-all">
              <Shield class="w-4 h-4" />
              <span>Emergency</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Counters */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <For each={liveCounters()}>
          {(counter) => {
            const TrendIcon = getTrendIcon(counter.trend);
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
                    <p class="text-sm font-medium text-gray-600 mb-2">{counter.label}</p>
                    <p class="text-3xl font-bold text-gray-800 mb-2">{counter.value.toLocaleString()}</p>
                    <div class="flex items-center space-x-2">
                      <TrendIcon class={`w-4 h-4 ${getTrendColor(counter.trend)}`} />
                      <span class={`text-sm font-semibold ${getTrendColor(counter.trend)}`}>
                        {counter.change > 0 ? '+' : ''}{counter.change}
                      </span>
                      <span class="text-xs text-gray-500">real-time</span>
                    </div>
                  </div>
                  <div class={`relative p-4 rounded-2xl bg-gradient-to-br ${counter.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <counter.icon class="w-7 h-7 text-white" />
                    <div class="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
                
                {/* Glow Effect */}
                <div class={`absolute -inset-1 bg-gradient-to-br ${counter.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
              </div>
            );
          }}
        </For>
      </div>

      {/* System Metrics */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
            <Activity class="w-6 h-6 text-emerald-600" />
            <span>Metrik Sistem Real-time</span>
          </h2>
          <div class="flex items-center space-x-3">
            <span class="text-sm text-gray-500">
              Update terakhir: {lastUpdate().toLocaleTimeString('id-ID')}
            </span>
            <button
              onClick={() => refreshSystemData()}
              class="flex items-center space-x-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all"
            >
              <RefreshCw class="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <For each={systemMetrics()}>
            {(metric) => {
              const TrendIcon = getTrendIcon(metric.trend);
              return (
                <div class="group p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300">
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center space-x-3">
                      <metric.icon class={`w-5 h-5 ${
                        metric.status === 'good' ? 'text-green-600' :
                        metric.status === 'warning' ? 'text-amber-600' : 'text-red-600'
                      }`} />
                      <div>
                        <p class="text-sm font-medium text-gray-700">{metric.label}</p>
                        <p class="text-lg font-bold text-gray-800">{metric.value}</p>
                      </div>
                    </div>
                    <div class="flex flex-col items-end space-y-1">
                      <span class={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(metric.status)}`}>
                        {metric.status === 'good' ? 'Normal' :
                         metric.status === 'warning' ? 'Peringatan' : 'Kritis'}
                      </span>
                      <div class="flex items-center space-x-1">
                        <TrendIcon class={`w-3 h-3 ${getTrendColor(metric.trend)}`} />
                        <span class={`text-xs font-medium ${getTrendColor(metric.trend)}`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-sm">
        <div class="flex items-center space-x-1 p-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab() === 'overview'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Eye class="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setActiveTab('bikes')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab() === 'bikes'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Bike class="w-4 h-4" />
            <span>Monitoring Sepeda</span>
          </button>
          <button
            onClick={() => setActiveTab('stations')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab() === 'stations'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <MapPin class="w-4 h-4" />
            <span>Monitoring Stasiun</span>
          </button>
          <button
            onClick={() => setActiveTab('incidents')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab() === 'incidents'
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <AlertTriangle class="w-4 h-4" />
            <span>Monitoring Insiden</span>
          </button>
        </div>

        {/* Tab Content */}
        <div class="p-6">
          <Show when={activeTab() === 'overview'}>
            <div class="space-y-6">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Weather & Environment */}
                <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                              <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Sun class="w-5 h-5 text-orange-500" />
              <span>Cuaca & Lingkungan</span>
            </h3>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <p class="text-sm text-gray-600">Suhu</p>
                      <p class="text-2xl font-bold text-gray-800">{weatherData().temperature}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Kondisi</p>
                      <p class="text-lg font-medium text-gray-800">{weatherData().condition}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Kelembaban</p>
                      <p class="text-lg font-medium text-gray-800">{weatherData().humidity}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Kecepatan Angin</p>
                      <p class="text-lg font-medium text-gray-800">{weatherData().windSpeed}</p>
                    </div>
                  </div>
                </div>

                {/* System Health Summary */}
                <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                    <Heart class="w-5 h-5 text-red-500" />
                    <span>Kesehatan Sistem</span>
                  </h3>
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-600">Status Keseluruhan</span>
                      <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        Sehat
                      </span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-600">Komponen Aktif</span>
                      <span class="text-lg font-bold text-gray-800">28/30</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-600">Peringatan Aktif</span>
                      <span class="text-lg font-bold text-amber-600">2</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-600">Error Kritis</span>
                      <span class="text-lg font-bold text-green-600">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Show>

          <Show when={activeTab() === 'bikes'}>
            <BikeMonitoringTable />
          </Show>

          <Show when={activeTab() === 'stations'}>
            <div class="text-center py-12 text-gray-500">
              <MapPin class="w-16 h-16 mx-auto mb-4" />
              <p>Station Monitoring Table akan ditambahkan di sini</p>
            </div>
          </Show>

          <Show when={activeTab() === 'incidents'}>
            <div class="text-center py-12 text-gray-500">
              <AlertTriangle class="w-16 h-16 mx-auto mb-4" />
              <p>Incident Monitoring Table akan ditambahkan di sini</p>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
} 