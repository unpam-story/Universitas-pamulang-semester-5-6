import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './FinancialTable.css';
import { 
  Search, Filter, Download, Eye, Edit, MoreHorizontal,
  ChevronLeft, ChevronRight, DollarSign, TrendingUp, TrendingDown,
  CreditCard, Wallet, Receipt, Users, Calendar, Clock, CheckCircle,
  XCircle, AlertCircle, Target, Building, Heart, Globe
} from 'lucide-solid';

interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'refund';
  category: 'ride' | 'subscription' | 'maintenance' | 'salary' | 'utility' | 'subsidy';
  amount: number;
  description: string;
  user?: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethod: string;
  reference: string;
}

interface SubsidyRecord {
  id: string;
  programName: string;
  beneficiary: string;
  userType: 'student' | 'faculty' | 'staff';
  amount: number;
  status: 'active' | 'completed' | 'suspended';
  approvedBy: string;
  startDate: Date;
  endDate?: Date;
  utilizationRate: number;
}

interface Props {
  tableType: 'transactions' | 'subsidies' | 'analytics';
  searchText?: string;
}

export default function FinancialTable(props: Props) {
  const [searchText, setSearchText] = createSignal(props.searchText || '');
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [selectedType, setSelectedType] = createSignal('all');
  const [selectedStatus, setSelectedStatus] = createSignal('all');
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);

  // Mock transactions data
  const [transactions] = createSignal<Transaction[]>([
    {
      id: 'TXN001',
      type: 'income',
      category: 'ride',
      amount: 5000,
      description: 'Perjalanan Masjid - FIK',
      user: 'Ahmad Fadhil Rahman',
      date: new Date(Date.now() - 30 * 60 * 1000),
      status: 'completed',
      paymentMethod: 'E-Wallet QRIS',
      reference: 'QR20240115001'
    },
    {
      id: 'TXN002',
      type: 'expense',
      category: 'maintenance',
      amount: 150000,
      description: 'Perbaikan sepeda Unpam-B047',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'completed',
      paymentMethod: 'Transfer Bank',
      reference: 'MT20240115002'
    },
    {
      id: 'TXN003',
      type: 'income',
      category: 'subscription',
      amount: 50000,
      description: 'Langganan Premium - Dr. Siti Nurhaliza',
      user: 'Dr. Siti Nurhaliza',
      date: new Date(Date.now() - 4 * 60 * 60 * 1000),
      status: 'completed',
      paymentMethod: 'Kartu Kredit',
      reference: 'SUB20240115003'
    }
  ]);

  // Mock subsidies data
  const [subsidies] = createSignal<SubsidyRecord[]>([
    {
      id: 'SUB001',
      programName: 'Bantuan Mahasiswa Kurang Mampu',
      beneficiary: 'Fatimah Zahra',
      userType: 'student',
      amount: 25000,
      status: 'active',
      approvedBy: 'Dr. Ahmad Yusuf',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-06-30'),
      utilizationRate: 78.5
    },
    {
      id: 'SUB002',
      programName: 'Subsidi Dosen & Staff',
      beneficiary: 'Budi Santoso',
      userType: 'staff',
      amount: 15000,
      status: 'active',
      approvedBy: 'Prof. Siti Aminah',
      startDate: new Date('2024-01-01'),
      utilizationRate: 92.3
    }
  ]);

  onMount(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'income': return 'text-green-700 bg-green-100 border-green-200';
      case 'expense': return 'text-red-700 bg-red-100 border-red-200';
      case 'refund': return 'text-blue-700 bg-blue-100 border-blue-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-700 bg-green-100 border-green-200';
      case 'pending': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'failed': return 'text-red-700 bg-red-100 border-red-200';
      case 'active': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'suspended': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const filteredData = () => {
    let data : any = props.tableType === 'transactions' ? transactions() : subsidies();
    
    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter((item: any) => 
        item.description?.toLowerCase().includes(search) ||
        item.user?.toLowerCase().includes(search) ||
        item.beneficiary?.toLowerCase().includes(search) ||
        item.programName?.toLowerCase().includes(search) ||
        item.reference?.toLowerCase().includes(search)
      );
    }

    if (selectedStatus() !== 'all') {
      data = data.filter((item: any) => item.status === selectedStatus());
    }

    return data;
  };

  const paginatedData = () => {
    const data = filteredData();
    const start = (currentPage() - 1) * itemsPerPage();
    return data.slice(start, start + itemsPerPage());
  };

  const paginationInfo = () => {
    const total = filteredData().length;
    const start = (currentPage() - 1) * itemsPerPage() + 1;
    const end = Math.min(currentPage() * itemsPerPage(), total);
    const totalPages = Math.ceil(total / itemsPerPage());
    return { total, start, end, totalPages };
  };

  // Mobile cards
  const TransactionMobileCard = (props: { transaction: Transaction }) => {
    const TypeIcon = props.transaction.type === 'income' ? TrendingUp : 
                     props.transaction.type === 'expense' ? TrendingDown : Receipt;
    
    return (
      <div class="financial-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200">
        <div class="flex justify-between items-start mb-4">
          <div class="flex items-center space-x-3">
            <div class={`w-12 h-12 rounded-xl flex items-center justify-center ${
              props.transaction.type === 'income' ? 'bg-gradient-to-br from-green-500 to-green-600' :
              props.transaction.type === 'expense' ? 'bg-gradient-to-br from-red-500 to-red-600' :
              'bg-gradient-to-br from-blue-500 to-blue-600'
            }`}>
              <TypeIcon class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">{props.transaction.description}</h3>
              <div class="flex items-center space-x-2 mt-1">
                <span class={`px-2 py-1 rounded-md text-xs font-medium border ${getTypeColor(props.transaction.type)}`}>
                  {props.transaction.type === 'income' ? 'Pemasukan' : 
                   props.transaction.type === 'expense' ? 'Pengeluaran' : 'Refund'}
                </span>
                <span class={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(props.transaction.status)}`}>
                  {props.transaction.status === 'completed' ? 'Selesai' :
                   props.transaction.status === 'pending' ? 'Pending' :
                   props.transaction.status === 'failed' ? 'Gagal' : 'Refunded'}
                </span>
              </div>
            </div>
          </div>
          <div class="text-right">
            <div class={`text-lg font-bold ${props.transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
              {props.transaction.type === 'income' ? '+' : '-'}{formatCurrency(props.transaction.amount)}
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-1 gap-2 text-sm text-gray-600">
          {props.transaction.user && (
            <div class="flex items-center space-x-2">
              <Users class="w-4 h-4" />
              <span>{props.transaction.user}</span>
            </div>
          )}
          <div class="flex items-center space-x-2">
            <CreditCard class="w-4 h-4" />
            <span>{props.transaction.paymentMethod}</span>
          </div>
          <div class="flex items-center space-x-2">
            <Clock class="w-4 h-4" />
            <span>{props.transaction.date.toLocaleString('id-ID')}</span>
          </div>
        </div>
      </div>
    );
  };

  const SubsidyMobileCard = (props: { subsidy: SubsidyRecord }) => {
    return (
      <div class="financial-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200">
        <div class="flex justify-between items-start mb-4">
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-600">
              <Heart class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">{props.subsidy.programName}</h3>
              <p class="text-sm text-gray-600">{props.subsidy.beneficiary}</p>
              <span class={`inline-flex px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(props.subsidy.status)}`}>
                {props.subsidy.status === 'active' ? 'Aktif' :
                 props.subsidy.status === 'completed' ? 'Selesai' : 'Ditangguhkan'}
              </span>
            </div>
          </div>
          <div class="text-right">
            <div class="text-lg font-bold text-emerald-600">{formatCurrency(props.subsidy.amount)}</div>
            <div class="text-sm text-gray-500">{props.subsidy.utilizationRate.toFixed(1)}% digunakan</div>
          </div>
        </div>
        
        <div class="space-y-2 text-sm text-gray-600">
          <div class="flex justify-between">
            <span>Tipe Pengguna:</span>
            <span class="capitalize">{props.subsidy.userType === 'student' ? 'Mahasiswa' : 
                                                  props.subsidy.userType === 'faculty' ? 'Dosen' : 'Staff'}</span>
          </div>
          <div class="flex justify-between">
            <span>Disetujui oleh:</span>
            <span>{props.subsidy.approvedBy}</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div 
              class="bg-emerald-500 h-2 rounded-full" 
              style={`width: ${props.subsidy.utilizationRate}%`}
            ></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div class="w-full financial-table">
      {/* Controls */}
      <div class="mb-4 space-y-3">
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={`Cari ${props.tableType === 'transactions' ? 'transaksi' : 'subsidi'}...`}
              value={searchText()}
              onInput={(e) => setSearchText(e.target.value)}
              class="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent w-full bg-white text-sm"
            />
          </div>
          
          <div class="flex items-center gap-2">
            <select
              value={selectedStatus()}
              onChange={(e) => setSelectedStatus(e.target.value)}
              class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Semua Status</option>
              <option value="completed">Selesai</option>
              <option value="pending">Pending</option>
              <option value="active">Aktif</option>
              <option value="failed">Gagal</option>
            </select>
            
            <button class="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">
              <Download class="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} {props.tableType === 'transactions' ? 'transaksi' : 'program subsidi'}
          </div>
          <div class="flex items-center space-x-2">
            <span class="text-xs">Tampilkan:</span>
            <select
              value={itemsPerPage()}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              class="border border-gray-300 rounded px-2 py-1 text-xs"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <Show when={isMobileView()}>
        <div class="space-y-4">
          <For each={paginatedData()}>
            {(item) => 
              props.tableType === 'transactions' ? 
                <TransactionMobileCard transaction={item as Transaction} /> :
                <SubsidyMobileCard subsidy={item as SubsidyRecord} />
            }
          </For>
        </div>
      </Show>

      {/* Desktop Table */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">
              {props.tableType === 'transactions' ? 'Data Transaksi Keuangan' : 'Data Program Subsidi'}
            </h3>
          </div>
          
          <div class="overflow-x-auto">
            <Show when={props.tableType === 'transactions'}>
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaksi</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipe</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jumlah</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Metode</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <For each={paginatedData() as Transaction[]}>
                    {(transaction) => {
                      const TypeIcon = transaction.type === 'income' ? TrendingUp : 
                                      transaction.type === 'expense' ? TrendingDown : Receipt;
                      return (
                        <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3">
                            <div class="flex items-center space-x-3">
                              <div class={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                transaction.type === 'income' ? 'bg-green-100 text-green-600' :
                                transaction.type === 'expense' ? 'bg-red-100 text-red-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>
                                <TypeIcon class="w-5 h-5" />
                              </div>
                              <div>
                                <div class="font-medium text-gray-900">{transaction.description}</div>
                                <div class="text-sm text-gray-500">ID: {transaction.id}</div>
                                {transaction.user && <div class="text-xs text-gray-400">{transaction.user}</div>}
                              </div>
                            </div>
                          </td>
                          <td class="px-4 py-3">
                            <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-md border ${getTypeColor(transaction.type)}`}>
                              {transaction.type === 'income' ? 'Pemasukan' : 
                               transaction.type === 'expense' ? 'Pengeluaran' : 'Refund'}
                            </span>
                          </td>
                          <td class="px-4 py-3">
                            <div class={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                              {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                            </div>
                          </td>
                          <td class="px-4 py-3">
                            <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-md border ${getStatusColor(transaction.status)}`}>
                              {transaction.status === 'completed' ? 'Selesai' :
                               transaction.status === 'pending' ? 'Pending' :
                               transaction.status === 'failed' ? 'Gagal' : 'Refunded'}
                            </span>
                          </td>
                          <td class="px-4 py-3">
                            <div class="text-sm text-gray-900">{transaction.paymentMethod}</div>
                            <div class="text-xs text-gray-500">{transaction.reference}</div>
                          </td>
                          <td class="px-4 py-3">
                            <div class="text-sm text-gray-900">{transaction.date.toLocaleDateString('id-ID')}</div>
                            <div class="text-xs text-gray-500">{transaction.date.toLocaleTimeString('id-ID')}</div>
                          </td>
                          <td class="px-4 py-3">
                            <div class="flex items-center space-x-2">
                              <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                                <Eye class="w-4 h-4" />
                              </button>
                              <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                                <Edit class="w-4 h-4" />
                              </button>
                              <button class="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded">
                                <MoreHorizontal class="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }}
                  </For>
                </tbody>
              </table>
            </Show>

            <Show when={props.tableType === 'subsidies'}>
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Program</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Penerima</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jumlah</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Utilisasi</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Periode</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <For each={paginatedData() as SubsidyRecord[]}>
                    {(subsidy) => (
                      <tr class="hover:bg-gray-50">
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                              <Heart class="w-5 h-5" />
                            </div>
                            <div>
                              <div class="font-medium text-gray-900">{subsidy.programName}</div>
                              <div class="text-sm text-gray-500">ID: {subsidy.id}</div>
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{subsidy.beneficiary}</div>
                          <div class="text-xs text-gray-500 capitalize">
                            {subsidy.userType === 'student' ? 'Mahasiswa' : 
                             subsidy.userType === 'faculty' ? 'Dosen' : 'Staff'}
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="font-bold text-emerald-600">{formatCurrency(subsidy.amount)}</div>
                        </td>
                        <td class="px-4 py-3">
                          <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-md border ${getStatusColor(subsidy.status)}`}>
                            {subsidy.status === 'active' ? 'Aktif' :
                             subsidy.status === 'completed' ? 'Selesai' : 'Ditangguhkan'}
                          </span>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <div class="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                class="bg-emerald-500 h-2 rounded-full" 
                                style={`width: ${subsidy.utilizationRate}%`}
                              ></div>
                            </div>
                            <span class="text-sm text-gray-600">{subsidy.utilizationRate.toFixed(1)}%</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{subsidy.startDate.toLocaleDateString('id-ID')}</div>
                          {subsidy.endDate && (
                            <div class="text-xs text-gray-500">- {subsidy.endDate.toLocaleDateString('id-ID')}</div>
                          )}
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                              <Eye class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                              <Edit class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded">
                              <MoreHorizontal class="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </Show>
          </div>
        </div>
      </Show>

      {/* Pagination */}
      <Show when={paginationInfo().totalPages > 1}>
        <div class="mt-4 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} hasil
          </div>
          
          <div class="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage() - 1))}
              disabled={currentPage() === 1}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            
            <For each={Array.from({ length: Math.min(5, paginationInfo().totalPages) }, (_, i) => i + 1)}>
              {(page) => (
                <button
                  onClick={() => setCurrentPage(page)}
                  class={`px-2.5 py-1.5 rounded text-sm font-medium ${
                    page === currentPage()
                      ? 'bg-emerald-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {page}
                </button>
              )}
            </For>
            
            <button
              onClick={() => setCurrentPage(Math.min(paginationInfo().totalPages, currentPage() + 1))}
              disabled={currentPage() === paginationInfo().totalPages}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </Show>
    </div>
  );
} 