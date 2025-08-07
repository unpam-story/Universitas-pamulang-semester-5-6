import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Bike,
  MapPin,
  Clock,
  Star,
  Activity,
  Zap,
  RefreshCw,
  Calendar,
  Download,
  Filter,
  Eye,
  PieChart,
  LineChart,
  Target,
  Gauge,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Minus,
  School,
  Building,
  Route,
  Battery,
  Wifi,
  Signal,
  Heart,
  Globe,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-solid';
import AnalyticsTable from '../components/table/AnalyticsTable';

interface AnalyticsStat {
  label: string;
  value: number | string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
  subtitle?: string;
}

interface UsagePattern {
  hour: number;
  usage: number;
  efficiency: number;
}

interface RouteData {
  id: string;
  from: string;
  to: string;
  distance: number;
  usage: number;
  avgDuration: number;
  popularity: number;
}

interface PredictiveData {
  date: string;
  predicted: number;
  actual?: number;
  confidence: number;
}

export default function Analytics() {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [activeTab, setActiveTab] = createSignal('overview');
  const [autoRefresh, setAutoRefresh] = createSignal(true);
  const [lastUpdate, setLastUpdate] = createSignal(new Date());
  const [selectedPeriod, setSelectedPeriod] = createSignal('today');
  const [selectedMetric, setSelectedMetric] = createSignal('usage');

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

  const [analyticsStats] = createSignal<AnalyticsStat[]>([
    {
      label: 'Total Perjalanan Hari Ini',
      value: '2,847',
      change: 12.5,
      trend: 'up',
      icon: Activity,
      color: 'from-blue-500 to-blue-600',
      subtitle: '+356 dari kemarin'
    },
    {
      label: 'Pengguna Aktif',
      value: '1,523',
      change: 8.2,
      trend: 'up',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      subtitle: 'Unik dalam 24 jam'
    },
    {
      label: 'Efisiensi Sistem',
      value: '94.8%',
      change: 2.1,
      trend: 'up',
      icon: Gauge,
      color: 'from-indigo-500 to-indigo-600',
      subtitle: 'Uptime & Performance'
    },
    {
      label: 'Pendapatan Hari Ini',
      value: 'Rp 1.2M',
      change: -3.7,
      trend: 'down',
      icon: TrendingUp,
      color: 'from-amber-500 to-amber-600',
      subtitle: 'Target 85%'
    },
    {
      label: 'Rata-rata Durasi',
      value: '23 menit',
      change: 1.8,
      trend: 'up',
      icon: Clock,
      color: 'from-purple-500 to-purple-600',
      subtitle: 'Per perjalanan'
    },
    {
      label: 'Tingkat Kepuasan',
      value: '4.7/5',
      change: 0.3,
      trend: 'up',
      icon: Star,
      color: 'from-pink-500 to-pink-600',
      subtitle: 'Rating pengguna'
    }
  ]);

  const [usagePatterns] = createSignal<UsagePattern[]>([
    { hour: 0, usage: 12, efficiency: 45 },
    { hour: 1, usage: 8, efficiency: 38 },
    { hour: 2, usage: 5, efficiency: 25 },
    { hour: 3, usage: 3, efficiency: 15 },
    { hour: 4, usage: 7, efficiency: 35 },
    { hour: 5, usage: 25, efficiency: 78 },
    { hour: 6, usage: 68, efficiency: 92 },
    { hour: 7, usage: 145, efficiency: 98 },
    { hour: 8, usage: 178, efficiency: 95 },
    { hour: 9, usage: 156, efficiency: 88 },
    { hour: 10, usage: 134, efficiency: 85 },
    { hour: 11, usage: 167, efficiency: 90 },
    { hour: 12, usage: 189, efficiency: 96 },
    { hour: 13, usage: 201, efficiency: 98 },
    { hour: 14, usage: 178, efficiency: 94 },
    { hour: 15, usage: 156, efficiency: 89 },
    { hour: 16, usage: 145, efficiency: 87 },
    { hour: 17, usage: 167, efficiency: 91 },
    { hour: 18, usage: 123, efficiency: 82 },
    { hour: 19, usage: 89, efficiency: 68 },
    { hour: 20, usage: 67, efficiency: 55 },
    { hour: 21, usage: 45, efficiency: 42 },
    { hour: 22, usage: 34, efficiency: 38 },
    { hour: 23, usage: 23, efficiency: 35 }
  ]);

  const [topRoutes] = createSignal<RouteData[]>([
    { id: '1', from: 'Masjid Darul Hikmah', to: 'FIK Building', distance: 850, usage: 234, avgDuration: 12, popularity: 98 },
    { id: '2', from: 'FIK Building', to: 'Perpustakaan Pusat', distance: 650, usage: 189, avgDuration: 9, popularity: 87 },
    { id: '3', from: 'Gerbang Utama', to: 'FITK Building', distance: 1200, usage: 167, avgDuration: 18, popularity: 92 },
    { id: '4', from: 'Kantin Pusat', to: 'Masjid Darul Hikmah', distance: 450, usage: 156, avgDuration: 7, popularity: 89 },
    { id: '5', from: 'FITK Building', to: 'FIK Building', distance: 750, usage: 134, avgDuration: 11, popularity: 78 }
  ]);

  const [predictiveData] = createSignal<PredictiveData[]>([
    { date: '2024-01-15', predicted: 2847, actual: 2847, confidence: 98 },
    { date: '2024-01-16', predicted: 3120, confidence: 94 },
    { date: '2024-01-17', predicted: 2980, confidence: 91 },
    { date: '2024-01-18', predicted: 3250, confidence: 89 },
    { date: '2024-01-19', predicted: 3150, confidence: 92 },
    { date: '2024-01-20', predicted: 2750, confidence: 86 },
    { date: '2024-01-21', predicted: 2450, confidence: 88 }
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

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header */}
      <div class="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPatternAnalytics" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPatternAnalytics)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <BarChart3 class="w-8 h-8 text-emerald-400" />
              <h1 class="text-3xl font-bold">Dashboard Analitik Komprehensif</h1>
            </div>
            <p class="text-blue-200 text-lg">
              Analisis mendalam performa dan prediksi sistem Unpam Bike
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
                <Activity class="w-5 h-5 text-green-400" />
                <span class="text-white font-medium">Sistem Aktif: 99.7%</span>
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div class="flex items-center space-x-3">
            <select
              value={selectedPeriod()}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              class="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="today" class="text-gray-900">Hari Ini</option>
              <option value="week" class="text-gray-900">Minggu Ini</option>
              <option value="month" class="text-gray-900">Bulan Ini</option>
              <option value="year" class="text-gray-900">Tahun Ini</option>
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
              <Download class="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Statistics */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <For each={analyticsStats()}>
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
                      <span class="text-xs text-gray-500">dari periode sebelumnya</span>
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

      {/* Usage Patterns Chart */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Usage Pattern */}
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <LineChart class="w-6 h-6 text-blue-600" />
              <span>Pola Penggunaan Harian</span>
            </h2>
            <select
              value={selectedMetric()}
              onChange={(e) => setSelectedMetric(e.target.value)}
              class="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="usage">Penggunaan</option>
              <option value="efficiency">Efisiensi</option>
            </select>
          </div>
          
          <div class="space-y-3 max-h-80 overflow-y-auto">
            <For each={usagePatterns()}>
              {(pattern: any) => {
                const value = selectedMetric() === 'usage' ? pattern.usage : pattern.efficiency;
                const maxValue = selectedMetric() === 'usage' ? 201 : 100;
                const percentage = (value / maxValue) * 100;
                
                return (
                  <div class="flex items-center space-x-3">
                    <div class="w-12 text-sm font-medium text-gray-600">
                      {pattern.hour.toString().padStart(2, '0')}:00
                    </div>
                    <div class="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        class={`h-full rounded-full transition-all duration-500 ${
                          selectedMetric() === 'usage' 
                            ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                            : 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div class="w-16 text-sm font-bold text-gray-800 text-right">
                      {selectedMetric() === 'usage' ? value : `${value}%`}
                    </div>
                  </div>
                );
              }}
            </For>
          </div>
        </div>

        {/* Top Routes */}
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <Route class="w-6 h-6 text-emerald-600" />
              <span>Rute Terpopuler</span>
            </h2>
            <button class="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Lihat Semua
            </button>
          </div>
          
          <div class="space-y-4">
            <For each={topRoutes()}>
              {(route, index) => (
                <div class="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div class="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index() + 1}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center space-x-2 text-sm font-medium text-gray-900 mb-1">
                      <MapPin class="w-4 h-4 text-emerald-600" />
                      <span class="truncate">{route.from} → {route.to}</span>
                    </div>
                    <div class="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{route.distance}m</span>
                      <span>~{route.avgDuration} menit</span>
                      <span>{route.usage} perjalanan</span>
                    </div>
                  </div>
                  <div class="flex-shrink-0">
                    <div class="text-right">
                      <div class="text-sm font-bold text-emerald-600">{route.popularity}%</div>
                      <div class="text-xs text-gray-500">popularitas</div>
                    </div>
                  </div>
                </div>
              )}
            </For>
          </div>
        </div>
      </div>

      {/* Predictive Analytics */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
            <Target class="w-6 h-6 text-purple-600" />
            <span>Prediksi & Forecasting</span>
          </h2>
          <div class="flex items-center space-x-2 text-sm text-gray-500">
            <Zap class="w-4 h-4 text-amber-500" />
            <span>AI-Powered Predictions</span>
          </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-7 gap-4">
          <For each={predictiveData()}>
            {(data) => (
              <div class="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-200">
                <div class="text-center">
                  <div class="text-xs font-medium text-gray-600 mb-2">
                    {new Date(data.date).toLocaleDateString('id-ID', { 
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric' 
                    })}
                  </div>
                  <div class="text-lg font-bold text-gray-900 mb-1">
                    {formatNumber(data.predicted)}
                  </div>
                  <div class="text-xs text-purple-600 font-medium mb-2">
                    {data.confidence}% confidence
                  </div>
                  {data.actual && (
                    <div class="text-xs text-emerald-600 font-medium">
                      ✓ Actual: {formatNumber(data.actual)}
                    </div>
                  )}
                </div>
              </div>
            )}
          </For>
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
            <BarChart3 class="w-4 h-4" />
            <span>Overview Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab('behavior')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'behavior'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users class="w-4 h-4" />
            <span>User Behavior</span>
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'performance'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Gauge class="w-4 h-4" />
            <span>System Performance</span>
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'reports'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Download class="w-4 h-4" />
            <span>Custom Reports</span>
          </button>
        </div>

        {/* Tab Content */}
        <div class="mt-6">
          <Show when={activeTab() === 'overview' || activeTab() === 'behavior' || activeTab() === 'performance'}>
            <AnalyticsTable 
              analyticsType={activeTab()} 
              period={selectedPeriod()}
            />
          </Show>

          <Show when={activeTab() === 'reports'}>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Report Templates */}
              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Download class="w-5 h-5 text-blue-500" />
                  <span>Template Laporan</span>
                </h3>
                <div class="space-y-3">
                  <button class="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                    <div class="flex items-center justify-between">
                      <div>
                        <div class="font-medium text-gray-900">Laporan Harian</div>
                        <div class="text-sm text-gray-500">Summary aktivitas harian</div>
                      </div>
                      <Download class="w-4 h-4 text-blue-500" />
                    </div>
                  </button>
                  <button class="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                    <div class="flex items-center justify-between">
                      <div>
                        <div class="font-medium text-gray-900">Laporan Mingguan</div>
                        <div class="text-sm text-gray-500">Analisis trend mingguan</div>
                      </div>
                      <Download class="w-4 h-4 text-emerald-500" />
                    </div>
                  </button>
                  <button class="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                    <div class="flex items-center justify-between">
                      <div>
                        <div class="font-medium text-gray-900">Laporan Finansial</div>
                        <div class="text-sm text-gray-500">Revenue & cost analysis</div>
                      </div>
                      <Download class="w-4 h-4 text-amber-500" />
                    </div>
                  </button>
                </div>
              </div>

              {/* Export Options */}
              <div class="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6 border border-emerald-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Filter class="w-5 h-5 text-emerald-500" />
                  <span>Custom Export</span>
                </h3>
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Periode Data
                    </label>
                    <select class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500">
                      <option>7 hari terakhir</option>
                      <option>30 hari terakhir</option>
                      <option>3 bulan terakhir</option>
                      <option>1 tahun terakhir</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Format Export
                    </label>
                    <div class="grid grid-cols-2 gap-2">
                      <button class="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                        Excel
                      </button>
                      <button class="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm">
                        PDF
                      </button>
                    </div>
                  </div>
                  <button class="w-full px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                    Generate Report
                  </button>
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
              Sistem monitoring aktif - Update terakhir: {lastUpdate().toLocaleTimeString('id-ID')}
            </span>
          </div>
          <div class="flex items-center space-x-4 text-sm text-emerald-700">
            <div class="flex items-center space-x-1">
              <Wifi class="w-4 h-4" />
              <span>API Status: Online</span>
            </div>
            <div class="flex items-center space-x-1">
              <Signal class="w-4 h-4" />
              <span>Data Quality: 99.2%</span>
            </div>
            <div class="flex items-center space-x-1">
              <Heart class="w-4 h-4" />
              <span>System Health: Excellent</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}