import { createSignal, Show, For, createEffect } from 'solid-js';
import { useLocation, A, useNavigate } from '@solidjs/router';
import { appStore } from '../../stores/appStore';
import { authStore } from '../../stores/authStore';
import { 
  LayoutDashboard, 
  Activity, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  BarChart3, 
  MapPin,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bike
} from 'lucide-solid';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: any;
  description: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    description: 'Ringkasan sistem dan overview'
  },
  {
    id: 'monitoring',
    label: 'Real-time Monitoring',
    path: '/monitoring',
    icon: Activity,
    description: 'Pemantauan sepeda dan stasiun real-time'
  },
  {
    id: 'user-management',
    label: 'Manajemen Pengguna',
    path: '/user-management',
    icon: Users,
    description: 'Kelola civitas akademika dan pengguna'
  },
  {
    id: 'financial',
    label: 'Dashboard Keuangan',
    path: '/financial',
    icon: DollarSign,
    description: 'Analisis pendapatan dan biaya operasional'
  },
  {
    id: 'emergency',
    label: 'Pusat Darurat',
    path: '/emergency',
    icon: AlertTriangle,
    description: 'Manajemen insiden dan tanggap darurat'
  },
  {
    id: 'analytics',
    label: 'Dashboard Analitik',
    path: '/analytics',
    icon: BarChart3,
    description: 'Analisis penggunaan dan performa sistem'
  },
  {
    id: 'station-management',
    label: 'Manajemen Stasiun',
    path: '/station-management',
    icon: MapPin,
    description: 'Kelola stasiun dan distribusi sepeda'
  }
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = createSignal(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = createSignal(false);

  // Persist current company to localStorage
  createEffect(() => {
    if (appStore.currentCompany) {
      localStorage.setItem('uinbike-current-company', JSON.stringify(appStore.currentCompany));
    }
  });

  // Restore current company from localStorage on mount
  createEffect(() => {
    if (!appStore.currentCompany && authStore.user?.companyId) {
      const storedCompany = localStorage.getItem('uinbike-current-company');
      if (storedCompany) {
        try {
          const company = JSON.parse(storedCompany);
          appStore.setCurrentCompany(company);
        } catch (error) {
          console.error('Failed to restore company from localStorage:', error);
        }
      } else {
        // Fallback: get company by ID
        const company = appStore.getCompanyById(authStore.user.companyId);
        if (company) {
          appStore.setCurrentCompany(company);
        }
      }
    }
  });

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    authStore.logout();
    localStorage.removeItem('uinbike-current-company');
    setShowLogoutConfirm(false);
    navigate('/login');
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  // Get company info based on user
  const getCompanyInfo = () => {
    if (authStore.user?.role === 'admin') {
      return {
        name: 'Unpam BIKE',
        subtitle: 'Administrator Portal'
      };
    } else if (authStore.user?.companyId && appStore.currentCompany) {
      return {
        name: 'Unpam BIKE',
        subtitle: appStore.currentCompany.name
      };
    } else {
      return {
        name: 'Unpam BIKE',
        subtitle: 'Sistem Bike Sharing'
      };
    }
  };

  return (
    <>
      <div class={`bg-gradient-to-b from-[#1E3A8A] via-[#191970] to-[#1E3A8A] border-r border-[#00A86B]/30 transition-all duration-500 ease-in-out ${
        collapsed() ? 'w-16' : 'w-72'
      } flex flex-col h-full shadow-2xl backdrop-blur-sm relative`}>
        {/* Header */}
        <div class="p-4 border-b border-[#00A86B]/30 backdrop-blur-sm">
          <div class="flex items-center justify-between">
            <Show when={!collapsed()}>
              <div class="flex items-center space-x-3 animate-fade-in">
                <div class="relative">
                  <div class="w-10 h-10 bg-gradient-to-br from-[#00A86B] via-[#FFD700] to-[#00A86B] rounded-xl flex items-center justify-center shadow-lg">
                    <Bike class="w-6 h-6 text-white" />
                  </div>
                  <div class="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full animate-pulse"></div>
                </div>
                <div class="text-white">
                  <h2 class="text-xl font-bold bg-gradient-to-r from-[#00A86B] to-[#FFD700] bg-clip-text text-transparent">
                    {getCompanyInfo().name}
                  </h2>
                  <p class="text-xs text-blue-200 font-medium">{getCompanyInfo().subtitle}</p>
                  <Show when={authStore.user?.role === 'company_user' && appStore.currentCompany}>
                    <p class="text-xs text-blue-300 truncate mt-0.5">
                      {appStore.currentCompany?.code} - {appStore.currentCompany?.industry === 'education' ? 'Fakultas' : 'Unit Kerja'}
                    </p>
                  </Show>
                </div>
              </div>
            </Show>
            <button
              onClick={() => setCollapsed(!collapsed())}
              class="p-2 rounded-lg hover:bg-[#00A86B]/20 transition-all duration-300 text-blue-200 hover:text-white transform hover:scale-110"
            >
              <Show when={collapsed()} fallback={<ChevronLeft class="w-5 h-5" />}>
                <ChevronRight class="w-5 h-5" />
              </Show>
            </button>
          </div>
        </div>

        {/* Company Icon (when collapsed) */}
        <Show when={collapsed()}>
          <div class="p-3 border-b border-[#00A86B]/30">
            <div class="flex justify-center">
              <div class="relative">
                <div class="w-10 h-10 bg-gradient-to-br from-[#00A86B] via-[#FFD700] to-[#00A86B] rounded-xl flex items-center justify-center shadow-lg">
                  <Bike class="w-6 h-6 text-white" />
                </div>
                <div class="absolute -top-1 -right-1 w-3 h-3 bg-[#10B981] rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </Show>

        {/* Navigation Menu */}
        <nav class="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#00A86B] scrollbar-track-transparent">
          <For each={menuItems}>
            {(item) => (
              <A
                href={item.path}
                class={`group relative flex items-center px-3 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isActive(item.path) 
                    ? 'bg-gradient-to-r from-[#00A86B]/20 to-[#FFD700]/20 text-white shadow-lg border border-[#00A86B]/30' 
                    : 'text-blue-200 hover:bg-[#00A86B]/10 hover:text-white'
                } ${collapsed() ? 'justify-center' : 'space-x-3'}`}
                title={collapsed() ? item.label : ''}
              >
                {/* Active indicator */}
                <Show when={isActive(item.path)}>
                  <div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[#00A86B] to-[#FFD700] rounded-r-full"></div>
                </Show>
                
                <div class={`relative ${isActive(item.path) ? 'text-[#00A86B]' : 'text-blue-300 group-hover:text-white'}`}>
                  <item.icon class="w-5 h-5 transition-all duration-300" />
                </div>
                
                <Show when={!collapsed()}>
                  <div class="flex-1 min-w-0">
                    <div class={`font-medium text-sm transition-colors duration-300 ${
                      isActive(item.path) ? 'text-white' : 'text-blue-200 group-hover:text-white'
                    }`}>
                      {item.label}
                    </div>
                    <div class={`text-xs truncate transition-colors duration-300 ${
                      isActive(item.path) ? 'text-[#FFD700]' : 'text-blue-300 group-hover:text-blue-200'
                    }`}>
                      {item.description}
                    </div>
                  </div>
                </Show>

                {/* Hover effect */}
                <div class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00A86B]/5 to-[#FFD700]/5 transition-opacity duration-300"></div>
              </A>
            )}
          </For>
        </nav>

        {/* User Info & Logout */}
        <div class="p-4 border-t border-[#00A86B]/30 backdrop-blur-sm">
          <Show when={!collapsed()}>
            <div class="mb-4 p-3 rounded-xl bg-[#191970]/50 border border-[#00A86B]/30">
              <div class="flex items-center space-x-3">
                <div class="relative">
                  <div class="w-10 h-10 bg-gradient-to-br from-[#00A86B] to-[#FFD700] rounded-full flex items-center justify-center shadow-lg">
                    <span class="text-white text-sm font-bold">
                      {authStore.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-[#10B981] rounded-full border-2 border-[#1E3A8A]"></div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-white truncate">
                    {authStore.user?.name}
                  </p>
                  <p class="text-xs text-blue-200 truncate">
                    {authStore.user?.email}
                  </p>
                  <p class="text-xs text-[#FFD700] font-medium">
                    {authStore.user?.role === 'admin' ? 'Administrator' : 'Civitas Akademika'}
                  </p>
                </div>
              </div>
            </div>
          </Show>
          
          <button
            onClick={handleLogout}
            class={`w-full flex items-center ${
              collapsed() ? 'justify-center p-3' : 'justify-start space-x-3 px-3 py-3'
            } text-red-400 hover:text-white hover:bg-[#EF4444]/20 rounded-xl transition-all duration-300 transform hover:scale-105 border border-transparent hover:border-[#EF4444]/30`}
            title={collapsed() ? 'Keluar' : ''}
          >
            <LogOut class={`${collapsed() ? 'w-6 h-6' : 'w-5 h-5'} transition-all duration-300`} />
            <Show when={!collapsed()}>
              <span class="font-medium text-sm">Keluar</span>
            </Show>
          </button>
        </div>
      </div>

      {/* Logout Confirmation Modal - Outside sidebar, centered on screen */}
      <Show when={showLogoutConfirm()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[90] animate-fade-in">
          <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl animate-slide-up">
            <div class="text-center">
              <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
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
    </>
  );
} 