import { Component, createSignal, Show, For, onMount } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { A, useNavigate } from '@solidjs/router';
import { 
  // Navigation & UI
  ArrowLeft,
  Plus,
  Minus,
  MoreHorizontal,
  
  // Payment & Money
  CreditCard,
  Wallet as WalletIcon,
  Banknote,
  QrCode,
  
  // Actions & Status
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  
  // Islamic & Services
  Zap,
  Gift,
  Star,
  Shield,
  Smartphone,
  
  // History & Analytics
  TrendingUp,
  Calendar,
  Filter,
  Download
} from 'lucide-solid';

interface Transaction {
  id: string;
  type: 'topup' | 'payment' | 'refund' | 'reward';
  amount: number;
  description: string;
  date: string;
  time: string;
  status: 'completed' | 'pending' | 'failed';
  method?: string;
  bikeId?: string;
}

interface PaymentMethod {
  id: string;
  type: 'bank' | 'ewallet' | 'qris';
  name: string;
  logo: string;
  isActive: boolean;
  fee: number;
  minAmount: number;
  maxAmount: number;
}

const Wallet: Component = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = createSignal(125000);
  const [showTopUp, setShowTopUp] = createSignal(false);
  const [showTransactions, setShowTransactions] = createSignal(false);
  const [topUpAmount, setTopUpAmount] = createSignal('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = createSignal<PaymentMethod | null>(null);
  const [isProcessing, setIsProcessing] = createSignal(false);

  // Transaction history
  const [transactions, setTransactions] = createSignal<Transaction[]>([
    {
      id: 'TXN-001',
      type: 'payment',
      amount: -15000,
      description: 'Sewa Sepeda - UB-2024-001',
      date: '2024-12-19',
      time: '14:30',
      status: 'completed',
      bikeId: 'UB-2024-001'
    },
    {
      id: 'TXN-002',
      type: 'topup',
      amount: 50000,
      description: 'Top Up via QRIS',
      date: '2024-12-19',
      time: '09:15',
      status: 'completed',
      method: 'QRIS'
    },
    {
      id: 'TXN-003',
      type: 'reward',
      amount: 5000,
      description: 'Bonus Eco Points - 100 poin',
      date: '2024-12-18',
      time: '16:45',
      status: 'completed'
    },
    {
      id: 'TXN-004',
      type: 'payment',
      amount: -12000,
      description: 'Sewa Sepeda - UB-2024-005',
      date: '2024-12-18',
      time: '11:20',
      status: 'completed',
      bikeId: 'UB-2024-005'
    },
    {
      id: 'TXN-005',
      type: 'topup',
      amount: 100000,
      description: 'Top Up via Bank Transfer',
      date: '2024-12-17',
      time: '10:30',
      status: 'pending',
      method: 'Bank BCA'
    }
  ]);

  // Payment methods
  const [paymentMethods, setPaymentMethods] = createSignal<PaymentMethod[]>([
    {
      id: 'qris',
      type: 'qris',
      name: 'QRIS',
      logo: '🏦',
      isActive: true,
      fee: 0,
      minAmount: 10000,
      maxAmount: 2000000
    },
    {
      id: 'gopay',
      type: 'ewallet',
      name: 'GoPay',
      logo: '💳',
      isActive: true,
      fee: 0,
      minAmount: 10000,
      maxAmount: 2000000
    },
    {
      id: 'ovo',
      type: 'ewallet',
      name: 'OVO',
      logo: '🟣',
      isActive: true,
      fee: 1000,
      minAmount: 10000,
      maxAmount: 2000000
    },
    {
      id: 'dana',
      type: 'ewallet',
      name: 'DANA',
      logo: '🔵',
      isActive: true,
      fee: 0,
      minAmount: 10000,
      maxAmount: 2000000
    },
    {
      id: 'bca',
      type: 'bank',
      name: 'Bank BCA',
      logo: '🏛️',
      isActive: true,
      fee: 2500,
      minAmount: 50000,
      maxAmount: 10000000
    }
  ]);

  // Quick top up amounts
  const quickAmounts = [25000, 50000, 100000, 200000];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'topup': return ArrowDownLeft;
      case 'payment': return ArrowUpRight;
      case 'refund': return ArrowDownLeft;
      case 'reward': return Gift;
      default: return CreditCard;
    }
  };

  const getTransactionColor = (type: string, amount: number) => {
    if (amount > 0) return 'text-emerald-400';
    return 'text-red-400';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-400 bg-emerald-500/20';
      case 'pending': return 'text-amber-400 bg-amber-500/20';
      case 'failed': return 'text-red-400 bg-red-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Berhasil';
      case 'pending': return 'Pending';
      case 'failed': return 'Gagal';
      default: return 'Unknown';
    }
  };

  const handleTopUp = () => {
    if (!topUpAmount() || !selectedPaymentMethod()) return;
    
    setIsProcessing(true);
    
    // Simulate payment process
    setTimeout(() => {
      const amount = parseInt(topUpAmount());
      setBalance(prev => prev + amount);
      
      // Add new transaction
      const newTransaction: Transaction = {
        id: `TXN-${Date.now()}`,
        type: 'topup',
        amount: amount,
        description: `Top Up via ${selectedPaymentMethod()?.name}`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        status: 'completed',
        method: selectedPaymentMethod()?.name
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      setIsProcessing(false);
      setShowTopUp(false);
      setTopUpAmount('');
      setSelectedPaymentMethod(null);
    }, 2000);
  };

  const selectQuickAmount = (amount: number) => {
    setTopUpAmount(amount.toString());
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

      {/* Top Up Modal */}
      <Show when={showTopUp()}>
        <div style="margin-bottom: 105px;" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={() => setShowTopUp(false)}>
          <div class="absolute bottom-0 left-0 right-0 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div class="bg-white/15 backdrop-blur-2xl rounded-t-2xl p-4 border-t border-white/30 shadow-2xl max-h-[80vh] overflow-y-auto">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-white text-lg">Top Up Saldo</h3>
                <button
                  onClick={() => setShowTopUp(false)}
                  class="p-2 bg-white/15 rounded-full hover:bg-white/25 transition-colors"
                >
                  <X size={16} class="text-white" />
                </button>
              </div>

              <div class="space-y-4">
                {/* Amount Input */}
                <div>
                  <label class="block text-white font-semibold text-sm mb-2">Jumlah Top Up</label>
                  <div class="relative">
                    <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60">Rp</span>
                    <input
                      type="number"
                      value={topUpAmount()}
                      onInput={(e) => setTopUpAmount(e.target.value)}
                      placeholder="0"
                      class="w-full pl-10 pr-4 py-3 border border-white/30 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-lg font-bold placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
                    />
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <label class="block text-white font-semibold text-sm mb-2">Nominal Cepat</label>
                  <div class="grid grid-cols-2 gap-2">
                    <For each={quickAmounts}>
                      {(amount) => (
                        <button
                          onClick={() => selectQuickAmount(amount)}
                          class={`py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                            topUpAmount() === amount.toString()
                              ? 'bg-blue-500 text-white'
                              : 'bg-white/15 text-white/80 hover:bg-white/25'
                          }`}
                        >
                          {formatCurrency(amount)}
                        </button>
                      )}
                    </For>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <label class="block text-white font-semibold text-sm mb-2">Metode Pembayaran</label>
                  <div class="space-y-2">
                    <For each={paymentMethods()}>
                      {(method) => (
                        <button
                          onClick={() => setSelectedPaymentMethod(method)}
                          class={`w-full p-3 rounded-lg border transition-all ${
                            selectedPaymentMethod()?.id === method.id
                              ? 'bg-blue-500/20 border-blue-400'
                              : 'bg-white/10 border-white/30 hover:bg-white/15'
                          }`}
                        >
                          <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                              <span class="text-2xl">{method.logo}</span>
                              <div class="text-left">
                                <p class="font-semibold text-white text-sm">{method.name}</p>
                                <p class="text-white/70 text-xs">
                                  {method.fee === 0 ? 'Gratis' : `Biaya ${formatCurrency(method.fee)}`}
                                </p>
                              </div>
                            </div>
                            <Show when={selectedPaymentMethod()?.id === method.id}>
                              <CheckCircle size={16} class="text-blue-400" />
                            </Show>
                          </div>
                        </button>
                      )}
                    </For>
                  </div>
                </div>

                {/* Islamic Compliance Note */}
                <div class="bg-emerald-500/20 backdrop-blur-xl rounded-lg p-3 border border-emerald-400/30">
                  <div class="flex items-center space-x-2 mb-2">
                    <Shield size={14} class="text-emerald-300" />
                    <h4 class="font-semibold text-emerald-300 text-sm">Prinsip Syariah</h4>
                  </div>
                  <p class="text-white/80 text-xs">
                    ✅ Bebas bunga (riba) • ✅ Transaksi transparan • ✅ Sesuai prinsip Islam
                  </p>
                </div>

                {/* Total Calculation */}
                <Show when={topUpAmount() && selectedPaymentMethod()}>
                  <div class="bg-white/10 rounded-lg p-3">
                    <div class="space-y-2 text-sm">
                      <div class="flex justify-between">
                        <span class="text-white/80">Nominal Top Up:</span>
                        <span class="text-white font-semibold">{formatCurrency(parseInt(topUpAmount() || '0'))}</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-white/80">Biaya Admin:</span>
                        <span class="text-white font-semibold">{formatCurrency(selectedPaymentMethod()?.fee || 0)}</span>
                      </div>
                      <div class="border-t border-white/20 pt-2 flex justify-between">
                        <span class="text-white font-bold">Total Bayar:</span>
                        <span class="text-white font-bold">
                          {formatCurrency((parseInt(topUpAmount() || '0')) + (selectedPaymentMethod()?.fee || 0))}
                        </span>
                      </div>
                    </div>
                  </div>
                </Show>

                {/* Submit Button */}
                <button
                  onClick={handleTopUp}
                  disabled={!topUpAmount() || !selectedPaymentMethod() || isProcessing()}
                  class={`w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    !topUpAmount() || !selectedPaymentMethod() || isProcessing()
                      ? 'bg-white/20 text-white/60 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white hover:scale-105'
                  }`}
                >
                  <Show when={isProcessing()} fallback={
                    <div class="flex items-center justify-center space-x-2">
                      <Plus size={16} />
                      <span>Top Up Sekarang</span>
                    </div>
                  }>
                    <div class="flex items-center justify-center space-x-2">
                      <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Memproses...</span>
                    </div>
                  </Show>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* Transactions Modal */}
      <Show when={showTransactions()}>
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={() => setShowTransactions(false)}>
          <div class="absolute bottom-0 left-0 right-0 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div class="bg-white/15 backdrop-blur-2xl rounded-t-2xl p-4 border-t border-white/30 shadow-2xl max-h-[80vh] overflow-y-auto">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-white text-lg">Riwayat Transaksi</h3>
                <div class="flex items-center space-x-2">
                  <button class="p-2 bg-white/15 rounded-full hover:bg-white/25 transition-colors">
                    <Filter size={16} class="text-white" />
                  </button>
                  <button
                    onClick={() => setShowTransactions(false)}
                    class="p-2 bg-white/15 rounded-full hover:bg-white/25 transition-colors"
                  >
                    <X size={16} class="text-white" />
                  </button>
                </div>
              </div>

              <div class="space-y-3">
                <For each={transactions()}>
                  {(transaction) => (
                    <div class="bg-white/10 rounded-lg p-3 border border-white/30">
                      <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center space-x-3">
                          <div class={`w-8 h-8 rounded-full flex items-center justify-center ${
                            transaction.amount > 0 ? 'bg-emerald-500/20' : 'bg-red-500/20'
                          }`}>
                            <Dynamic component={getTransactionIcon(transaction.type)} 
                              size={14} 
                              class={getTransactionColor(transaction.type, transaction.amount)} 
                            />
                          </div>
                          <div class="flex-1">
                            <p class="font-semibold text-white text-sm">{transaction.description}</p>
                            <p class="text-white/70 text-xs">{transaction.date} • {transaction.time}</p>
                          </div>
                        </div>
                        <div class="text-right">
                          <p class={`font-bold text-sm ${getTransactionColor(transaction.type, transaction.amount)}`}>
                            {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                          </p>
                          <span class={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                            {getStatusText(transaction.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* Main Content */}
      <div class="relative z-10 min-h-screen">
        {/* Header */}
        <div class="flex items-center justify-between p-4 animate-slide-down">
          <div class="flex items-center space-x-3">
            <A href="/dashboard">
              <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
                <ArrowLeft size={18} class="text-white" />
              </button>
            </A>
            <div>
              <h1 class="font-bold text-white text-lg font-display">E-Wallet</h1>
              <p class="text-white/80 text-xs">Kelola saldo dan pembayaran</p>
            </div>
          </div>
          
          <button class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300">
            <MoreHorizontal size={16} class="text-white" />
          </button>
        </div>

        <div class="px-4 space-y-4">
          {/* Balance Card */}
          <div class="bg-gradient-to-br from-blue-600/80 via-emerald-600/80 to-amber-600/80 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl animate-slide-up relative overflow-hidden">
            {/* Decorative elements */}
            <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2">
                  <WalletIcon size={20} class="text-white" />
                  <span class="text-white/90 text-sm font-medium">Saldo UNPAM Bike</span>
                </div>
                <div class="flex items-center space-x-1">
                  <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span class="text-white/80 text-xs">Aktif</span>
                </div>
              </div>
              
              <div class="mb-4">
                <h2 class="text-3xl font-bold text-white mb-1">{formatCurrency(balance())}</h2>
                <p class="text-white/80 text-sm">💳 Kartu Virtual UNPAM</p>
              </div>

              <div class="flex items-center justify-between">
                <div class="text-white/80 text-xs">
                  <p>ID: 1122******0001</p>
                  <p>Berlaku hingga: 12/2027</p>
                </div>
                <div class="text-right">
                  <p class="text-white/80 text-xs">Mahasiswa</p>
                  <p class="text-white font-semibold text-sm">Ahmad Fathullah</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div class="grid grid-cols-2 gap-3 animate-slide-up" style="animation-delay: 0.1s">
            <button
              onClick={() => setShowTopUp(true)}
              class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg hover:bg-white/15 hover:scale-105 transition-all duration-300"
            >
              <div class="flex items-center space-x-3 mb-3">
                <div class="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <Plus size={16} class="text-emerald-400" />
                </div>
                <div class="text-left">
                  <h3 class="font-semibold text-white text-sm">Top Up</h3>
                  <p class="text-white/70 text-xs">Isi ulang saldo</p>
                </div>
              </div>
            </button>

            <button class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg hover:bg-white/15 hover:scale-105 transition-all duration-300">
              <div class="flex items-center space-x-3 mb-3">
                <div class="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <QrCode size={16} class="text-blue-400" />
                </div>
                <div class="text-left">
                  <h3 class="font-semibold text-white text-sm">QR Pay</h3>
                  <p class="text-white/70 text-xs">Bayar dengan QR</p>
                </div>
              </div>
            </button>
          </div>

          {/* Recent Transactions */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg animate-slide-up" style="animation-delay: 0.2s">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-bold text-white text-sm">Transaksi Terbaru</h3>
              <button
                onClick={() => setShowTransactions(true)}
                class="text-amber-300 text-xs font-semibold hover:text-amber-200 transition-colors"
              >
                Lihat Semua
              </button>
            </div>

            <div class="space-y-3">
              <For each={transactions().slice(0, 3)}>
                {(transaction) => (
                  <div class="flex items-center justify-between p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <div class="flex items-center space-x-3">
                      <div class={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.amount > 0 ? 'bg-emerald-500/20' : 'bg-red-500/20'
                      }`}>
                        <Dynamic component={getTransactionIcon(transaction.type)} 
                          size={12} 
                          class={getTransactionColor(transaction.type, transaction.amount)} 
                        />
                      </div>
                      <div>
                        <p class="font-medium text-white text-sm">{transaction.description}</p>
                        <p class="text-white/60 text-xs">{transaction.time}</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <p class={`font-semibold text-sm ${getTransactionColor(transaction.type, transaction.amount)}`}>
                        {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                      </p>
                      <span class={`px-1.5 py-0.5 rounded-full text-xs ${getStatusColor(transaction.status)}`}>
                        {getStatusText(transaction.status)}
                      </span>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </div>

          {/* Spending Analytics */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg animate-slide-up" style="animation-delay: 0.3s">
            <div class="flex items-center space-x-2 mb-4">
              <TrendingUp size={16} class="text-amber-400" />
              <h3 class="font-bold text-white text-sm">Statistik Bulanan</h3>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div class="text-center">
                <p class="text-emerald-300 font-bold text-lg">Rp 47.500</p>
                <p class="text-white/70 text-xs">Total Pengeluaran</p>
              </div>
              <div class="text-center">
                <p class="text-blue-300 font-bold text-lg">12</p>
                <p class="text-white/70 text-xs">Kali Sewa Sepeda</p>
              </div>
              <div class="text-center">
                <p class="text-amber-300 font-bold text-lg">Rp 3.958</p>
                <p class="text-white/70 text-xs">Rata² per Trip</p>
              </div>
              <div class="text-center">
                <p class="text-purple-300 font-bold text-lg">85%</p>
                <p class="text-white/70 text-xs">Hemat dari Motor</p>
              </div>
            </div>
          </div>

          {/* Islamic Finance Features */}
          <div class="bg-emerald-500/20 backdrop-blur-2xl rounded-xl p-4 border border-emerald-400/30 shadow-lg animate-slide-up" style="animation-delay: 0.4s">
            <div class="flex items-center space-x-2 mb-3">
              <Shield size={16} class="text-emerald-300" />
              <h3 class="font-bold text-emerald-300 text-sm">Keuangan Syariah</h3>
            </div>
            
            <div class="space-y-2 text-xs text-white/90">
              <div class="flex items-center space-x-2">
                <CheckCircle size={12} class="text-emerald-400" />
                <span>Bebas riba dan gharar (ketidakpastian)</span>
              </div>
              <div class="flex items-center space-x-2">
                <CheckCircle size={12} class="text-emerald-400" />
                <span>Transparan dan sesuai prinsip syariah</span>
              </div>
              <div class="flex items-center space-x-2">
                <CheckCircle size={12} class="text-emerald-400" />
                <span>Mendukung ekonomi ramah lingkungan</span>
              </div>
            </div>
          </div>

          {/* Customer Service */}
          <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg animate-slide-up" style="animation-delay: 0.5s">
            <h3 class="font-bold text-white text-sm mb-3">Bantuan & Dukungan</h3>
            <div class="grid grid-cols-2 gap-3">
              <button class="flex items-center justify-center space-x-2 py-2 px-3 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                <Smartphone size={14} class="text-blue-400" />
                <span class="text-white text-xs font-medium">Chat CS</span>
              </button>
              <button class="flex items-center justify-center space-x-2 py-2 px-3 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
                <Download size={14} class="text-emerald-400" />
                <span class="text-white text-xs font-medium">Unduh Laporan</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Space */}
        <div class="h-20"></div>
      </div>

      <style>{`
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

export default Wallet; 