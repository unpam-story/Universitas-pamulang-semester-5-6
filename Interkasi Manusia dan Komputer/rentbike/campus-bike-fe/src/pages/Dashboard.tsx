import { createSignal, For, onMount } from 'solid-js';
import { 
  Bike, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Calendar,
  Users,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Eye,
  Filter,
  Download,
  BarChart,
  PieChart,
  Gauge,
  Battery,
  Shield,
  Clock,
  Navigation,
  Heart,
  Sun,
  Moon,
  Bell,
  Globe,
  Star,
  Wrench,
  CreditCard,
  UserCheck,
  Home,
  School
} from 'lucide-solid';

interface DashboardCard {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: any;
  color: string;
  gradient: string;
  description: string;
}

interface RecentActivity {
  id: string;
  type: 'ride' | 'maintenance' | 'alert' | 'completion' | 'emergency';
  title: string;
  description: string;
  time: string;
  location: string;
  user?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

interface StationStatus {
  id: string;
  name: string;
  available: number;
  total: number;
  status: 'active' | 'maintenance' | 'offline';
  battery: number;
  location: string;
}

interface LiveMetric {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'critical';
  icon: any;
}

export default function Dashboard() {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Dhuhur - 12:15');
  const [weatherInfo, setWeatherInfo] = createSignal({ temp: '28°C', condition: 'Cerah' });

  // Update time every minute
  onMount(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  });

  const [dashboardCards] = createSignal<DashboardCard[]>([
    {
      title: 'Total Sepeda Aktif',
      value: '485',
      change: '+12',
      changeType: 'increase',
      icon: Bike,
      color: 'bg-emerald-500',
      gradient: 'from-emerald-500 to-emerald-600',
      description: 'Sepeda siap digunakan'
    },
    {
      title: 'Perjalanan Hari Ini',
      value: '1,247',
      change: '+18%',
      changeType: 'increase',
      icon: Navigation,
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
      description: 'Total trip hari ini'
    },
    {
      title: 'Stasiun Aktif',
      value: '32',
      change: '100%',
      changeType: 'neutral',
      icon: MapPin,
      color: 'bg-indigo-500',
      gradient: 'from-indigo-500 to-indigo-600',
      description: 'Semua stasiun beroperasi'
    },
    {
      title: 'Pengguna Aktif',
      value: '2,847',
      change: '+5.2%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-purple-500',
      gradient: 'from-purple-500 to-purple-600',
      description: 'Civitas akademika terdaftar'
    },
    {
      title: 'Pendapatan Bulan Ini',
      value: 'Rp 28.5M',
      change: '+15.3%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-amber-500',
      gradient: 'from-amber-500 to-amber-600',
      description: 'Revenue dari layanan'
    },
    {
      title: 'Efisiensi Operasional',
      value: '96.8%',
      change: '+2.1%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'bg-green-500',
      gradient: 'from-green-500 to-green-600',
      description: 'Tingkat ketersediaan sistem'
    }
  ]);

  const [recentActivities] = createSignal<RecentActivity[]>([
    {
      id: '1',
      type: 'ride',
      title: 'Perjalanan Baru Dimulai',
      description: 'Mahasiswa Fakultas Ilmu Komputer memulai perjalanan',
      time: '2 menit lalu',
      location: 'Stasiun Perpustakaan Utama',
      user: 'Ahmad Fadhil (FIK)',
      severity: 'low'
    },
    {
      id: '2',
      type: 'alert',
      title: 'Peringatan Baterai Rendah',
      description: 'Sepeda UB-245 memerlukan pengisian daya segera',
      time: '5 menit lalu',
      location: 'Stasiun Masjid Campus',
      severity: 'medium'
    },
    {
      id: '3',
      type: 'maintenance',
      title: 'Maintenance Terjadwal',
      description: 'Pemeliharaan rutin stasiun charging dock',
      time: '15 menit lalu',
      location: 'Stasiun Fakultas Ekonomi',
      severity: 'low'
    },
    {
      id: '4',
      type: 'completion',
      title: 'Perjalanan Selesai',
      description: 'Dosen FEB menyelesaikan perjalanan 2.3 km',
      time: '18 menit lalu',
      location: 'Stasiun Auditorium',
      user: 'Dr. Siti Aminah (FEB)',
      severity: 'low'
    },
    {
      id: '5',
      type: 'emergency',
      title: 'Tombol Darurat Ditekan',
      description: 'Permintaan bantuan dari area parkir Fakultas Hukum',
      time: '25 menit lalu',
      location: 'Dekat Fakultas Hukum',
      user: 'Fatimah Zahra (FH)',
      severity: 'critical'
    },
    {
      id: '6',
      type: 'alert',
      title: 'Stasiun Hampir Penuh',
      description: 'Stasiun Gerbang Utama mencapai kapasitas 90%',
      time: '32 menit lalu',
      location: 'Stasiun Gerbang Utama',
      severity: 'medium'
    }
  ]);

