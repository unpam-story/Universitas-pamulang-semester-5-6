import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import { 
  AlertTriangle, 
  Shield, 
  Heart, 
  Phone,
  MapPin,
  Clock,
  Users,
  Activity,
  Bell,
  Radio,
  Zap,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  Filter,
  Search,
  Send,
  Volume2,
  Navigation,
  Thermometer,
  CloudRain,
  Wind,
  Sun,
  Calendar,
  Target,
  BarChart3,
  PieChart,
  MessageSquare,
  Camera,
  Bike,
  Building, 
  Siren,
  Star,
  School
} from 'lucide-solid';
import EmergencyTable from '../components/table/EmergencyTable';

interface EmergencyIncident {
  id: string;
  type: 'medical' | 'technical' | 'security' | 'weather' | 'traffic';
  title: string;
  description: string;
  location: string;
  coordinates: [number, number];
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'responding' | 'resolved' | 'escalated';
  reportedAt: Date;
  reportedBy: string;
  assignedTo?: string;
  responseTime?: number;
}

interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  department: string;
  available: boolean;
}

interface SafetyMetrics {
  totalIncidents: number;
  activeIncidents: number;
  averageResponseTime: number;
  resolutionRate: number;
  safetyScore: number;
}

export default function Emergency() {
  const [selectedTab, setSelectedTab] = createSignal('incidents');
  const [selectedSeverity, setSelectedSeverity] = createSignal('all');
  const [selectedType, setSelectedType] = createSignal('all');
  const [searchQuery, setSearchQuery] = createSignal('');
  const [loading, setLoading] = createSignal(false);
  const [lastUpdated, setLastUpdated] = createSignal(new Date());
  const [emergencyMode, setEmergencyMode] = createSignal(false);
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [autoRefresh, setAutoRefresh] = createSignal(true);

  onMount(() => {
    // Update time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    // Auto refresh data every 30 seconds when enabled
    let refreshInterval: any;
    if (autoRefresh()) {
      refreshInterval = setInterval(() => {
        setLastUpdated(new Date());
      }, 30000);
    }

    return () => {
      clearInterval(timeInterval);
      clearInterval(refreshInterval);
    };
  });

  // Sample data - in real app, this would come from API
  const [safetyMetrics, setSafetyMetrics] = createSignal<SafetyMetrics>({
    totalIncidents: 23,
    activeIncidents: 3,
    averageResponseTime: 4.2,
    resolutionRate: 94.5,
    safetyScore: 8.7
  });

  const [incidents, setIncidents] = createSignal<EmergencyIncident[]>([
    {
      id: '1',
      type: 'medical',
      title: 'Mahasiswa Terjatuh dari Sepeda',
      description: 'Mahasiswa mengalami luka ringan di lutut setelah terjatuh saat berkendara',
      location: 'Depan Fakultas Syariah',
      coordinates: [-6.2394, 106.8267],
      severity: 'medium',
      status: 'responding',
      reportedAt: new Date(Date.now() - 15 * 60 * 1000),
      reportedBy: 'Ahmad Rizki (Mahasiswa)',
      assignedTo: 'Tim Medis Kampus',
      responseTime: 3.5
    },
    {
      id: '2',
      type: 'technical',
      title: 'Kerusakan Stasiun Charging',
      description: 'Stasiun charging mengalami korsleting listrik',
      location: 'Stasiun Unpam 03 - Perpustakaan',
      coordinates: [-6.2389, 106.8272],
      severity: 'high',
      status: 'active',
      reportedAt: new Date(Date.now() - 25 * 60 * 1000),
      reportedBy: 'Sistem Monitoring Otomatis'
    },
    {
      id: '3',
      type: 'security',
      title: 'Sepeda Hilang dari Stasiun',
      description: 'Laporan kehilangan sepeda dari stasiun Unpam 05',
      location: 'Stasiun Unpam 05 - Asrama',
      coordinates: [-6.2401, 106.8255],
      severity: 'medium',
      status: 'active',
      reportedAt: new Date(Date.now() - 45 * 60 * 1000),
      reportedBy: 'Petugas Keamanan Kampus'
    }
  ]);

  const [emergencyContacts, setEmergencyContacts] = createSignal<EmergencyContact[]>([
    {
      id: '1',
      name: 'Dr. Siti Aminah',
      role: 'Kepala UKS',
      phone: '+62-21-1234-5678',
      department: 'Unit Kesehatan Siswa',
      available: true
    },
    {
      id: '2',
      name: 'Budi Santoso',
      role: 'Kepala Keamanan',
      phone: '+62-21-1234-5679',
      department: 'Keamanan Kampus',
      available: true
    },
    {
      id: '3',
      name: 'Ir. Ahmad Yusuf',
      role: 'Teknisi Senior',
      phone: '+62-21-1234-5680',
      department: 'Teknik & Maintenance',
      available: false
    }
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-[#10B981] bg-[#10B981]/10';
      case 'medium': return 'text-[#F59E0B] bg-[#F59E0B]/10';
      case 'high': return 'text-[#EF4444] bg-[#EF4444]/10';
      case 'critical': return 'text-[#DC2626] bg-[#DC2626]/10';
      default: return 'text-[#64748B] bg-[#64748B]/10';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'medical': return Heart;
      case 'technical': return Zap;
      case 'security': return Shield;
      case 'weather': return CloudRain;
      case 'traffic': return Bike;
      default: return AlertTriangle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-[#EF4444] bg-[#EF4444]/10';
      case 'responding': return 'text-[#F59E0B] bg-[#F59E0B]/10';
      case 'resolved': return 'text-[#10B981] bg-[#10B981]/10';
      case 'escalated': return 'text-[#DC2626] bg-[#DC2626]/10';
      default: return 'text-[#64748B] bg-[#64748B]/10';
    }
  };

  const refreshData = async () => {
    setLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setLoading(false);
    }, 1000);
  };

  const toggleEmergencyMode = () => {
    setEmergencyMode(!emergencyMode());
  };

  const filteredIncidents = () => {
    return incidents().filter(incident => {
      const matchesSeverity = selectedSeverity() === 'all' || incident.severity === selectedSeverity();
      const matchesType = selectedType() === 'all' || incident.type === selectedType();
      const matchesSearch = incident.title.toLowerCase().includes(searchQuery().toLowerCase()) ||
                           incident.description.toLowerCase().includes(searchQuery().toLowerCase()) ||
                           incident.location.toLowerCase().includes(searchQuery().toLowerCase());
      return matchesSeverity && matchesType && matchesSearch;
    });
  };

  const tabs = [
    { id: 'incidents', label: 'Manajemen Insiden', icon: AlertTriangle },
    { id: 'response', label: 'Tim Respons', icon: Users },
    { id: 'monitoring', label: 'Monitoring Keamanan', icon: Eye },
    { id: 'analytics', label: 'Analisis Darurat', icon: BarChart3 }
  ];

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header with Emergency Status */}
      <div class="relative bg-gradient-to-r from-slate-900 via-red-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPatternEmergency" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPatternEmergency)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <Shield class="w-8 h-8 text-red-400" />
              <h1 class="text-3xl font-bold">Pusat Darurat & Keamanan Unpam Bike</h1>
              <Show when={emergencyMode()}>
                <div class="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-bold animate-pulse">
                  <Siren class="w-4 h-4" />
                  MODE DARURAT AKTIF
                </div>
              </Show>
            </div>
            <p class="text-red-200 text-lg">
              Sistem manajemen darurat dan respons cepat 24/7 untuk keamanan kampus
            </p>
            <div class="flex items-center space-x-6 mt-4">
              <div class="flex items-center space-x-2">
                <Clock class="w-5 h-5 text-red-400" />
                <span class="text-white font-medium">
                  {currentTime().toLocaleTimeString('id-ID')} WIB
                </span>
              </div>
              <div class="flex items-center space-x-2">
                <Star class="w-5 h-5 text-amber-400" />
                <span class="text-white font-medium">Waktu Shalat: {prayerTime()}</span>
              </div>
              <div class="flex items-center space-x-2">
                <School class="w-5 h-5 text-blue-400" />
                <span class="text-white font-medium">Status: {emergencyMode() ? 'DARURAT' : 'Normal'}</span>
              </div>
            </div>
          </div>
          
          {/* Emergency Controls */}
          <div class="flex items-center space-x-3">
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
            <button
              onClick={toggleEmergencyMode}
              class={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                emergencyMode() 
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg animate-pulse' 
                  : 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg'
              }`}
            >
              <Siren class="w-5 h-5" />
              {emergencyMode() ? 'NONAKTIFKAN DARURAT' : 'AKTIVASI DARURAT'}
            </button>
          </div>
        </div>
      </div>

      {/* Safety Metrics Overview */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-xl flex items-center justify-center">
              <AlertTriangle class="w-6 h-6 text-white" />
            </div>
            <div class="text-right">
              <div class="text-xs text-[#64748B]">Bulan ini</div>
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {safetyMetrics().totalIncidents}
          </h3>
          <p class="text-[#64748B] text-sm">Total Insiden</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-xl flex items-center justify-center">
              <Activity class="w-6 h-6 text-white" />
            </div>
            <div class="flex items-center gap-1 text-[#F59E0B] text-sm font-medium">
              <TrendingUp class="w-4 h-4" />
              Real-time
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {safetyMetrics().activeIncidents}
          </h3>
          <p class="text-[#64748B] text-sm">Insiden Aktif</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] rounded-xl flex items-center justify-center">
              <Clock class="w-6 h-6 text-white" />
            </div>
            <div class="text-xs text-[#10B981]">Target: 5 menit</div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {safetyMetrics().averageResponseTime} min
          </h3>
          <p class="text-[#64748B] text-sm">Rata-rata Respons</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center">
              <CheckCircle class="w-6 h-6 text-white" />
            </div>
            <div class="text-xs text-[#10B981]">+2.1%</div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {safetyMetrics().resolutionRate}%
          </h3>
          <p class="text-[#64748B] text-sm">Tingkat Penyelesaian</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-xl flex items-center justify-center">
              <Target class="w-6 h-6 text-white" />
            </div>
            <div class="text-xs text-[#10B981]">Sangat Baik</div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {safetyMetrics().safetyScore}/10
          </h3>
          <p class="text-[#64748B] text-sm">Skor Keamanan</p>
        </div>
      </div>

      {/* Emergency Broadcasting */}
      <Show when={emergencyMode()}>
        <div class="mb-8">
          <div class="bg-gradient-to-r from-[#EF4444] to-[#DC2626] rounded-2xl p-6 text-white shadow-2xl animate-pulse">
            <div class="flex items-center gap-4 mb-4">
              <Volume2 class="w-8 h-8" />
              <h3 class="text-xl font-bold">Siaran Darurat Kampus</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button class="flex items-center gap-2 px-4 py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
                <Bell class="w-5 h-5" />
                Siaran Kampus
              </button>
              <button class="flex items-center gap-2 px-4 py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
                <Send class="w-5 h-5" />
                SMS Massal
              </button>
              <button class="flex items-center gap-2 px-4 py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
                <Radio class="w-5 h-5" />
                Notifikasi App
              </button>
            </div>
          </div>
        </div>
      </Show>

      {/* Navigation Tabs */}
      <div class="mb-8">
        <div class="flex flex-wrap gap-2 p-1 bg-white rounded-2xl shadow-lg border border-[#E2E8F0]">
          <For each={tabs}>
            {(tab) => (
              <button
                onClick={() => setSelectedTab(tab.id)}
                class={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedTab() === tab.id
                    ? 'bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white shadow-lg'
                    : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC]'
                }`}
              >
                <tab.icon class="w-5 h-5" />
                {tab.label}
              </button>
            )}
          </For>
        </div>
      </div>

      {/* Tab Content */}
      <Show when={selectedTab() === 'incidents'}>
        <div class="space-y-8">
          <EmergencyTable tableType="incidents" searchText={searchQuery()} />
        </div>
      </Show>

      <Show when={selectedTab() === 'response'}>
        <div class="space-y-8">
          <EmergencyTable tableType="contacts" searchText={searchQuery()} />
          
          {/* Quick Response Actions */}
          <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
            <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <Zap class="w-6 h-6 text-red-600" />
              <span>Aksi Respons Cepat</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Bell class="w-8 h-8 mb-4" />
                <h3 class="text-lg font-bold mb-2">Panggil Ambulans</h3>
                <p class="text-sm text-red-100">Respons medis darurat</p>
              </div>

              <div class="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Shield class="w-8 h-8 mb-4" />
                <h3 class="text-lg font-bold mb-2">Alert Keamanan</h3>
                <p class="text-sm text-amber-100">Aktifkan protokol keamanan</p>
              </div>

              <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Zap class="w-8 h-8 mb-4" />
                <h3 class="text-lg font-bold mb-2">Tim Teknis</h3>
                <p class="text-sm text-blue-100">Perbaikan sistem</p>
              </div>

              <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <Building class="w-8 h-8 mb-4" />
                <h3 class="text-lg font-bold mb-2">Evakuasi</h3>
                <p class="text-sm text-purple-100">Protokol evakuasi kampus</p>
              </div>
            </div>
          </div>
        </div>
      </Show>

      <Show when={selectedTab() === 'monitoring'}>
        <div class="space-y-8">
          {/* Real-time Campus Monitoring */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Monitoring Kampus Real-time</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Camera class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">CCTV Network</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">48/50</p>
                    <p class="text-sm text-[#64748B]">Online</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Eye class="w-5 h-5 text-[#3B82F6]" />
                    <span class="font-medium text-[#1E293B]">AI Detection</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">Active</p>
                    <p class="text-sm text-[#64748B]">Anomaly Detection</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Bike class="w-5 h-5 text-[#8B5CF6]" />
                    <span class="font-medium text-[#1E293B]">Bike Tracking</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">847/850</p>
                    <p class="text-sm text-[#64748B]">Tracked</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Kondisi Lingkungan</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Thermometer class="w-5 h-5 text-[#F59E0B]" />
                    <span class="font-medium text-[#1E293B]">Suhu</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">28°C</p>
                    <p class="text-sm text-[#64748B]">Normal</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#06B6D4]/10 to-[#0891B2]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <CloudRain class="w-5 h-5 text-[#06B6D4]" />
                    <span class="font-medium text-[#1E293B]">Cuaca</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">Cerah</p>
                    <p class="text-sm text-[#64748B]">Aman untuk berkendara</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Wind class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Kualitas Udara</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">Baik</p>
                    <p class="text-sm text-[#64748B]">AQI: 45</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Show>

      <Show when={selectedTab() === 'analytics'}>
        <div class="space-y-8">
          {/* Emergency Analytics */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Analisis Pola Insiden</h3>
              <div class="h-64 flex items-center justify-center text-[#94A3B8]">
                <div class="text-center">
                  <BarChart3 class="w-16 h-16 mx-auto mb-4" />
                  <p>Chart Analisis Insiden</p>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Efektivitas Respons</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Target class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Response Time</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">4.2 min</p>
                    <p class="text-sm text-[#10B981]">16% lebih cepat</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <CheckCircle class="w-5 h-5 text-[#3B82F6]" />
                    <span class="font-medium text-[#1E293B]">Resolution Rate</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">94.5%</p>
                    <p class="text-sm text-[#3B82F6]">+2.1% bulan ini</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Users class="w-5 h-5 text-[#8B5CF6]" />
                    <span class="font-medium text-[#1E293B]">User Satisfaction</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">4.8/5</p>
                    <p class="text-sm text-[#8B5CF6]">Sangat Puas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Performance */}
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
            <h3 class="text-xl font-bold text-[#1E293B] mb-6">Performa Keamanan</h3>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div class="text-center p-4 bg-gradient-to-br from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                <Target class="w-8 h-8 text-[#10B981] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">0</p>
                <p class="text-sm text-[#64748B]">Insiden Serius</p>
                <p class="text-xs text-[#10B981] mt-1">30 hari terakhir</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                <Shield class="w-8 h-8 text-[#3B82F6] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">99.2%</p>
                <p class="text-sm text-[#64748B]">Uptime Sistem</p>
                <p class="text-xs text-[#3B82F6] mt-1">+0.3% bulan ini</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                <Activity class="w-8 h-8 text-[#8B5CF6] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">15</p>
                <p class="text-sm text-[#64748B]">Drill Darurat</p>
                <p class="text-xs text-[#8B5CF6] mt-1">Tahun ini</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                <CheckCircle class="w-8 h-8 text-[#F59E0B] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">8.7</p>
                <p class="text-sm text-[#64748B]">Safety Score</p>
                <p class="text-xs text-[#F59E0B] mt-1">Sangat Baik</p>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </div>
  );
} 