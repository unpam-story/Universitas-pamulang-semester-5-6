import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  PieChart,
  BarChart3,
  Calculator,
  Wallet,
  Receipt,
  Users,
  Building,
  Calendar,
  Download,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  Percent,
  Eye,
  Filter,
  Search,
  ArrowUp,
  ArrowDown,
  Target,
  Zap,
  Heart,
  Globe,
  Bike,
  Star,
  School
} from 'lucide-solid';
import FinancialTable from '../components/table/FinancialTable';

interface FinancialMetrics {
  totalRevenue: number;
  monthlyGrowth: number;
  activeUsers: number;
  averageRevenue: number;
  totalCosts: number;
  netProfit: number;
  profitMargin: number;
}

interface RevenueData {
  date: string;
  revenue: number;
  users: number;
  transactions: number;
}

interface PaymentMethod {
  name: string;
  percentage: number;
  amount: number;
  color: string;
}

interface SubsidyProgram {
  id: string;
  name: string;
  type: 'student' | 'faculty' | 'staff';
  beneficiaries: number;
  budget: number;
  used: number;
  status: 'active' | 'pending' | 'completed';
}

export default function Financial() {
  const [selectedPeriod, setSelectedPeriod] = createSignal('monthly');
  const [selectedTab, setSelectedTab] = createSignal('revenue');
  const [loading, setLoading] = createSignal(false);
  const [lastUpdated, setLastUpdated] = createSignal(new Date());
  const [currentTime, setCurrentTime] = createSignal(new Date());
  const [prayerTime, setPrayerTime] = createSignal('Ashar - 15:30');
  const [autoRefresh, setAutoRefresh] = createSignal(true);
  const [searchText, setSearchText] = createSignal('');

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
  const [metrics, setMetrics] = createSignal<FinancialMetrics>({
    totalRevenue: 125750000,
    monthlyGrowth: 12.5,
    activeUsers: 2847,
    averageRevenue: 44200,
    totalCosts: 87500000,
    netProfit: 38250000,
    profitMargin: 30.4
  });

  const [revenueData] = createSignal<RevenueData[]>([
    { date: '2024-01', revenue: 95000000, users: 2456, transactions: 15840 },
    { date: '2024-02', revenue: 108000000, users: 2632, transactions: 17250 },
    { date: '2024-03', revenue: 125750000, users: 2847, transactions: 19680 }
  ]);

  const [paymentMethods] = createSignal<PaymentMethod[]>([
    { name: 'E-Wallet QRIS', percentage: 45, amount: 56587500, color: '#10B981' },
    { name: 'Transfer Bank', percentage: 30, amount: 37725000, color: '#3B82F6' },
    { name: 'Kartu Kredit/Debit', percentage: 15, amount: 18862500, color: '#8B5CF6' },
    { name: 'Cash', percentage: 10, amount: 12575000, color: '#F59E0B' }
  ]);

  const [subsidyPrograms] = createSignal<SubsidyProgram[]>([
    {
      id: '1',
      name: 'Program Bantuan Mahasiswa Kurang Mampu',
      type: 'student',
      beneficiaries: 450,
      budget: 25000000,
      used: 18750000,
      status: 'active'
    },
    {
      id: '2',
      name: 'Subsidi Dosen & Staff',
      type: 'faculty',
      beneficiaries: 180,
      budget: 15000000,
      used: 12500000,
      status: 'active'
    },
    {
      id: '3',
      name: 'Program Ramadhan',
      type: 'student',
      beneficiaries: 1200,
      budget: 35000000,
      used: 35000000,
      status: 'completed'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const refreshData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLastUpdated(new Date());
      setLoading(false);
    }, 1000);
  };

  const tabs = [
    { id: 'revenue', label: 'Analisis Pendapatan', icon: TrendingUp },
    { id: 'costs', label: 'Manajemen Biaya', icon: Calculator },
    { id: 'payments', label: 'Sistem Pembayaran', icon: CreditCard },
    { id: 'subsidies', label: 'Subsidi & Bantuan', icon: Heart }
  ];

  return (
    <div class="space-y-6 max-w-7xl mx-auto p-4">
      {/* Islamic Header with Financial Theme */}
      <div class="relative bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-900 rounded-2xl p-6 text-white overflow-hidden">
        {/* Islamic Pattern Background */}
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 400 400" fill="none">
            <pattern id="islamicPatternFinancial" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L40 20L20 40L0 20Z" fill="currentColor" />
            </pattern>
            <rect width="400" height="400" fill="url(#islamicPatternFinancial)" />
          </svg>
        </div>
        
        <div class="relative z-10 flex items-center justify-between">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <DollarSign class="w-8 h-8 text-emerald-400" />
              <h1 class="text-3xl font-bold">Dashboard Keuangan & Analisis Unpam Bike</h1>
            </div>
            <p class="text-emerald-200 text-lg">
              Sistem manajemen keuangan komprehensif dengan prinsip Islamic Finance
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
                <span class="text-white font-medium">Halal Compliant System</span>
              </div>
            </div>
          </div>
          
          {/* Financial Controls */}
          <div class="flex items-center space-x-3">
            <select
              value={selectedPeriod()}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              class="px-4 py-2 border border-white/20 rounded-xl bg-white/10 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent backdrop-blur-sm"
            >
              <option value="daily" class="text-gray-800">Harian</option>
              <option value="weekly" class="text-gray-800">Mingguan</option>
              <option value="monthly" class="text-gray-800">Bulanan</option>
              <option value="yearly" class="text-gray-800">Tahunan</option>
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
            
            <button class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300">
              <Download class="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center">
              <DollarSign class="w-6 h-6 text-white" />
            </div>
            <div class="flex items-center gap-1 text-[#10B981] text-sm font-medium">
              <ArrowUp class="w-4 h-4" />
              {formatPercentage(metrics().monthlyGrowth)}
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {formatCurrency(metrics().totalRevenue)}
          </h3>
          <p class="text-[#64748B] text-sm">Total Pendapatan</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] rounded-xl flex items-center justify-center">
              <Users class="w-6 h-6 text-white" />
            </div>
            <div class="flex items-center gap-1 text-[#3B82F6] text-sm font-medium">
              <TrendingUp class="w-4 h-4" />
              +8.2%
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {metrics().activeUsers.toLocaleString('id-ID')}
          </h3>
          <p class="text-[#64748B] text-sm">Pengguna Aktif</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-xl flex items-center justify-center">
              <Calculator class="w-6 h-6 text-white" />
            </div>
            <div class="flex items-center gap-1 text-[#EF4444] text-sm font-medium">
              <ArrowDown class="w-4 h-4" />
              -3.1%
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {formatCurrency(metrics().totalCosts)}
          </h3>
          <p class="text-[#64748B] text-sm">Total Biaya Operasional</p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0] hover:shadow-xl transition-all duration-300">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-xl flex items-center justify-center">
              <Target class="w-6 h-6 text-white" />
            </div>
            <div class="flex items-center gap-1 text-[#10B981] text-sm font-medium">
              <ArrowUp class="w-4 h-4" />
              +15.3%
            </div>
          </div>
          <h3 class="text-2xl font-bold text-[#1E293B] mb-1">
            {formatPercentage(metrics().profitMargin)}
          </h3>
          <p class="text-[#64748B] text-sm">Margin Keuntungan</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div class="mb-8">
        <div class="flex flex-wrap gap-2 p-1 bg-white rounded-2xl shadow-lg border border-[#E2E8F0]">
          <For each={tabs}>
            {(tab) => (
              <button
                onClick={() => setSelectedTab(tab.id)}
                class={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedTab() === tab.id
                    ? 'bg-gradient-to-r from-[#00A86B] to-[#10B981] text-white shadow-lg'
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
      <Show when={selectedTab() === 'revenue'}>
        <div class="space-y-8">
          {/* Financial Table for Transactions */}
          <FinancialTable tableType="transactions" searchText={searchText()} />
          
          {/* Revenue Analytics */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-bold text-[#1E293B]">Tren Pendapatan</h3>
                <div class="flex items-center gap-2 text-sm text-[#64748B]">
                  <TrendingUp class="w-4 h-4 text-[#10B981]" />
                  Pertumbuhan Positif
                </div>
              </div>
              <div class="h-64 flex items-center justify-center text-[#94A3B8]">
                <BarChart3 class="w-16 h-16 mb-4" />
                <p>Chart Tren Pendapatan</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Distribusi Pendapatan</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 bg-[#10B981] rounded-full"></div>
                    <span class="font-medium text-[#1E293B]">Mahasiswa</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(87525000)}</p>
                    <p class="text-sm text-[#64748B]">69.6%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 bg-[#3B82F6] rounded-full"></div>
                    <span class="font-medium text-[#1E293B]">Dosen & Staff</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(25150000)}</p>
                    <p class="text-sm text-[#64748B]">20%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 bg-[#F59E0B] rounded-full"></div>
                    <span class="font-medium text-[#1E293B]">Pengunjung</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(13075000)}</p>
                    <p class="text-sm text-[#64748B]">10.4%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue KPIs */}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-gradient-to-br from-[#10B981] to-[#059669] rounded-2xl p-6 text-white">
              <div class="flex items-center justify-between mb-4">
                <DollarSign class="w-8 h-8" />
                <span class="text-sm bg-white/20 px-2 py-1 rounded-lg">ARPU</span>
              </div>
              <h3 class="text-2xl font-bold mb-1">{formatCurrency(metrics().averageRevenue)}</h3>
              <p class="text-emerald-100">Average Revenue Per User</p>
            </div>

            <div class="bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] rounded-2xl p-6 text-white">
              <div class="flex items-center justify-between mb-4">
                <Wallet class="w-8 h-8" />
                <span class="text-sm bg-white/20 px-2 py-1 rounded-lg">LTV</span>
              </div>
              <h3 class="text-2xl font-bold mb-1">{formatCurrency(186500)}</h3>
              <p class="text-blue-100">Lifetime Value</p>
            </div>

            <div class="bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-2xl p-6 text-white">
              <div class="flex items-center justify-between mb-4">
                <Receipt class="w-8 h-8" />
                <span class="text-sm bg-white/20 px-2 py-1 rounded-lg">ROI</span>
              </div>
              <h3 class="text-2xl font-bold mb-1">285%</h3>
              <p class="text-purple-100">Return on Investment</p>
            </div>
          </div>
        </div>
      </Show>

      <Show when={selectedTab() === 'costs'}>
        <div class="space-y-8">
          {/* Cost Management */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Breakdown Biaya Operasional</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#EF4444]/10 to-[#DC2626]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Bike class="w-5 h-5 text-[#EF4444]" />
                    <span class="font-medium text-[#1E293B]">Maintenance Sepeda</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(35000000)}</p>
                    <p class="text-sm text-[#64748B]">40%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Zap class="w-5 h-5 text-[#F59E0B]" />
                    <span class="font-medium text-[#1E293B]">Listrik & Operasional</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(17500000)}</p>
                    <p class="text-sm text-[#64748B]">20%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Users class="w-5 h-5 text-[#8B5CF6]" />
                    <span class="font-medium text-[#1E293B]">SDM & Staff</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(26250000)}</p>
                    <p class="text-sm text-[#64748B]">30%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#06B6D4]/10 to-[#0891B2]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Globe class="w-5 h-5 text-[#06B6D4]" />
                    <span class="font-medium text-[#1E293B]">Lainnya</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">{formatCurrency(8750000)}</p>
                    <p class="text-sm text-[#64748B]">10%</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Budget vs Actual</h3>
              <div class="space-y-6">
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <span class="text-[#64748B]">Budget Bulanan</span>
                    <span class="font-bold text-[#1E293B]">{formatCurrency(95000000)}</span>
                  </div>
                  <div class="w-full bg-[#F1F5F9] rounded-full h-3">
                    <div class="bg-gradient-to-r from-[#3B82F6] to-[#1E40AF] h-3 rounded-full" style="width: 75%"></div>
                  </div>
                  <p class="text-sm text-[#64748B] mt-1">75% terpakai</p>
                </div>
                
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <span class="text-[#64748B]">Actual Spending</span>
                    <span class="font-bold text-[#1E293B]">{formatCurrency(87500000)}</span>
                  </div>
                  <div class="w-full bg-[#F1F5F9] rounded-full h-3">
                    <div class="bg-gradient-to-r from-[#10B981] to-[#059669] h-3 rounded-full" style="width: 92%"></div>
                  </div>
                  <p class="text-sm text-[#10B981] mt-1">8% di bawah budget</p>
                </div>
                
                <div class="p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-2 mb-2">
                    <CheckCircle class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Efisiensi Biaya</span>
                  </div>
                  <p class="text-sm text-[#64748B]">
                    Penghematan {formatCurrency(7500000)} dari target budget bulanan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Show>

      <Show when={selectedTab() === 'payments'}>
        <div class="space-y-8">
          {/* Financial Table for Payment Analytics */}
          <FinancialTable tableType="analytics" searchText={searchText()} />
          
          {/* Payment Methods Distribution */}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Metode Pembayaran</h3>
              <div class="space-y-4">
                <For each={paymentMethods()}>
                  {(method) => (
                    <div class="flex items-center justify-between p-4 rounded-xl border border-[#E2E8F0]">
                      <div class="flex items-center gap-3">
                        <div 
                          class="w-4 h-4 rounded-full" 
                          style={`background-color: ${method.color}`}
                        ></div>
                        <span class="font-medium text-[#1E293B]">{method.name}</span>
                      </div>
                      <div class="text-right">
                        <p class="font-bold text-[#1E293B]">{formatCurrency(method.amount)}</p>
                        <p class="text-sm text-[#64748B]">{method.percentage}%</p>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Status Transaksi</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <CheckCircle class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Berhasil</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">18,645</p>
                    <p class="text-sm text-[#64748B]">94.8%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Clock class="w-5 h-5 text-[#F59E0B]" />
                    <span class="font-medium text-[#1E293B]">Pending</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">543</p>
                    <p class="text-sm text-[#64748B]">2.8%</p>
                  </div>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#EF4444]/10 to-[#DC2626]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <AlertCircle class="w-5 h-5 text-[#EF4444]" />
                    <span class="font-medium text-[#1E293B]">Gagal</span>
                  </div>
                  <div class="text-right">
                    <p class="font-bold text-[#1E293B]">472</p>
                    <p class="text-sm text-[#64748B]">2.4%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* E-wallet Analytics */}
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
            <h3 class="text-xl font-bold text-[#1E293B] mb-6">Analisis E-Wallet</h3>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div class="text-center p-4 bg-gradient-to-br from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                <Wallet class="w-8 h-8 text-[#10B981] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">2,847</p>
                <p class="text-sm text-[#64748B]">Active Wallets</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                <DollarSign class="w-8 h-8 text-[#3B82F6] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">{formatCurrency(145750)}</p>
                <p class="text-sm text-[#64748B]">Avg. Balance</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                <TrendingUp class="w-8 h-8 text-[#8B5CF6] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">18,430</p>
                <p class="text-sm text-[#64748B]">Monthly Top-ups</p>
              </div>
              
              <div class="text-center p-4 bg-gradient-to-br from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                <Percent class="w-8 h-8 text-[#F59E0B] mx-auto mb-2" />
                <p class="text-2xl font-bold text-[#1E293B]">87.3%</p>
                <p class="text-sm text-[#64748B]">Usage Rate</p>
              </div>
            </div>
          </div>
        </div>
      </Show>

      <Show when={selectedTab() === 'subsidies'}>
        <div class="space-y-8">
          {/* Financial Table for Subsidies */}
          <FinancialTable tableType="subsidies" searchText={searchText()} />
          
          {/* Subsidy Programs */}
          <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-[#1E293B]">Program Subsidi & Bantuan</h3>
              <button class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00A86B] to-[#10B981] text-white rounded-xl hover:shadow-lg transition-all duration-300">
                <Heart class="w-4 h-4" />
                Tambah Program
              </button>
            </div>
            
            <div class="space-y-4">
              <For each={subsidyPrograms()}>
                {(program) => (
                  <div class="border border-[#E2E8F0] rounded-xl p-6 hover:shadow-md transition-all duration-300">
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex-1">
                        <div class="flex items-center gap-3 mb-2">
                          <h4 class="text-lg font-bold text-[#1E293B]">{program.name}</h4>
                          <span class={`px-3 py-1 rounded-full text-sm font-medium ${
                            program.status === 'active' 
                              ? 'bg-[#10B981]/10 text-[#10B981]' 
                              : program.status === 'completed'
                              ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                              : 'bg-[#F59E0B]/10 text-[#F59E0B]'
                          }`}>
                            {program.status === 'active' ? 'Aktif' : program.status === 'completed' ? 'Selesai' : 'Pending'}
                          </span>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div class="flex items-center gap-2 text-[#64748B]">
                            <Users class="w-4 h-4" />
                            <span class="text-sm">{program.beneficiaries.toLocaleString('id-ID')} penerima</span>
                          </div>
                          
                          <div class="flex items-center gap-2 text-[#64748B]">
                            <DollarSign class="w-4 h-4" />
                            <span class="text-sm">Budget: {formatCurrency(program.budget)}</span>
                          </div>
                          
                          <div class="flex items-center gap-2 text-[#64748B]">
                            <Target class="w-4 h-4" />
                            <span class="text-sm">
                              {program.type === 'student' ? 'Mahasiswa' : program.type === 'faculty' ? 'Dosen' : 'Staff'}
                            </span>
                          </div>
                        </div>
                        
                        <div class="w-full bg-[#F1F5F9] rounded-full h-3 mb-2">
                          <div 
                            class="bg-gradient-to-r from-[#10B981] to-[#059669] h-3 rounded-full" 
                            style={`width: ${(program.used / program.budget) * 100}%`}
                          ></div>
                        </div>
                        
                        <div class="flex justify-between text-sm">
                          <span class="text-[#64748B]">
                            Terpakai: {formatCurrency(program.used)}
                          </span>
                          <span class="text-[#10B981] font-medium">
                            {((program.used / program.budget) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      
                      <div class="flex gap-2 ml-4">
                        <button class="p-2 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] rounded-lg transition-colors">
                          <Eye class="w-4 h-4" />
                        </button>
                        <button class="p-2 text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] rounded-lg transition-colors">
                          <Download class="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </div>

          {/* Subsidy Impact */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Dampak Sosial</h3>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Heart class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Mahasiswa Terbantu</span>
                  </div>
                  <span class="text-xl font-bold text-[#1E293B]">1,650</span>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#3B82F6]/10 to-[#1E40AF]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Building class="w-5 h-5 text-[#3B82F6]" />
                    <span class="font-medium text-[#1E293B]">Fakultas Terlibat</span>
                  </div>
                  <span class="text-xl font-bold text-[#1E293B]">12</span>
                </div>
                
                <div class="flex items-center justify-between p-4 bg-gradient-to-r from-[#8B5CF6]/10 to-[#7C3AED]/10 rounded-xl">
                  <div class="flex items-center gap-3">
                    <Globe class="w-5 h-5 text-[#8B5CF6]" />
                    <span class="font-medium text-[#1E293B]">CO2 Berkurang</span>
                  </div>
                  <span class="text-xl font-bold text-[#1E293B]">2.8 Ton</span>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow-lg border border-[#E2E8F0]">
              <h3 class="text-xl font-bold text-[#1E293B] mb-6">Financial Sustainability</h3>
              <div class="space-y-4">
                <div class="p-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#D97706]/10 rounded-xl">
                  <div class="flex items-center gap-2 mb-2">
                    <Target class="w-5 h-5 text-[#F59E0B]" />
                    <span class="font-medium text-[#1E293B]">Target ROI Sosial</span>
                  </div>
                  <p class="text-2xl font-bold text-[#1E293B]">320%</p>
                  <p class="text-sm text-[#64748B]">Berdasarkan pengurangan biaya transportasi</p>
                </div>
                
                <div class="p-4 bg-gradient-to-r from-[#10B981]/10 to-[#059669]/10 rounded-xl">
                  <div class="flex items-center gap-2 mb-2">
                    <CheckCircle class="w-5 h-5 text-[#10B981]" />
                    <span class="font-medium text-[#1E293B]">Sustainability Score</span>
                  </div>
                  <p class="text-2xl font-bold text-[#1E293B]">8.7/10</p>
                  <p class="text-sm text-[#64748B]">Sangat berkelanjutan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </div>
  );
} 