  const [stationStatus] = createSignal<StationStatus[]>([
    {
      id: 'ST001',
      name: 'Masjid Campus',
      available: 8,
      total: 12,
      status: 'active',
      battery: 95,
      location: 'Pusat Kampus'
    },
    {
      id: 'ST002', 
      name: 'Perpustakaan Utama',
      available: 3,
      total: 15,
      status: 'active',
      battery: 87,
      location: 'Zona Akademik'
    },
    {
      id: 'ST003',
      name: 'Fakultas Sains & Teknologi',
      available: 11,
      total: 18,
      status: 'active',
      battery: 92,
      location: 'FIK Building'
    },
    {
      id: 'ST004',
      name: 'Gerbang Utama',
      available: 2,
      total: 20,
      status: 'active',
      battery: 78,
      location: 'Main Entrance'
    },
    {
      id: 'ST005',
      name: 'Auditorium Utama',
      available: 7,
      total: 10,
      status: 'maintenance',
      battery: 65,
      location: 'Pusat Kegiatan'
    }
  ]);

  const [liveMetrics] = createSignal<LiveMetric[]>([
    {
      label: 'Response Time API',
      value: '45ms',
      status: 'good',
      icon: Zap
    },
    {
      label: 'Server Load',
      value: '23%',
      status: 'good',
      icon: Activity
    },
    {
      label: 'Database Health',
      value: '99.9%',
      status: 'good',
      icon: CheckCircle
    },
    {
      label: 'Network Status',
      value: 'Optimal',
      status: 'good',
      icon: Globe
    }
  ]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'ride':
        return Bike;
      case 'maintenance':
        return Wrench;
      case 'alert':
        return AlertTriangle;
      case 'completion':
        return CheckCircle;
      case 'emergency':
        return Shield;
      default:
        return Activity;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'ride':
        return 'text-blue-600 bg-blue-100';
      case 'maintenance':
        return 'text-orange-600 bg-orange-100';
      case 'alert':
        return 'text-amber-600 bg-amber-100';
      case 'completion':
        return 'text-green-600 bg-green-100';
      case 'emergency':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'medium':
        return 'bg-amber-500 text-white';
      case 'low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStationStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100';
      case 'maintenance':
        return 'text-orange-600 bg-orange-100';
      case 'offline':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header with Prayer Time */}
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
              <h1 class="text-3xl font-bold">Unpam Bike Admin Dashboard</h1>
            </div>
            <p class="text-blue-200 text-lg">
              Sistem Monitoring & Manajemen Bike Sharing Unpam
            </p>
            <div class="flex items-center space-x-6 mt-4">
              <div class="flex items-center space-x-2">
                <Clock class="w-5 h-5 text-emerald-400" />
                <span class="text-white font-medium">
                  {currentTime().toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              <div class="flex items-center space-x-2">
                <Star class="w-5 h-5 text-amber-400" />
                <span class="text-white font-medium">Waktu Shalat: {prayerTime()}</span>
              </div>
              <div class="flex items-center space-x-2">
                <Sun class="w-5 h-5 text-orange-400" />
                <span class="text-white font-medium">{weatherInfo().temp} - {weatherInfo().condition}</span>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div class="flex items-center space-x-3">
            <button class="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 text-white transition-all">
              <Bell class="w-4 h-4" />
              <span>Notifikasi</span>
              <span class="bg-red-500 text-xs px-2 py-1 rounded-full">12</span>
            </button>
            <button class="flex items-center space-x-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white transition-all">
              <Shield class="w-4 h-4" />
              <span>Emergency Center</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live System Status */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
            <Activity class="w-6 h-6 text-emerald-600" />
            <span>Status Sistem Real-time</span>
          </h2>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-medium text-green-600">Sistem Aktif</span>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <For each={liveMetrics()}>
            {(metric) => (
              <div class="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200">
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
              </div>
            )}
          </For>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <For each={dashboardCards()}>
          {(card) => (
            <div class="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200/50 overflow-hidden">
              {/* Islamic Geometric Pattern */}
              <div class="absolute top-0 right-0 w-20 h-20 opacity-5">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
                </svg>
              </div>
              
              <div class="relative z-10 flex items-start justify-between">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-600 mb-2">{card.title}</p>
                  <p class="text-3xl font-bold text-gray-800 mb-2">{card.value}</p>
                  <p class="text-xs text-gray-500 mb-3">{card.description}</p>
                  <div class="flex items-center space-x-2">
                    {card.changeType === 'increase' ? (
                      <ArrowUpRight class="w-4 h-4 text-green-500" />
                    ) : card.changeType === 'decrease' ? (
                      <ArrowDownRight class="w-4 h-4 text-red-500" />
                    ) : (
                      <div class="w-4 h-4 bg-gray-400 rounded-full"></div>
                    )}
                    <span class={`text-sm font-semibold ${
                      card.changeType === 'increase' 
                        ? 'text-green-600' 
                        : card.changeType === 'decrease' 
                        ? 'text-red-600' 
                        : 'text-gray-600'
                    }`}>
                      {card.change}
                    </span>
                    <span class="text-xs text-gray-500">vs bulan lalu</span>
                  </div>
                </div>
                <div class={`relative p-4 rounded-2xl bg-gradient-to-br ${card.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon class="w-7 h-7 text-white" />
                  <div class="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              
              {/* Glow Effect */}
              <div class={`absolute -inset-1 bg-gradient-to-br ${card.gradient} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
            </div>
          )}
        </For>
      </div>

      {/* Main Content Grid */}
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div class="xl:col-span-2">
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-xl font-bold text-gray-800 flex items-center space-x-2">
                <Activity class="w-6 h-6 text-blue-600" />
                <span>Aktivitas Terkini</span>
              </h2>
              <button class="text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors">
                Lihat Semua
              </button>
            </div>
            
            <div class="space-y-4">
              <For each={recentActivities()}>
                {(activity) => {
                  const Icon = getActivityIcon(activity.type);
                  return (
                    <div class="group flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50/80 transition-all duration-300 border border-transparent hover:border-gray-200">
                      <div class={`p-3 rounded-xl ${getActivityColor(activity.type)} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon class="w-5 h-5" />
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between mb-2">
                          <div>
                            <h3 class="text-sm font-semibold text-gray-800 mb-1">
                              {activity.title}
                            </h3>
                            <p class="text-sm text-gray-600 mb-2">{activity.description}</p>
                            {activity.user && (
                              <p class="text-xs text-blue-600 font-medium">{activity.user}</p>
                            )}
                          </div>
                          <div class="flex flex-col items-end space-y-1">
                            <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                              {activity.time}
                            </span>
                            {activity.severity && (
                              <span class={`text-xs px-2 py-1 rounded-full font-medium ${getSeverityColor(activity.severity)}`}>
                                {activity.severity === 'critical' ? 'Kritis' :
                                 activity.severity === 'high' ? 'Tinggi' :
                                 activity.severity === 'medium' ? 'Sedang' : 'Rendah'}
                              </span>
                            )}
                          </div>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="inline-flex items-center bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">
                            <MapPin class="w-3 h-3 mr-1" />
                            {activity.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }}
              </For>
            </div>
          </div>
        </div>

        {/* Station Status Sidebar */}
        <div class="space-y-6">
          {/* Station Status Overview */}
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <div class="flex items-center space-x-2 mb-5">
              <div class="p-2 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl">
                <MapPin class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-lg font-bold text-gray-800">Status Stasiun</h3>
            </div>
            
            <div class="space-y-3">
              <For each={stationStatus().slice(0, 5)}>
                {(station) => (
                  <div class="group p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300">
                    <div class="flex items-center justify-between mb-2">
                      <div>
                        <p class="text-sm font-semibold text-gray-800">{station.name}</p>
                        <p class="text-xs text-gray-600">{station.location}</p>
                      </div>
                      <span class={`text-xs px-2 py-1 rounded-full font-medium ${getStationStatusColor(station.status)}`}>
                        {station.status === 'active' ? 'Aktif' : 
                         station.status === 'maintenance' ? 'Maintenance' : 'Offline'}
                      </span>
                    </div>
                    
                    <div class="space-y-2">
                      {/* Bike Availability */}
                      <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-600">Sepeda Tersedia</span>
                        <span class="font-semibold text-gray-800">
                          {station.available}/{station.total}
                        </span>
                      </div>
                      
                      {/* Availability Bar */}
                      <div class="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          class={`h-2 rounded-full transition-all duration-300 ${
                            (station.available / station.total) > 0.7 ? 'bg-green-500' :
                            (station.available / station.total) > 0.3 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={`width: ${(station.available / station.total) * 100}%`}
                        ></div>
                      </div>
                      
                      {/* Battery Status */}
                      <div class="flex items-center justify-between text-sm">
                        <div class="flex items-center space-x-1">
                          <Battery class="w-4 h-4 text-green-600" />
                          <span class="text-gray-600">Baterai</span>
                        </div>
                        <span class="font-semibold text-gray-800">{station.battery}%</span>
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
            
            <button class="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 py-2 rounded-lg transition-colors">
              Lihat Semua Stasiun
            </button>
          </div>

          {/* Emergency & Security Status */}
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <div class="flex items-center space-x-2 mb-5">
              <div class="p-2 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl">
                <Shield class="w-5 h-5 text-white" />
              </div>
              <h3 class="text-lg font-bold text-gray-800">Keamanan & Darurat</h3>
            </div>
            
            <div class="space-y-4">
              <div class="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-3">
                    <CheckCircle class="w-5 h-5 text-green-600" />
                    <div>
                      <p class="text-sm font-semibold text-gray-800">Sistem Keamanan</p>
                      <p class="text-xs text-gray-600">Semua sensor aktif</p>
                    </div>
                  </div>
                  <span class="text-sm font-bold text-green-600">Normal</span>
                </div>
              </div>
              
              <div class="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-3">
                    <AlertTriangle class="w-5 h-5 text-amber-600" />
                    <div>
                      <p class="text-sm font-semibold text-gray-800">Insiden Terbuka</p>
                      <p class="text-xs text-gray-600">Menunggu respons</p>
                    </div>
                  </div>
                  <span class="text-sm font-bold text-amber-600">1</span>
                </div>
              </div>
              
              <div class="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-3">
                    <Heart class="w-5 h-5 text-blue-600" />
                    <div>
                      <p class="text-sm font-semibold text-gray-800">Tim Medis</p>
                      <p class="text-xs text-gray-600">Siaga 24/7</p>
                    </div>
                  </div>
                  <span class="text-sm font-bold text-blue-600">Aktif</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <h3 class="text-lg font-bold text-gray-800 mb-5">Aksi Cepat</h3>
            
            <div class="space-y-3">
              <button class="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <BarChart class="w-5 h-5" />
                <span class="font-medium">Laporan Analytics</span>
              </button>
              
              <button class="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <Users class="w-5 h-5" />
                <span class="font-medium">Manajemen User</span>
              </button>
              
              <button class="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <CreditCard class="w-5 h-5" />
                <span class="font-medium">Financial Dashboard</span>
              </button>
              
              <button class="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <Wrench class="w-5 h-5" />
                <span class="font-medium">Station Management</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 