import { Component, createSignal, For, Show } from 'solid-js';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LogoutModal from '../components/ui/LogoutModal';
import { appState } from '../stores/appStore';
import { 
  ArrowLeft, 
  User, 
  Settings, 
  Bell, 
  Shield, 
  HelpCircle,
  LogOut,
  Edit,
  Camera,
  MapPin,
  Phone,
  Mail,
  Calendar,
  ChevronRight,
  Award,
  Target,
  Clock,
  Star,
  TrendingUp,
  Activity,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  Leaf,
  Zap,
  Battery,
  Bike,
  Heart,
  Navigation,
  Gift,
  Users,
  Book,
  MoreHorizontal
} from 'lucide-solid';
import { A } from '@solidjs/router';

interface ApplicationStats {
  totalRides: number;
  completedRides: number;
  ecoPoints: number;
  co2Saved: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: Component<{ size?: number; class?: string }>;
  completed: boolean;
  progress: number;
}

interface MenuItem {
  icon: Component<{ size?: number; class?: string }>;
  title: string;
  description: string;
  action: () => void;
  color: string;
  bgColor: string;
}

const Profile: Component = () => {
  const user = () => ({
    ...appState.user,
    nim: '221011750xxx',
    faculty: 'Fakultas Ilmu Komputer',
    status: 'Mahasiswa Aktif',
    ecoLevel: 5
  });

  const [rideStats] = createSignal<ApplicationStats>({
    totalRides: 28,
    completedRides: 28,
    ecoPoints: 1450,
    co2Saved: '45.2kg'
  });

  const [achievements] = createSignal<Achievement[]>([
    {
      id: '1',
      title: 'First Ride',
      description: 'Menyelesaikan perjalanan pertama',
      icon: Bike,
      completed: true,
      progress: 100
    },
    {
      id: '2', 
      title: 'Eco Warrior',
      description: 'Menghemat 50kg CO₂',
      icon: Leaf,
      completed: false,
      progress: 90
    },
    {
      id: '3',
      title: 'Prayer Respecter',
      description: 'Selalu berhenti saat waktu sholat',
      icon: Clock,
      completed: true,
      progress: 100
    },
    {
      id: '4',
      title: 'Campus Explorer',
      description: 'Mengunjungi semua fakultas',
      icon: Navigation,
      completed: false,
      progress: 75
    }
  ]);

  const [showLogoutModal, setShowLogoutModal] = createSignal(false);

  const menuItems: MenuItem[] = [
    {
      icon: Edit,
      title: 'Edit Profile',
      description: 'Update informasi pribadi Anda',
      action: () => alert('Edit Profile'),
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      icon: Activity,
      title: 'Riwayat Perjalanan',
      description: 'Lihat semua perjalanan UNPAM Bike',
      action: () => alert('Ride History'),
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Gift,
      title: 'Eco Rewards',
      description: 'Kelola poin dan hadiah eco',
      action: () => alert('Eco Rewards'),
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      icon: CreditCard,
      title: 'Wallet & Pembayaran',
      description: 'Kelola saldo dan metode pembayaran',
      action: () => alert('Wallet'),
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Users,
      title: 'Komunitas',
      description: 'Bergabung dengan komunitas eco-friendly',
      action: () => alert('Community'),
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Bell,
      title: 'Notifikasi',
      description: 'Atur preferensi notifikasi',
      action: () => alert('Notifications'),
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      icon: Shield,
      title: 'Keamanan',
      description: 'Password dan keamanan akun',
      action: () => alert('Security'),
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: HelpCircle,
      title: 'Bantuan',
      description: 'FAQ dan customer support',
      action: () => alert('Help'),
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ];

  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700 relative">
      {/* Islamic Geometric Background Pattern */}
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0" style={{
          "background-image": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15 15h30l-15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          "animation": "float 20s ease-in-out infinite"
        }}></div>
      </div>

      {/* Floating Elements */}
      <div class="absolute top-20 left-10 w-20 h-20 bg-emerald-400/10 rounded-full blur-xl animate-float"></div>
      <div class="absolute top-40 right-8 w-16 h-16 bg-blue-400/10 rounded-full blur-xl animate-float" style="animation-delay: 2s;"></div>
      <div class="absolute bottom-40 left-6 w-24 h-24 bg-amber-400/10 rounded-full blur-xl animate-float" style="animation-delay: 4s;"></div>

      {/* Header */}
      <div class="flex items-center justify-between p-4 animate-slide-down">
          <div class="flex items-center space-x-3">
            <A href="/dashboard">
              <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
                <ArrowLeft size={18} class="text-white" />
              </button>
            </A>
            <div>
              <h1 class="font-bold text-white text-lg font-display">Profile</h1>
              <p class="text-white/80 text-xs">Kelola profil anda</p>
            </div>
          </div>
          
          <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
            <MoreHorizontal size={16} class="text-white" />
          </button>
        </div>

      <div class="px-4 py-6">
        <div class="max-w-md mx-auto space-y-6">
          {/* Enhanced Profile Card with Islamic Touch */}
          <div class="relative animate-slide-up">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl">
              <div class="text-center mb-4">
                {/* Avatar Section with Islamic Touch */}
                <div class="relative inline-block mb-4">
                  <div class="w-24 h-24 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto relative overflow-hidden shadow-lg">
                    <Show when={user().avatar} fallback={
                      <User size={40} class="text-white" />
                    }>
                      <img src={user().avatar!} alt="Profile" class="w-full h-full object-cover rounded-2xl" />
                    </Show>
                  </div>
                  <button class="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform border border-white/30">
                    <Camera size={16} class="text-emerald-600" />
                  </button>
                  
                  {/* Islamic Pattern Decoration */}
                  <div class="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Star size={12} class="text-white" />
                  </div>
                </div>
                
                {/* User Info */}
                <h2 class="text-xl font-bold text-white mb-1 font-display">{user().name}</h2>
                <p class="text-sm text-white/80 mb-1">{user().faculty}</p>
                <p class="text-xs text-white/60 mb-3">NIM: {user().nim}</p>
                
                <div class="flex items-center justify-center space-x-2 mb-4">
                  <div class="flex items-center px-3 py-1 bg-emerald-100 rounded-full border border-emerald-200">
                    <CheckCircle size={12} class="mr-1 text-emerald-600" />
                    <span class="text-xs font-medium text-emerald-700">{user().status}</span>
                  </div>
                  <div class="flex items-center px-3 py-1 bg-amber-100 rounded-full border border-amber-200">
                    <Leaf size={12} class="mr-1 text-amber-600" />
                    <span class="text-xs font-medium text-amber-700">Eco Level {user().ecoLevel}</span>
                  </div>
                </div>

                {/* Stats Grid with Islamic Colors */}
                <div class="grid grid-cols-4 gap-3 pt-4 border-t border-white/20">
                  <div class="text-center">
                    <div class="w-10 h-10 mx-auto mb-1 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Bike size={16} class="text-white" />
                    </div>
                    <p class="text-sm font-bold text-white">{rideStats().totalRides}</p>
                    <p class="text-xs text-white/70">Rides</p>
                  </div>
                  <div class="text-center">
                    <div class="w-10 h-10 mx-auto mb-1 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Leaf size={16} class="text-white" />
                    </div>
                    <p class="text-sm font-bold text-white">{rideStats().co2Saved}</p>
                    <p class="text-xs text-white/70">CO₂ Saved</p>
                  </div>
                  <div class="text-center">
                    <div class="w-10 h-10 mx-auto mb-1 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Gift size={16} class="text-white" />
                    </div>
                    <p class="text-sm font-bold text-white">{rideStats().ecoPoints}</p>
                    <p class="text-xs text-white/70">Points</p>
                  </div>
                  <div class="text-center">
                    <div class="w-10 h-10 mx-auto mb-1 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Target size={16} class="text-white" />
                    </div>
                    <p class="text-sm font-bold text-white">95%</p>
                    <p class="text-xs text-white/70">Goal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information with Glassmorphism */}
          <div class="relative animate-slide-up" style="animation-delay: 0.1s">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-xl">
              <h3 class="font-bold text-white mb-4 flex items-center font-display">
                <User size={16} class="mr-2 text-emerald-400" />
                Informasi Kontak
              </h3>
              <div class="space-y-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-emerald-400/20 rounded-xl flex items-center justify-center border border-emerald-400/30">
                    <Mail size={14} class="text-emerald-300" />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm font-bold text-white">{user().email}</p>
                    <p class="text-xs text-white/70">Email Akademik UNPAM</p>
                  </div>
                </div>
                
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-400/20 rounded-xl flex items-center justify-center border border-blue-400/30">
                    <Phone size={14} class="text-blue-300" />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm font-bold text-white">{user().phone}</p>
                    <p class="text-xs text-white/70">Nomor Telepon</p>
                  </div>
                </div>
                
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-purple-400/20 rounded-xl flex items-center justify-center border border-purple-400/30">
                    <MapPin size={14} class="text-purple-300" />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm font-bold text-white">{user().address}</p>
                    <p class="text-xs text-white/70">Alamat Domisili</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Eco Statistics */}
          <div class="relative animate-slide-up" style="animation-delay: 0.2s">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-xl">
              <h3 class="font-bold text-white mb-4 flex items-center font-display">
                <TrendingUp size={16} class="mr-2 text-emerald-400" />
                Statistik Eco-Friendly
              </h3>
              <div class="grid grid-cols-2 gap-4">
                <div class="bg-white/10 rounded-xl p-4 text-center border border-emerald-400/30">
                  <Leaf size={20} class="text-emerald-400 mx-auto mb-2" />
                  <p class="text-lg font-bold text-emerald-300">{rideStats().co2Saved}</p>
                  <p class="text-xs text-white/70">CO₂ Dihemat</p>
                </div>
                <div class="bg-white/10 rounded-xl p-4 text-center border border-amber-400/30">
                  <Calendar size={20} class="text-amber-400 mx-auto mb-2" />
                  <p class="text-lg font-bold text-amber-300">{user().joinDate}</p>
                  <p class="text-xs text-white/70">Bergabung</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements with Islamic Theme */}
          <div class="relative animate-slide-up" style="animation-delay: 0.3s">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-xl">
              <h3 class="font-bold text-white mb-4 flex items-center font-display">
                <Award size={16} class="mr-2 text-amber-400" />
                Pencapaian & Badges
              </h3>
              <div class="grid grid-cols-2 gap-3">
                <For each={achievements()}>
                  {(achievement) => (
                    <div class={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      achievement.completed 
                        ? 'bg-white/10 border-emerald-400/30 shadow-lg' 
                        : 'bg-white/5 border-white/20'
                    }`}>
                      <div class="flex items-center space-x-2 mb-2">
                        <div class={`w-8 h-8 rounded-xl flex items-center justify-center shadow-lg ${
                          achievement.completed 
                            ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white' 
                            : 'bg-white/20 text-white/60'
                        }`}>
                          <achievement.icon size={14} />
                        </div>
                        <div class="flex-1 min-w-0">
                          <h4 class="text-xs font-bold text-white truncate">{achievement.title}</h4>
                        </div>
                        <Show when={achievement.completed}>
                          <CheckCircle size={12} class="text-emerald-400" />
                        </Show>
                      </div>
                      <p class="text-xs text-white/70 mb-3 leading-relaxed">{achievement.description}</p>
                      <div class="w-full bg-white/20 rounded-full h-2">
                        <div 
                          class={`h-2 rounded-full transition-all duration-500 ${
                            achievement.completed 
                              ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' 
                              : 'bg-gradient-to-r from-blue-400 to-blue-500'
                          }`} 
                          style={`width: ${achievement.progress}%`}
                        ></div>
                      </div>
                      <p class="text-xs text-white/60 mt-2 text-right font-medium">{achievement.progress}%</p>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>

          {/* Menu Items with Enhanced Glassmorphism */}
          <div class="relative animate-slide-up" style="animation-delay: 0.4s">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-xl">
              <h3 class="font-bold text-white mb-4 flex items-center font-display">
                <Settings size={16} class="mr-2 text-blue-400" />
                Menu Pengaturan
              </h3>
              <div class="space-y-2">
                <For each={menuItems}>
                  {(item) => (
                    <button
                      onClick={item.action}
                      class="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300 group border border-transparent hover:border-white/30 hover:shadow-lg"
                    >
                      <div class="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg border border-white/30">
                        <item.icon size={18} class={item.color} />
                      </div>
                      <div class="flex-1 text-left">
                        <h4 class="text-sm font-bold text-white">{item.title}</h4>
                        <p class="text-xs text-white/70 leading-relaxed">{item.description}</p>
                      </div>
                      <ChevronRight size={16} class="text-white/60 group-hover:text-white transition-colors" />
                    </button>
                  )}
                </For>
              </div>
            </div>
          </div>

          {/* Enhanced Logout Button */}
          <div class="relative mb-20 animate-slide-up" style="animation-delay: 0.5s">
            <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-5 border border-white/30 shadow-xl">
              <Button
                onClick={() => setShowLogoutModal(true)}
                variant="outline"
                class="w-full border-red-400/50 text-red-300 hover:bg-red-500/20 hover:border-red-400 transition-all duration-300 rounded-xl py-3 font-bold"
              >
                <LogOut size={18} class="mr-2" />
                Keluar dari Akun
              </Button>
              <p class="text-xs text-white/60 text-center mt-2"> Terima kasih telah menggunakan UNPAM Bike</p>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <LogoutModal 
        isOpen={showLogoutModal()} 
        onClose={() => setShowLogoutModal(false)} 
      />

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
        
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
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

export default Profile;