import { JSX, Show, createSignal, onMount, onCleanup } from 'solid-js';
import { useNavigate, useLocation } from '@solidjs/router';
import { authStore } from '../stores/authStore';
import { appStore } from '../stores/appStore';
import Sidebar from '../components/layout/Sidebar';
import { 
  Menu, 
  Bell, 
  Search, 
  User, 
  Settings, 
  LogOut, 
  Clock, 
  Home, 
  Calendar,
  LayoutDashboard, 
  Activity, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  BarChart3, 
  MapPin
} from 'lucide-solid';

interface MainLayoutProps {
  children: JSX.Element;
}

export default function MainLayout(props: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = createSignal(false);
  const [showNotifications, setShowNotifications] = createSignal(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = createSignal(false);
  const [currentTime, setCurrentTime] = createSignal(new Date());

  // Real-time clock
  let timeInterval: number;
  onMount(() => {
    timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
  });

  onCleanup(() => {
    if (timeInterval) clearInterval(timeInterval);
  });

  // Redirect to login if not authenticated
  if (!authStore.isAuthenticated) {
    navigate('/login');
    return null;
  }

  const getPageTitle = (pathname: string) => {
    const routes: Record<string, string> = {
      '/dashboard': 'Dashboard',
      '/monitoring': 'Real-time Monitoring',
      '/user-management': 'Manajemen Pengguna',
      '/financial': 'Dashboard Keuangan',
      '/emergency': 'Pusat Darurat',
      '/analytics': 'Dashboard Analitik',
      '/station-management': 'Manajemen Stasiun'
    };
    return routes[pathname] || 'Dashboard';
  };

  const getPageIcon = (pathname: string) => {
    const routes: Record<string, any> = {
      '/dashboard': LayoutDashboard,
      '/monitoring': Activity,
      '/user-management': Users,
      '/financial': DollarSign,
      '/emergency': AlertTriangle,
      '/analytics': BarChart3,
      '/station-management': MapPin
    };
    return routes[pathname] || LayoutDashboard;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(/\./g, ':');
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
    setShowProfileMenu(false);
  };

  const confirmLogout = () => {
    authStore.logout();
    setShowLogoutConfirm(false);
    navigate('/login');
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <div class="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Show when={appStore.sidebarOpen}>
        <Sidebar />
      </Show>

      {/* Main Content */}
      <div class="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header class="relative bg-white/90 backdrop-blur-lg border-b border-[#00A86B]/20 px-6 py-4 shadow-sm z-20 overflow-visible">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-6">
              {/* Mobile menu button */}
              <button
                onClick={() => appStore.toggleSidebar()}
                class="p-2 rounded-xl hover:bg-[#00A86B]/10 transition-all duration-300 lg:hidden transform hover:scale-110"
              >
                <Menu class="w-5 h-5 text-[#1E3A8A]" />
              </button>

              {/* Location Path */}
              <div class="flex items-center space-x-2 text-sm text-[#64748B]">
                <Home class="w-4 h-4" />
                <span>/</span>
                {(() => {
                  const IconComponent = getPageIcon(location.pathname);
                  return <IconComponent class="w-4 h-4 text-[#00A86B]" />;
                })()}
                <span class="text-[#1E3A8A] font-medium">{getPageTitle(location.pathname)}</span>
              </div>

              {/* Search */}
              <div class="relative hidden md:block">
                <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4 z-10" />
                <input
                  type="text"
                  placeholder="Cari sepeda, stasiun, pengguna..."
                  class="pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#00A86B] focus:border-transparent w-64 bg-[#F8FAFC]/50 backdrop-blur-sm transition-all duration-300 hover:bg-white focus:bg-white text-sm"
                />
              </div>
            </div>

            <div class="flex items-center space-x-4 relative">
              {/* Real-time Clock */}
              <div class="hidden sm:flex items-center space-x-4">
                <div class="flex items-center space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-[#00A86B]/20 shadow-sm">
                  <Calendar class="w-4 h-4 text-[#00A86B]" />
                  <span class="text-sm font-medium text-[#1E3A8A]">
                    {new Date().toLocaleDateString('id-ID', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div class="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-[#00A86B]/10 to-[#FFD700]/10 rounded-xl border border-[#00A86B]/20">
                  <Clock class="w-4 h-4 text-[#00A86B]" />
                  <span class="text-sm font-mono font-medium text-[#1E3A8A]">
                    {formatTime(currentTime())}
                  </span>
                </div>
              </div>

              {/* Notifications */}
              <div class="relative">
                <button 
                  onClick={() => {
                    setShowNotifications(!showNotifications());
                    setShowProfileMenu(false);
                  }}
                  class="relative p-2.5 rounded-xl hover:bg-[#00A86B]/10 transition-all duration-300 transform hover:scale-110"
                >
                  <Bell class="w-5 h-5 text-[#1E3A8A]" />
                  <span class="absolute top-1 right-1 w-2.5 h-2.5 bg-[#EF4444] rounded-full animate-pulse"></span>
                </button>

                {/* Notifications Dropdown */}
                <Show when={showNotifications()}>
                  <div class="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-[#00A86B]/20 overflow-hidden z-50 animate-slide-down max-h-96">
                    <div class="p-4 border-b border-[#00A86B]/20 bg-gradient-to-r from-[#00A86B]/10 to-[#FFD700]/10">
                      <h3 class="text-lg font-bold text-[#1E3A8A]">Notifikasi</h3>
                      <p class="text-sm text-[#64748B]">3 notifikasi baru</p>
                    </div>
                    <div class="max-h-80 overflow-y-auto">
                      <div class="p-4 hover:bg-[#F8FAFC] transition-colors border-b border-[#E2E8F0]">
                        <div class="flex items-start space-x-3">
                          <div class="w-2 h-2 bg-[#EF4444] rounded-full mt-2 animate-pulse"></div>
                          <div>
                            <p class="text-sm font-medium text-[#1E3A8A]">Sepeda Butuh Perhatian</p>
                            <p class="text-sm text-[#64748B]">Sepeda UB-005 baterai hampir habis</p>
                            <p class="text-xs text-[#94A3B8] mt-1">2 menit yang lalu</p>
                          </div>
                        </div>
                      </div>
                      <div class="p-4 hover:bg-[#F8FAFC] transition-colors border-b border-[#E2E8F0]">
                        <div class="flex items-start space-x-3">
                          <div class="w-2 h-2 bg-[#F59E0B] rounded-full mt-2"></div>
                          <div>
                            <p class="text-sm font-medium text-[#1E3A8A]">Maintenance Terjadwal</p>
                            <p class="text-sm text-[#64748B]">Stasiun Perpustakaan dalam 30 menit</p>
                            <p class="text-xs text-[#94A3B8] mt-1">15 menit yang lalu</p>
                          </div>
                        </div>
                      </div>
                      <div class="p-4 hover:bg-[#F8FAFC] transition-colors">
                        <div class="flex items-start space-x-3">
                          <div class="w-2 h-2 bg-[#10B981] rounded-full mt-2"></div>
                          <div>
                            <p class="text-sm font-medium text-[#1E3A8A]">Maintenance Selesai</p>
                            <p class="text-sm text-[#64748B]">Sepeda UB-012 sudah siap digunakan</p>
                            <p class="text-xs text-[#94A3B8] mt-1">1 jam yang lalu</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Show>
              </div>

              {/* User Profile */}
              <div class="relative">
                <button
                  onClick={() => {
                    setShowProfileMenu(!showProfileMenu());
                    setShowNotifications(false);
                  }}
                  class="flex items-center space-x-3 p-2 rounded-xl hover:bg-[#00A86B]/10 transition-all duration-300 transform hover:scale-105"
                >
                  <div class="relative">
                    <div class="w-10 h-10 bg-gradient-to-br from-[#00A86B] to-[#FFD700] rounded-full flex items-center justify-center shadow-lg">
                      <span class="text-white text-sm font-bold">
                        {authStore.user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full border-2 border-white"></div>
                  </div>
                </button>

                {/* Profile Dropdown */}
                <Show when={showProfileMenu()}>
                  <div class="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-[#00A86B]/20 overflow-hidden z-50 animate-slide-down">
                    <div class="p-4 border-b border-[#00A86B]/20 bg-gradient-to-r from-[#00A86B]/10 to-[#FFD700]/10">
                      <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-[#00A86B] to-[#FFD700] rounded-full flex items-center justify-center shadow-lg">
                          <span class="text-white font-bold">
                            {authStore.user?.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p class="font-medium text-[#1E3A8A]">{authStore.user?.name}</p>
                          <p class="text-sm text-[#64748B]">{authStore.user?.email}</p>
                          <span class="inline-block px-2 py-1 bg-[#00A86B]/10 text-[#00A86B] text-xs rounded-full mt-1">
                            {authStore.user?.role === 'admin' ? 'Administrator' : 'Civitas Akademika'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="p-2">
                      <button 
                        onClick={() => {
                          setShowProfileMenu(false);
                          navigate('/profile');
                        }}
                        class="w-full flex items-center space-x-3 px-3 py-2 text-[#1E3A8A] hover:bg-[#00A86B]/10 rounded-lg transition-colors"
                      >
                        <User class="w-4 h-4" />
                        <span class="text-sm">Profil</span>
                      </button>
                      <button 
                        onClick={() => {
                          setShowProfileMenu(false);
                          navigate('/settings');
                        }}
                        class="w-full flex items-center space-x-3 px-3 py-2 text-[#1E3A8A] hover:bg-[#00A86B]/10 rounded-lg transition-colors"
                      >
                        <Settings class="w-4 h-4" />
                        <span class="text-sm">Pengaturan</span>
                      </button>
                      <div class="border-t border-[#E2E8F0] my-2"></div>
                      <button 
                        onClick={handleLogout}
                        class="w-full flex items-center space-x-3 px-3 py-2 text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors"
                      >
                        <LogOut class="w-4 h-4" />
                        <span class="text-sm">Keluar</span>
                      </button>
                    </div>
                  </div>
                </Show>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main class="flex-1 overflow-auto p-6 bg-gradient-to-br from-[#F8FAFC] via-[#00A86B]/5 to-[#FFD700]/5 relative">
          {props.children}
        </main>
      </div>

      {/* Click outside to close dropdowns */}
      <Show when={showProfileMenu() || showNotifications()}>
        <div 
          class="fixed inset-0" 
          onClick={() => {
            setShowProfileMenu(false);
            setShowNotifications(false);
          }}
        ></div>
      </Show>

      {/* Logout Confirmation Modal */}
      <Show when={showLogoutConfirm()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl animate-slide-up">
            <div class="text-center">
              <div class="w-16 h-16 bg-[#EF4444]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut class="w-8 h-8 text-[#EF4444]" />
              </div>
              <h3 class="text-xl font-bold text-[#1E293B] mb-2">Konfirmasi Keluar</h3>
              <p class="text-[#64748B] mb-6">Apakah Anda yakin ingin keluar dari Unpam Bike?</p>
              <div class="flex space-x-3">
                <button
                  onClick={cancelLogout}
                  class="flex-1 px-4 py-2.5 border border-[#E2E8F0] text-[#64748B] rounded-xl hover:bg-[#F8FAFC] transition-colors font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={confirmLogout}
                  class="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-xl hover:bg-[#DC2626] transition-colors font-medium"
                >
                  Ya, Keluar
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </div>
  );
} 