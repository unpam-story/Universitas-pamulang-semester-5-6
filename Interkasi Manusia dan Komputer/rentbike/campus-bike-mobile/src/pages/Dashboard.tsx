import { Component, For, createSignal, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { A } from '@solidjs/router';
import { appState } from '../stores/appStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { 
  MapPin, 
  QrCode, 
  Users, 
  Gift, 
  Bell, 
  User, 
  CheckCircle,
  ArrowRight,
  Calendar,
  TrendingUp,
  Shield,
  Star,
  Zap,
  Leaf,
  Award,
  Eye,
  Phone,
  Mail,
  X,
  AlertTriangle,
  Info,
  Settings,
  Bike,
  Battery,
  Navigation,
  Heart,
  Clock,
  Target,
  Compass
} from 'lucide-solid';

interface QuickAction {
  title: string;
  description: string;
  icon: Component<{ size?: number; class?: string }>;
  href: string;
  color: string;
  bgGradient: string;
}

interface StatusItem {
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  date: string;
  description: string;
}

interface NewsItem {
  title: string;
  description: string;
  date: string;
  category: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
}

const Dashboard: Component = () => {
  const [showNotifications, setShowNotifications] = createSignal(false);
  const [notifications, setNotifications] = createSignal<NotificationItem[]>([
    {
      id: '1',
      title: 'Sepeda Berhasil Dikunci',
      message: 'Perjalanan dari Fakultas Sains ke Perpustakaan selesai. CO₂ yang dihemat: 2.5kg',
      time: '2 menit lalu',
      type: 'success',
      read: false
    },
    {
      id: '2',
      title: 'Waktu Sholat Dzuhur',
      message: 'Waktu sholat Dzuhur telah tiba. Perjalanan dihentikan sementara.',
      time: '1 jam lalu',
      type: 'info',
      read: false
    },
    {
      id: '3',
      title: 'Maintenance Sepeda',
      message: 'Sepeda UB-101 sedang maintenance. Pilih sepeda lain di stasiun terdekat.',
      time: '3 jam lalu',
      type: 'warning',
      read: true
    },
    {
      id: '4',
      title: 'Eco Challenge Berhasil!',
      message: 'Selamat! Anda berhasil mencapai target 50kg CO₂ bulan ini.',
      time: '1 hari lalu',
      type: 'success',
      read: true
    }
  ]);

  const unreadCount = () => notifications().filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'error': return X;
      default: return Info;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-emerald-400 bg-emerald-500/20';
      case 'warning': return 'text-amber-400 bg-amber-500/20';
      case 'error': return 'text-red-400 bg-red-500/20';
      default: return 'text-blue-400 bg-blue-500/20';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const user = () => ({
    ...appState.user,
    nim: '221011750xxx',
    faculty: 'Fakultas Ilmu Komputer',
    status: 'Mahasiswa Aktif',
    ecoLevel: 5
  });

  const quickActions: QuickAction[] = [
    {
      title: 'Cari Sepeda',
      description: 'Temukan sepeda dan periksa ketersediaan',
      icon: MapPin,
      href: '/bike-finder',
      color: 'text-emerald-400',
      bgGradient: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Scan QR Code',
      description: 'Pindai QR code untuk membuka sepeda',
      icon: QrCode,
      href: '/qr-scanner',
      color: 'text-blue-400',
      bgGradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Komunitas',
      description: 'Bergabung dengan komunitas eco-friendly UNPAM',
      icon: Users,
      href: '/community',
      color: 'text-purple-400',
      bgGradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Eco Rewards',
      description: 'Tukar poin eco dengan hadiah menarik',
      icon: Gift,
      href: '/rewards',
      color: 'text-amber-400',
      bgGradient: 'from-amber-500 to-amber-600'
    }
  ];

  const statusItems: StatusItem[] = [
    {
      title: 'Perjalanan Aktif #UB2024',
      status: 'in-progress',
      date: '2024-12-28',
      description: 'Dari Fakultas Sains ke Perpustakaan • 12 menit'
    },
    {
      title: 'Eco Challenge Ramadhan',
      status: 'completed',
      date: '2024-12-20',
      description: 'Target 50kg CO₂ tercapai! • Reward: 500 poin'
    }
  ];

  const newsItems: NewsItem[] = [
    {
      title: 'Program UNPAM Bike Ramah Lingkungan Resmi Diluncurkan',
      description: 'Sistem bike sharing untuk civitas akademika UNPAM Tangsel dengan teknologi terdepan',
      date: '1 hari yang lalu',
      category: 'Pengumuman'
    },
    {
      title: 'Stasiun Baru di Fakultas Ekonomi & Bisnis',
      description: 'Kini tersedia 20 sepeda listrik baru di area FEB dengan charging station',
      date: '3 hari yang lalu',
      category: 'Update'
    },
    {
      title: 'Tips Berkendara Aman & Islami',
      description: 'Panduan berkendara dengan nilai-nilai Islam dan kesadaran lingkungan',
      date: '1 minggu yang lalu',
      category: 'Tips'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30';
      case 'in-progress': return 'text-amber-400 bg-amber-500/20 border-amber-500/30';
      case 'pending': return 'text-slate-400 bg-slate-500/20 border-slate-500/30';
      default: return 'text-slate-400 bg-slate-500/20 border-slate-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Selesai';
      case 'in-progress': return 'Dalam Proses';
      case 'pending': return 'Menunggu';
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

      {/* Notification Panel */}
      <Show when={showNotifications()}>
        <div class="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
          <div 
            class="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowNotifications(false)}
          ></div>
          
          <div class="relative bg-white/15 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/30 max-w-sm w-full max-h-[32rem] animate-slide-down overflow-hidden">
            <div class="bg-gradient-to-r from-emerald-500 via-blue-500 to-amber-500 p-4 text-white">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Bell size={20} class="text-white" />
                  </div>
                  <div>
                    <h3 class="font-bold text-lg font-display">Notifikasi</h3>
                    <p class="text-sm opacity-90">
                      {unreadCount() > 0 ? `${unreadCount()} notifikasi baru` : 'Semua sudah dibaca'}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  class="text-white hover:bg-white/20 rounded-full w-8 h-8 p-0"
                  onClick={() => setShowNotifications(false)}
                >
                  <X size={18} />
                </Button>
              </div>
              
              <Show when={unreadCount() > 0}>
                <div class="mt-3 flex justify-end">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    class="text-white hover:bg-white/20 text-xs px-3 py-1 rounded-full"
                    onClick={markAllAsRead}
                  >
                    ✓ Tandai Semua Dibaca
                  </Button>
                </div>
              </Show>
            </div>
            
            <div class="max-h-80 overflow-y-auto">
              <For each={notifications()}>
                {(notification, index) => (
                  <div 
                    class={`p-4 border-b border-white/10 cursor-pointer transition-all duration-200 hover:bg-white/10 ${
                      !notification.read ? 'bg-white/5' : ''
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div class="flex items-start space-x-3">
                      <div class={`w-10 h-10 rounded-xl flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                        {getNotificationIcon(notification.type)({ size: 16 })}
                      </div>
                      
                      <div class="flex-1">
                        <div class="flex items-start justify-between mb-1">
                          <h4 class="text-sm font-semibold text-white">{notification.title}</h4>
                          <Show when={!notification.read}>
                            <div class="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                          </Show>
                        </div>
                        <p class="text-xs text-white/70 mb-2">{notification.message}</p>
                        <p class="text-xs text-white/50">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </div>
        </div>
      </Show>

      {/* Main Content */}
      <div class="relative z-10 min-h-screen">
        {/* Header with Islamic Touch */}
        <div class="p-4 animate-slide-down">
          <div class="max-w-md mx-auto">
            <div class="flex items-start justify-between mb-6">
              <div class="flex-1">
                {/* <div class="flex items-center space-x-2 mb-2">
                  <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span class="text-xs text-emerald-300 font-medium font-display">مرحبا بك • Selamat Datang</span>
                </div> */}
                <h1 class="text-lg font-bold text-white mb-1 font-display">
                  Assalamu'alaikum, <span class="text-emerald-300">{appState.user?.name.split(' ')[0]}</span> 🌿
                </h1>
                <p class="text-white/80 text-sm">Mari berkendara dengan berkah dan ramah lingkungan</p>
                
                {/* Prayer Time Info */}
                <div class="flex items-center space-x-2 mt-2 text-xs">
                  <Compass size={12} class="text-amber-400" />
                  <span class="text-white/70">Dzuhur: 12:15 WIB</span>
                  <span class="text-white/30">•</span>
                  <span class="text-white/70">Ashar: 15:30 WIB</span>
                </div>
              </div>
              
              <div class="relative">
                <button 
                  class="p-3 bg-white/15 backdrop-blur-2xl rounded-xl border border-white/30 hover:bg-white/25 transition-all duration-300 shadow-lg"
                  onClick={() => setShowNotifications(!showNotifications())}
                >
                  <Bell size={20} class="text-white" />
                  <Show when={unreadCount() > 0}>
                    <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center animate-bounce shadow-lg">
                      <span class="text-xs font-bold text-white">{unreadCount()}</span>
                    </div>
                  </Show>
                </button>
              </div>
            </div>

            {/* Enhanced Profile Card with Glassmorphism */}
            <div class="relative mb-6 animate-slide-up">
              <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl">
                <div class="flex items-center space-x-4">
                  <div class="relative">
                    <div class="w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <User size={24} class="text-white" />
                    </div>
                    <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                      <CheckCircle size={12} class="text-white" />
                    </div>
                  </div>
                  
                  <div class="flex-1">
                    <h3 class="font-bold text-white text-lg font-display">{user().name}</h3>
                    <p class="text-white/80 text-sm mb-1">Mahasiswa {user().faculty}</p>
                    <p class="text-xs text-white/60">NIM: {user().nim} • Status: Verified</p>
                    
                    <div class="flex items-center mt-2 space-x-3">
                      <div class="flex items-center space-x-1">
                        <Leaf size={12} class="text-emerald-400" />
                        <span class="text-xs text-emerald-300 font-medium">Eco Level 5</span>
                      </div>
                      <div class="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div class="w-4/5 h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="text-right">
                    <div class="text-xs text-white/60 mb-1">Hari ini</div>
                    <div class="flex items-center space-x-1">
                      <Battery size={12} class="text-emerald-400" />
                      <span class="text-sm font-bold text-white">2.5kg</span>
                    </div>
                    <div class="text-xs text-white/60">CO₂ saved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="px-4">
          <div class="max-w-md mx-auto">
            {/* Quick Actions with Enhanced Glassmorphism */}
            <div class="mb-6 animate-slide-up" style="animation-delay: 0.1s">
              <h2 class="text-lg font-bold text-white mb-4 flex items-center font-display">
                <Zap size={18} class="text-emerald-400 mr-2" />
                Aksi Cepat
              </h2>
              <div class="grid grid-cols-2 gap-4">
                <For each={quickActions}>
                  {(action) => (
                    <A href={action.href} class="group">
                      <div class="bg-white/15 backdrop-blur-2xl rounded-xl p-5 border border-white/30 shadow-lg group-hover:bg-white/20 group-hover:scale-105 transition-all duration-300">
                        <div class="text-center">
                          <div class={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${action.bgGradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <action.icon size={20} class="text-white" />
                          </div>
                          <h3 class="font-bold text-white text-sm mb-1 font-display">{action.title}</h3>
                          <p class="text-xs text-white/70 leading-relaxed">{action.description}</p>
                        </div>
                      </div>
                    </A>
                  )}
                </For>
              </div>
            </div>

            {/* Eco Stats Card */}
            <div class="mb-6 animate-slide-up" style="animation-delay: 0.2s">
              <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl">
                <div class="text-center mb-4">
                  <div class="flex items-center justify-center space-x-2 mb-2">
                    <Leaf size={24} class="text-emerald-400 animate-pulse" />
                    <span class="text-lg font-bold text-white font-display">Dampak Lingkungan Hari Ini</span>
                  </div>
                  <p class="text-sm text-white/80">Kontribusi Anda untuk bumi yang lebih hijau</p>
                </div>
                
                <div class="grid grid-cols-3 gap-4">
                  <div class="text-center p-3 bg-white/10 rounded-xl border border-emerald-400/30">
                    <Leaf size={20} class="text-emerald-400 mx-auto mb-2" />
                    <div class="text-lg font-bold text-emerald-300">2.5kg</div>
                    <div class="text-xs text-white/70">CO₂ Saved</div>
                  </div>
                  <div class="text-center p-3 bg-white/10 rounded-xl border border-blue-400/30">
                    <Navigation size={20} class="text-blue-400 mx-auto mb-2" />
                    <div class="text-lg font-bold text-blue-300">8.2km</div>
                    <div class="text-xs text-white/70">Jarak</div>
                  </div>
                  <div class="text-center p-3 bg-white/10 rounded-xl border border-amber-400/30">
                    <Award size={20} class="text-amber-400 mx-auto mb-2" />
                    <div class="text-lg font-bold text-amber-300">250</div>
                    <div class="text-xs text-white/70">Eco Points</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Activities */}
            <div class="mb-6 animate-slide-up" style="animation-delay: 0.3s">
              <div class="flex items-center justify-between mb-4">
                <h2 class="text-lg font-bold text-white flex items-center font-display">
                  <Target size={18} class="text-blue-400 mr-2" />
                  Aktivitas Terkini
                </h2>
                <A href="/history" class="text-emerald-300 text-sm font-medium flex items-center hover:text-emerald-200 transition-colors">
                  Lihat Semua
                  <ArrowRight size={14} class="ml-1" />
                </A>
              </div>
              
              <div class="space-y-3">
                <For each={statusItems}>
                  {(item) => (
                    <div class="bg-white/15 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg">
                      <div class="flex items-start justify-between">
                        <div class="flex-1">
                          <div class="flex items-center space-x-2 mb-2">
                            <h3 class="font-bold text-white text-sm font-display">{item.title}</h3>
                            <span class={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                              {getStatusText(item.status)}
                            </span>
                          </div>
                          <p class="text-xs text-white/70 mb-2">{item.description}</p>
                          <div class="flex items-center text-xs text-white/60">
                            <Calendar size={12} class="mr-1" />
                            {item.date}
                          </div>
                        </div>
                        <Show when={item.status === 'in-progress'}>
                          <div class="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                        </Show>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* News & Updates */}
            <div class="mb-6 animate-slide-up" style="animation-delay: 0.4s">
              <div class="flex items-center justify-between mb-4">
                <h2 class="text-lg font-bold text-white flex items-center font-display">
                  <Info size={18} class="text-amber-400 mr-2" />
                  Berita & Update
                </h2>
                <A href="/help-center" class="text-emerald-300 text-sm font-medium flex items-center hover:text-emerald-200 transition-colors">
                  Lihat Semua
                  <ArrowRight size={14} class="ml-1" />
                </A>
              </div>
              
              <div class="space-y-3">
                <For each={newsItems}>
                  {(item) => (
                    <div class="bg-white/15 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg hover:bg-white/20 hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
                      <div class="flex items-start space-x-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                          <Info size={16} class="text-white" />
                        </div>
                        <div class="flex-1">
                          <div class="flex items-center space-x-2 mb-1">
                            <span class="px-2 py-0.5 bg-emerald-400/20 text-emerald-300 text-xs font-medium rounded-full border border-emerald-400/30">
                              {item.category}
                            </span>
                            <span class="text-xs text-white/60">{item.date}</span>
                          </div>
                          <h3 class="font-bold text-white text-sm mb-1 group-hover:text-emerald-300 transition-colors font-display">
                            {item.title}
                          </h3>
                          <p class="text-xs text-white/70 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* Contact Support */}
            <div class="mb-6 animate-slide-up" style="animation-delay: 0.5s">
              <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-2xl">
                <h3 class="font-bold text-white mb-3 flex items-center font-display">
                  <Shield size={16} class="text-emerald-400 mr-2" />
                  Bantuan & Dukungan 24/7
                </h3>
                <div class="space-y-3">
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-emerald-400/20 rounded-xl flex items-center justify-center border border-emerald-400/30">
                      <Phone size={14} class="text-emerald-300" />
                    </div>
                    <div class="flex-1">
                      <div class="text-sm font-bold text-white">Emergency Hotline</div>
                      <div class="text-xs text-white/70">0804-1-UNPAM-BIKE (Gratis 24/7)</div>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-blue-400/20 rounded-xl flex items-center justify-center border border-blue-400/30">
                      <Mail size={14} class="text-blue-300" />
                    </div>
                    <div class="flex-1">
                      <div class="text-sm font-bold text-white">Email Support</div>
                      <div class="text-xs text-white/70">support@uinbike.ac.id</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Campus Station Locator */}
            <div class="mb-20 animate-slide-up" style="animation-delay: 0.6s">
              <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-2xl">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <MapPin size={18} class="text-white" />
                  </div>
                  <div class="flex-1">
                    <h3 class="font-bold text-white text-sm font-display">Stasiun UNPAM Bike Terdekat</h3>
                    <p class="text-xs text-white/70 mb-1">Stasiun Rektorat • Gedung A</p>
                    <div class="flex items-center space-x-2">
                      <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span class="text-xs text-emerald-300 font-medium">8 sepeda tersedia</span>
                      </div>
                      <span class="text-xs text-white/60">• 50m dari lokasi Anda</span>
                    </div>
                  </div>
                  <A href="/bike-finder">
                    <Button variant="ghost" size="sm" class="bg-emerald-400/20 text-emerald-300 hover:bg-emerald-400/30 rounded-xl border border-emerald-400/30">
                      <Eye size={14} class="mr-1" />
                      Lihat
                    </Button>
                  </A>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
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
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: uin-slide-down 0.6s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: uin-fade-in 0.3s ease-out forwards;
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

export default Dashboard; 