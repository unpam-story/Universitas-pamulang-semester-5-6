import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './BikeMonitoringTable.css';
import { 
  Search,
  Filter,
  ChevronDown,
  Download,
  FileText,
  FileSpreadsheet,
  Printer,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  SortAsc,
  SortDesc,
  Eye,
  MapPin,
  Battery,
  Bike,
  AlertTriangle,
  CheckCircle,
  Clock,
  Navigation,
  Zap,
  User,
  Settings,
  RefreshCw
} from 'lucide-solid';

interface BikeData {
  id: string;
  bikeCode: string;
  status: 'available' | 'in_use' | 'charging' | 'maintenance';
  batteryLevel: number;
  location: string;
  currentUser?: string;
  speed?: number;
  todayTrips: number;
  totalDistance: number;
  signalStrength: number;
  lastUpdate: Date;
}

interface Props {
  // Optional props for data source
}

interface SortConfig {
  key: keyof BikeData | null;
  direction: 'asc' | 'desc';
}

interface ColumnFilter {
  [key: string]: string;
}

export default function BikeMonitoringTable(props: Props) {
  const [searchText, setSearchText] = createSignal('');
  const [sortConfig, setSortConfig] = createSignal<SortConfig>({ key: null, direction: 'asc' });
  const [columnFilters, setColumnFilters] = createSignal<ColumnFilter>({});
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [showFilters, setShowFilters] = createSignal(false);
  const [showExportMenu, setShowExportMenu] = createSignal(false);
  const [selectedRows, setSelectedRows] = createSignal<string[]>([]);
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);
  const [autoRefresh, setAutoRefresh] = createSignal(true);
  const [lastUpdate, setLastUpdate] = createSignal(new Date());

  // Mock data - in real app, this would come from WebSocket or API
  const [bikes, setBikes] = createSignal<BikeData[]>([
    {
      id: '1',
      bikeCode: 'UB-001',
      status: 'in_use',
      batteryLevel: 78,
      location: 'Menuju Perpustakaan',
      currentUser: 'Ahmad Fadhil (FIK)',
      speed: 15,
      todayTrips: 3,
      totalDistance: 24.5,
      signalStrength: 85,
      lastUpdate: new Date()
    },
    {
      id: '2',
      bikeCode: 'UB-002',
      status: 'available',
      batteryLevel: 95,
      location: 'Stasiun Masjid Campus',
      todayTrips: 5,
      totalDistance: 67.2,
      signalStrength: 92,
      lastUpdate: new Date()
    },
    {
      id: '3',
      bikeCode: 'UB-003',
      status: 'charging',
      batteryLevel: 45,
      location: 'Stasiun FIK',
      todayTrips: 2,
      totalDistance: 15.8,
      signalStrength: 78,
      lastUpdate: new Date()
    }
  ]);

  // Auto refresh simulation
  let refreshInterval: any;

  onMount(() => {
    // Resize listener
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    // Auto refresh every 5 seconds
    if (autoRefresh()) {
      refreshInterval = setInterval(() => {
        // Simulate real-time updates
        setBikes((prev: BikeData[]) => prev.map((bike: BikeData) => ({
          ...bike,
          batteryLevel: Math.max(0, Math.min(100, bike.batteryLevel + (Math.random() - 0.5) * 2)),
          lastUpdate: new Date(),
          ...(bike.status === 'in_use' && {
            speed: Math.max(0, Math.min(25, (bike.speed || 0) + (Math.random() - 0.5) * 3))
          })
        })));
        setLastUpdate(new Date());
      }, 5000);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(refreshInterval);
    };
  });

  // Filter and sort data
  const filteredAndSortedData = () => {
    let data = [...bikes()];

    // Apply search filter
    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter(item => 
        item.bikeCode.toLowerCase().includes(search) ||
        item.location.toLowerCase().includes(search) ||
        item.status.toLowerCase().includes(search) ||
        (item.currentUser && item.currentUser.toLowerCase().includes(search))
      );
    }

    // Apply column filters
    const filters = columnFilters();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        const filterValue = filters[key].toLowerCase();
        data = data.filter(item => {
          const value = item[key as keyof BikeData];
          return String(value).toLowerCase().includes(filterValue);
        });
      }
    });

    // Apply sorting
    const sort = sortConfig();
    if (sort.key) {
      data.sort((a, b) => {
        const aVal = a[sort.key!];
        const bVal = b[sort.key!];
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sort.direction === 'asc' ? aVal - bVal : bVal - aVal;
        }
        
        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        
        if (sort.direction === 'asc') {
          return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
        } else {
          return aStr > bStr ? -1 : aStr < bStr ? 1 : 0;
        }
      });
    }

    return data;
  };

  // Paginated data
  const paginatedData = () => {
    const data = filteredAndSortedData();
    const start = (currentPage() - 1) * itemsPerPage();
    const end = start + itemsPerPage();
    return data.slice(start, end);
  };

  // Pagination info
  const paginationInfo = () => {
    const total = filteredAndSortedData().length;
    const start = (currentPage() - 1) * itemsPerPage() + 1;
    const end = Math.min(currentPage() * itemsPerPage(), total);
    const totalPages = Math.ceil(total / itemsPerPage());
    
    return { total, start, end, totalPages };
  };

  // Get status info
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'available':
        return { 
          text: 'Tersedia', 
          color: 'bg-green-100 text-green-800 border-green-200', 
          icon: CheckCircle 
        };
      case 'in_use':
        return { 
          text: 'Sedang Digunakan', 
          color: 'bg-blue-100 text-blue-800 border-blue-200', 
          icon: Navigation 
        };
      case 'charging':
        return { 
          text: 'Charging', 
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
          icon: Zap 
        };
      case 'maintenance':
        return { 
          text: 'Maintenance', 
          color: 'bg-orange-100 text-orange-800 border-orange-200', 
          icon: Settings 
        };
      default:
        return { 
          text: 'Unknown', 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: AlertTriangle 
        };
    }
  };

  // Get battery color
  const getBatteryColor = (level: number) => {
    if (level > 60) return 'text-green-600';
    if (level > 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Get condition info
  const getConditionInfo = (condition: string) => {
    switch (condition) {
      case 'excellent':
        return { text: 'Sangat Baik', color: 'bg-green-100 text-green-800' };
      case 'good':
        return { text: 'Baik', color: 'bg-blue-100 text-blue-800' };
      case 'fair':
        return { text: 'Cukup', color: 'bg-yellow-100 text-yellow-800' };
      case 'poor':
        return { text: 'Buruk', color: 'bg-red-100 text-red-800' };
      default:
        return { text: 'Unknown', color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;
    return `${Math.floor(hours / 24)} hari lalu`;
  };

  // Mobile card component
  const MobileCard = (props: { bike: BikeData }) => {
    const statusInfo = getStatusInfo(props.bike.status);
    const conditionInfo = getConditionInfo(props.bike.status);
    
    return (
      <div class="mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center space-x-2">
              <Bike class="w-5 h-5 text-blue-600" />
              <span>{props.bike.bikeCode}</span>
            </h3>
            <div class="flex items-center space-x-2 mb-3">
              <span class={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium border ${statusInfo.color}`}>
                <statusInfo.icon class="w-3 h-3" />
                <span>{statusInfo.text}</span>
              </span>
              <span class={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${conditionInfo.color}`}>
                {conditionInfo.text}
              </span>
            </div>
            <div class="flex items-center space-x-2 text-sm text-gray-600 mb-3">
              <MapPin class="w-4 h-4" />
              <span>{props.bike.location}</span>
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Baterai</span>
              <div class="flex items-center space-x-2 mt-1">
                <Battery class={`w-4 h-4 ${getBatteryColor(props.bike.batteryLevel)}`} />
                <span class={`text-lg font-bold ${getBatteryColor(props.bike.batteryLevel)}`}>
                  {props.bike.batteryLevel}%
                </span>
              </div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Perjalanan Hari Ini</span>
              <div class="text-lg font-bold text-gray-900">{props.bike.todayTrips}</div>
            </div>
            
            {props.bike.currentUser && (
              <div>
                <span class="text-xs text-gray-500 uppercase tracking-wide">Pengguna</span>
                <div class="text-sm text-blue-600 font-medium">{props.bike.currentUser}</div>
              </div>
            )}
          </div>
          
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Total Jarak</span>
              <div class="text-lg font-bold text-gray-900">{props.bike.totalDistance.toFixed(1)} km</div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Sinyal</span>
              <div class="text-lg font-bold text-gray-900">{props.bike.signalStrength}%</div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Update Terakhir</span>
              <div class="text-sm text-gray-600">{formatTimeAgo(props.bike.lastUpdate)}</div>
            </div>
          </div>
        </div>
        
        {props.bike.status === 'in_use' && props.bike.speed && (
          <div class="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div class="flex items-center space-x-2">
              <Navigation class="w-4 h-4 text-blue-600" />
              <span class="text-sm font-medium text-blue-800">
                Kecepatan saat ini: {props.bike.speed.toFixed(1)} km/h
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div class="w-full bike-monitoring-table">
      {/* Table Controls */}
      <div class="mb-4 space-y-3">
        {/* Search and Actions Row */}
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-4">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari sepeda..."
              value={searchText()}
              onInput={(e) => setSearchText(e.target.value)}
              class="search-input pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-white text-sm transition-all duration-200"
            />
          </div>
          
          <div class="flex items-center gap-2">
            <button
              onClick={() => setAutoRefresh(!autoRefresh())}
              class={`flex items-center space-x-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                autoRefresh() 
                  ? 'bg-green-50 border-green-300 text-green-700' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <RefreshCw class={`w-4 h-4 ${autoRefresh() ? 'animate-spin' : ''}`} />
              <span>Auto Refresh</span>
            </button>
            
            <button
              onClick={() => setShowFilters(!showFilters())}
              class={`filter-button flex items-center space-x-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                showFilters() 
                  ? 'bg-blue-50 border-blue-300 text-blue-700' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter class="w-4 h-4" />
              <span>Filter</span>
            </button>
            
            <div class="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu())}
                class="flex items-center space-x-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-200"
              >
                <Download class="w-4 h-4" />
                <span>Export</span>
                <ChevronDown class="w-3 h-3" />
              </button>
              
              <Show when={showExportMenu()}>
                <div class="export-dropdown absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                    <FileSpreadsheet class="w-4 h-4" />
                    <span>CSV</span>
                  </button>
                  <button class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                    <FileText class="w-4 h-4" />
                    <span>JSON</span>
                  </button>
                </div>
              </Show>
            </div>
          </div>
        </div>

        {/* Filters Row */}
        <Show when={showFilters()}>
          <div class="filter-panel bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-medium text-gray-700">Filter Kolom</h3>
              <button
                onClick={() => {
                  setColumnFilters({});
                  setSearchText('');
                  setCurrentPage(1);
                }}
                class="flex items-center space-x-1 text-xs text-red-600 hover:text-red-700"
              >
                <X class="w-3 h-3" />
                <span>Hapus Semua</span>
              </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().status || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, status: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Lokasi</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().location || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, location: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Kondisi</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().condition || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, condition: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Kode Sepeda</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().bikeCode || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, bikeCode: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </Show>

        {/* Results Info */}
        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} sepeda
            <span class="ml-2 text-green-600">
              (Update terakhir: {lastUpdate().toLocaleTimeString('id-ID')})
            </span>
          </div>
          <div class="flex items-center space-x-2">
            <span class="text-xs">Tampilkan:</span>
            <select
              value={itemsPerPage()}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              class="border border-gray-300 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span class="text-xs">per halaman</span>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <Show when={isMobileView()}>
        <div class="space-y-4">
          <For each={paginatedData()}>
            {(bike) => <MobileCard bike={bike} />}
          </For>
        </div>
      </Show>

      {/* Desktop Table View */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">Monitoring Sepeda Real-time</h3>
            <p class="text-sm text-gray-500">Total {bikes().length} sepeda dalam sistem</p>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sepeda</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Baterai</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lokasi</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pengguna</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <For each={paginatedData()}>
                  {(bike) => (
                    <tr class="hover:bg-gray-50">
                      <td class="px-4 py-3">
                        <div class="flex items-center">
                          <Bike class="w-5 h-5 text-blue-600 mr-2" />
                          <span class="font-medium text-gray-900">{bike.bikeCode}</span>
                        </div>
                      </td>
                      <td class="px-4 py-3">
                        <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusInfo(bike.status).color}`}>
                          {getStatusInfo(bike.status).text}
                        </span>
                        {bike.speed && (
                          <div class="text-xs text-gray-500 mt-1">
                            <Navigation class="w-3 h-3 inline mr-1" />
                            {bike.speed} km/h
                          </div>
                        )}
                      </td>
                      <td class="px-4 py-3">
                        <div class="flex items-center">
                          <Battery class={`w-4 h-4 mr-1 ${getBatteryColor(bike.batteryLevel)}`} />
                          <span class={`font-medium ${getBatteryColor(bike.batteryLevel)}`}>
                            {bike.batteryLevel}%
                          </span>
                        </div>
                      </td>
                      <td class="px-4 py-3">
                        <div class="flex items-center">
                          <MapPin class="w-4 h-4 text-gray-400 mr-1" />
                          <span class="text-sm text-gray-900">{bike.location}</span>
                        </div>
                      </td>
                      <td class="px-4 py-3">
                        {bike.currentUser ? (
                          <div class="flex items-center">
                            <User class="w-4 h-4 text-blue-600 mr-1" />
                            <span class="text-sm text-blue-600">{bike.currentUser}</span>
                          </div>
                        ) : (
                          <span class="text-sm text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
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
              onClick={() => setCurrentPage(1)}
              disabled={currentPage() === 1}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronsLeft class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage() - 1))}
              disabled={currentPage() === 1}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            
            <div class="flex items-center space-x-1">
              <For each={(() => {
                const totalPages = paginationInfo().totalPages;
                const current = currentPage();
                const pages: (number | string)[] = [];
                
                // Show first page
                if (current > 3) {
                  pages.push(1);
                  if (current > 4) pages.push('...');
                }
                
                // Show pages around current
                for (let i = Math.max(1, current - 2); i <= Math.min(totalPages, current + 2); i++) {
                  pages.push(i);
                }
                
                // Show last page
                if (current < totalPages - 2) {
                  if (current < totalPages - 3) pages.push('...');
                  pages.push(totalPages);
                }
                
                return pages;
              })()}>
                {(page, index) => (
                  page === '...' ? (
                    <span class="px-2 py-1 text-gray-500 text-sm">...</span>
                  ) : (
                    <button
                      onClick={() => setCurrentPage(page as number)}
                      class={`pagination-button px-2.5 py-1.5 rounded text-sm font-medium transition-colors duration-200 ${
                        page === currentPage()
                          ? 'active bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </For>
            </div>
            
            <button
              onClick={() => setCurrentPage(Math.min(paginationInfo().totalPages, currentPage() + 1))}
              disabled={currentPage() === paginationInfo().totalPages}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(paginationInfo().totalPages)}
              disabled={currentPage() === paginationInfo().totalPages}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronsRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </Show>

      {/* No Data State */}
      <Show when={filteredAndSortedData().length === 0}>
        <div class="no-data-state text-center py-12">
          <div class="no-data-icon w-16 h-16 mx-auto mb-4 text-gray-300">
            <Bike class="w-full h-full" />
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada sepeda ditemukan</h3>
          <p class="text-gray-500 mb-4">Coba sesuaikan kriteria pencarian atau filter Anda</p>
          <button
            onClick={() => {
              setColumnFilters({});
              setSearchText('');
              setCurrentPage(1);
            }}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Hapus Filter
          </button>
        </div>
      </Show>
    </div>
  );
} 