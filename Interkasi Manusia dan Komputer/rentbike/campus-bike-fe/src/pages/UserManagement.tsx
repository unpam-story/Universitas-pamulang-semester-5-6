import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import { 
  Users,
  GraduationCap,
  UserCheck,
  UserX,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal,
  Shield,
  Clock,
  Calendar,
  MapPin,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Star,
  School,
  BookOpen,
  Building,
  UserPlus,
  FileText,
  Settings,
  Bell,
  Zap,
  Heart,
  RefreshCw
} from 'lucide-solid';
import UserManagementTable from '../components/table/UserManagementTable';

interface UserStats {
  label: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
}

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: any;
  color: string;
  action: () => void;
}

export default function UserManagement() {
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [activeTab, setActiveTab] = createSignal('overview');
  const [searchText, setSearchText] = createSignal('');
  const [selectedUserType, setSelectedUserType] = createSignal('all');
  const [autoRefresh, setAutoRefresh] = createSignal(true);
  const [lastUpdate, setLastUpdate] = createSignal(new Date());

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

  const [userStats] = createSignal<UserStats[]>([
    {
      label: 'Total Pengguna',
      value: 8547,
      change: 127,
      trend: 'up',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Mahasiswa Aktif',
      value: 7823,
      change: 89,
      trend: 'up',
      icon: GraduationCap,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      label: 'Dosen & Staff',
      value: 542,
      change: 12,
      trend: 'up',
      icon: UserCheck,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      label: 'Pengguna Tamu',
      value: 182,
      change: 26,
      trend: 'up',
      icon: UserPlus,
      color: 'from-amber-500 to-amber-600'
    }
  ]);

  const [quickActions] = createSignal<QuickAction[]>([
    {
      id: 'register_student',
      label: 'Daftar Mahasiswa Baru',
      description: 'Registrasi mahasiswa baru dari SIAKAD',
      icon: GraduationCap,
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => console.log('Register student')
    },
    {
      id: 'add_faculty',
      label: 'Tambah Dosen/Staff',
      description: 'Tambah civitas akademika baru',
      icon: UserPlus,
      color: 'bg-emerald-500 hover:bg-emerald-600',
      action: () => console.log('Add faculty')
    },
    {
      id: 'bulk_import',
      label: 'Import Massal',
      description: 'Import data pengguna dari file Excel',
      icon: Download,
      color: 'bg-indigo-500 hover:bg-indigo-600',
      action: () => console.log('Bulk import')
    },
    {
      id: 'guest_access',
      label: 'Akses Tamu',
      description: 'Kelola akses sementara pengunjung',
      icon: Clock,
      color: 'bg-amber-500 hover:bg-amber-600',
      action: () => console.log('Guest access')
    }
  ]);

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
      {/* Islamic Header */}
      <div class="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPatternUser" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPatternUser)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <Users class="w-8 h-8 text-emerald-400" />
              <h1 class="text-3xl font-bold">Manajemen Pengguna Civitas Akademika</h1>
            </div>
            <p class="text-blue-200 text-lg">
              Kelola seluruh civitas akademika Unpam dengan sistem terintegrasi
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
                <School class="w-5 h-5 text-blue-400" />
                <span class="text-white font-medium">Semester Genap 2024/2025</span>
              </div>
            </div>
          </div>
          
          {/* Controls */}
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
            <button class="flex items-center space-x-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white transition-all">
              <Plus class="w-4 h-4" />
              <span>Tambah Pengguna</span>
            </button>
          </div>
        </div>
      </div>

      {/* User Statistics */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <For each={userStats()}>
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
                    <p class="text-3xl font-bold text-gray-800 mb-2">{stat.value.toLocaleString()}</p>
                    <div class="flex items-center space-x-2">
                      <TrendIcon class={`w-4 h-4 ${getTrendColor(stat.trend)}`} />
                      <span class={`text-sm font-semibold ${getTrendColor(stat.trend)}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change}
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
            <span>Aksi Cepat</span>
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

      {/* User Type Filter & Search */}
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-sm">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div class="flex items-center space-x-4">
            <h2 class="text-xl font-bold text-gray-800">Data Pengguna</h2>
            <div class="flex items-center space-x-2">
              <select
                value={selectedUserType()}
                onChange={(e) => setSelectedUserType(e.target.value)}
                class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm"
              >
                <option value="all">Semua Pengguna</option>
                <option value="student">Mahasiswa</option>
                <option value="faculty">Dosen</option>
                <option value="staff">Staff</option>
                <option value="guest">Tamu</option>
              </select>
            </div>
          </div>
          
          <div class="flex items-center space-x-3">
            <div class="relative">
              <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari pengguna..."
                value={searchText()}
                onInput={(e) => setSearchText(e.target.value)}
                class="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 bg-white text-sm"
              />
            </div>
            <button class="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all">
              <Filter class="w-4 h-4" />
              <span>Filter Lanjutan</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div class="flex items-center space-x-1 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'overview'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Eye class="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            onClick={() => setActiveTab('students')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'students'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <GraduationCap class="w-4 h-4" />
            <span>Mahasiswa</span>
          </button>
          <button
            onClick={() => setActiveTab('faculty')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'faculty'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <UserCheck class="w-4 h-4" />
            <span>Dosen & Staff</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            class={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all ${
              activeTab() === 'analytics'
                ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Activity class="w-4 h-4" />
            <span>Analitik Pengguna</span>
          </button>
        </div>

        {/* Tab Content */}
        <div class="mt-6">
          <Show when={activeTab() === 'overview' || activeTab() === 'students' || activeTab() === 'faculty'}>
            <UserManagementTable 
              userType={activeTab() === 'overview' ? selectedUserType() : activeTab()} 
              searchText={searchText()}
            />
          </Show>

          <Show when={activeTab() === 'analytics'}>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Usage Analytics */}
              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Activity class="w-5 h-5 text-blue-500" />
                  <span>Analitik Penggunaan</span>
                </h3>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Pengguna Aktif Hari Ini</span>
                    <span class="text-lg font-bold text-gray-800">2,847</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Rata-rata Durasi Perjalanan</span>
                    <span class="text-lg font-bold text-gray-800">23 menit</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Total Perjalanan Bulan Ini</span>
                    <span class="text-lg font-bold text-gray-800">18,459</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Tingkat Kepuasan</span>
                    <span class="text-lg font-bold text-green-600">94.8%</span>
                  </div>
                </div>
              </div>

              {/* User Behavior */}
              <div class="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-6 border border-emerald-200">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                  <Heart class="w-5 h-5 text-emerald-500" />
                  <span>Perilaku Pengguna</span>
                </h3>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Fakultas Teratas (FIK)</span>
                    <span class="text-lg font-bold text-gray-800">34.2%</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Waktu Puncak</span>
                    <span class="text-lg font-bold text-gray-800">07:00 - 09:00</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Rute Populer</span>
                    <span class="text-lg font-bold text-gray-800">Masjid - FIK</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Retensi Bulanan</span>
                    <span class="text-lg font-bold text-emerald-600">87.3%</span>
                  </div>
                </div>
              </div>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
} 