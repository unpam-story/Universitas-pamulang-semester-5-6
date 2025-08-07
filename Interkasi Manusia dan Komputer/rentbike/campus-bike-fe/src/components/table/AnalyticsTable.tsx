import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './AnalyticsTable.css';
import { 
  Search,
  Filter,
  ChevronDown,
  Download,
  FileText,
  FileSpreadsheet,
  ChevronLeft, 
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  SortAsc,
  SortDesc,
  Eye,
  MoreHorizontal,
  BarChart3,
  Users,
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  MapPin,
  Gauge,
  Zap,
  Target,
  Calendar,
  User,
  ArrowUp,
  ArrowDown,
  Building,
  School,
  Route,
  Battery,
  Signal
} from 'lucide-solid';

interface AnalyticsData {
  id: string;
  timestamp: Date;
  metric: string;
  value: number;
  category: string;
  location?: string;
  userType?: string;
  trend: 'up' | 'down' | 'stable';
  efficiency?: number;
  details: any;
}

interface Props {
  analyticsType?: string;
  period?: string;
}

interface SortConfig {
  key: keyof AnalyticsData | null;
  direction: 'asc' | 'desc';
}

export default function AnalyticsTable(props: Props) {
  const [searchText, setSearchText] = createSignal('');
  const [sortConfig, setSortConfig] = createSignal<SortConfig>({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [showFilters, setShowFilters] = createSignal(false);
  const [showExportMenu, setShowExportMenu] = createSignal(false);
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);

  // Mock data based on analytics type
  const generateMockData = (type: string): any[] => {
    const baseData = {
      overview: [
        { id: '1', timestamp: new Date(), metric: 'Total Rides', value: 2847, category: 'usage', trend: 'up' as const, efficiency: 94 },
        { id: '2', timestamp: new Date(), metric: 'Active Users', value: 1523, category: 'users', trend: 'up' as const, efficiency: 89 },
        { id: '3', timestamp: new Date(), metric: 'Revenue', value: 1200000, category: 'financial', trend: 'down' as const, efficiency: 85 }
      ],
      behavior: [
        { id: '1', timestamp: new Date(), metric: 'Avg Trip Duration', value: 23, category: 'behavior', userType: 'student', trend: 'up' as const },
        { id: '2', timestamp: new Date(), metric: 'Peak Usage Hour', value: 13, category: 'behavior', userType: 'faculty', trend: 'stable' as const },
        { id: '3', timestamp: new Date(), metric: 'Route Efficiency', value: 87, category: 'behavior', location: 'FIK-Masjid', trend: 'up' as const }
      ],
      performance: [
        { id: '1', timestamp: new Date(), metric: 'System Uptime', value: 99.7, category: 'performance', trend: 'up' as const },
        { id: '2', timestamp: new Date(), metric: 'API Response Time', value: 120, category: 'performance', trend: 'down' as const },
        { id: '3', timestamp: new Date(), metric: 'Error Rate', value: 0.3, category: 'performance', trend: 'down' as const }
      ]
    };

    return baseData[type as keyof typeof baseData] || baseData.overview;
  };

  const [analyticsData] = createSignal<AnalyticsData[]>(
    generateMockData(props.analyticsType || 'overview').map(item => ({
      ...item,
      details: { description: `Detailed information for ${item.metric}` }
    }))
  );

  onMount(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });

  const filteredAndSortedData = () => {
    let data = [...analyticsData()];

    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter(item => 
        item.metric.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        (item.location && item.location.toLowerCase().includes(search))
      );
    }

    const sort = sortConfig();
    if (sort.key) {
      data.sort((a, b) => {
        const aVal = a[sort.key!];
        const bVal = b[sort.key!];
        
        if (aVal instanceof Date && bVal instanceof Date) {
          return sort.direction === 'asc' ? aVal.getTime() - bVal.getTime() : bVal.getTime() - aVal.getTime();
        }
        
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

  const paginatedData = () => {
    const data = filteredAndSortedData();
    const start = (currentPage() - 1) * itemsPerPage();
    const end = start + itemsPerPage();
    return data.slice(start, end);
  };

  const paginationInfo = () => {
    const total = filteredAndSortedData().length;
    const start = (currentPage() - 1) * itemsPerPage() + 1;
    const end = Math.min(currentPage() * itemsPerPage(), total);
    const totalPages = Math.ceil(total / itemsPerPage());
    
    return { total, start, end, totalPages };
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return ArrowUp;
      case 'down': return ArrowDown;
      default: return () => <div class="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const formatValue = (value: number, metric: string) => {
    if (metric.includes('Revenue') || metric.includes('Cost')) {
      return `Rp ${(value / 1000000).toFixed(1)}M`;
    }
    if (metric.includes('Percentage') || metric.includes('Rate') || metric.includes('Uptime')) {
      return `${value}%`;
    }
    if (metric.includes('Duration') || metric.includes('Time')) {
      return `${value} menit`;
    }
    return value.toLocaleString();
  };

  const handleSort = (key: keyof AnalyticsData) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const MobileCard = (props: { data: AnalyticsData }) => {
    const TrendIcon = getTrendIcon(props.data.trend);
    
    return (
      <div class="analytics-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center space-x-2">
              <BarChart3 class="w-5 h-5 text-blue-600" />
              <span>{props.data.metric}</span>
            </h3>
            <div class="flex items-center space-x-2 mb-3">
              <span class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                {props.data.category}
              </span>
              <span class={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getTrendColor(props.data.trend)}`}>
                <TrendIcon class="w-3 h-3 mr-1" />
                {props.data.trend}
              </span>
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Nilai</span>
              <div class="text-2xl font-bold text-gray-900">{formatValue(props.data.value, props.data.metric)}</div>
            </div>
            {props.data.efficiency && (
              <div>
                <span class="text-xs text-gray-500 uppercase tracking-wide">Efisiensi</span>
                <div class="text-lg font-semibold text-emerald-600">{props.data.efficiency}%</div>
              </div>
            )}
          </div>
          
          <div class="space-y-2">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Waktu</span>
              <div class="text-sm text-gray-600">{props.data.timestamp.toLocaleTimeString('id-ID')}</div>
            </div>
            {props.data.location && (
              <div>
                <span class="text-xs text-gray-500 uppercase tracking-wide">Lokasi</span>
                <div class="text-sm text-gray-600">{props.data.location}</div>
              </div>
            )}
          </div>
        </div>
        
        <div class="mt-4 flex items-center space-x-2">
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600 transition-colors">
            <Eye class="w-3 h-3" />
            <span>Detail</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-xs hover:bg-emerald-600 transition-colors">
            <Download class="w-3 h-3" />
            <span>Export</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div class="w-full analytics-table">
      {/* Controls */}
      <div class="mb-4 space-y-3">
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari analytics..."
              value={searchText()}
              onInput={(e) => setSearchText(e.target.value)}
              class="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-white text-sm"
            />
          </div>
          
          <div class="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters())}
              class={`flex items-center space-x-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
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
                class="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-all"
              >
                <Download class="w-4 h-4" />
                <span>Export</span>
                <ChevronDown class="w-3 h-3" />
              </button>
              
              <Show when={showExportMenu()}>
                <div class="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                    <FileSpreadsheet class="w-4 h-4" />
                    <span>Excel</span>
                  </button>
                  <button class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                    <FileText class="w-4 h-4" />
                    <span>PDF</span>
                  </button>
                </div>
              </Show>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} data analytics
          </div>
          <div class="flex items-center space-x-2">
            <span class="text-xs">Tampilkan:</span>
            <select
              value={itemsPerPage()}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              class="border border-gray-300 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-blue-500"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <Show when={isMobileView()}>
        <div class="space-y-4">
          <For each={paginatedData()}>
            {(data) => <MobileCard data={data} />}
          </For>
        </div>
      </Show>

      {/* Desktop Table View */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">
              Data Analytics - {props.analyticsType || 'Overview'}
            </h3>
            <p class="text-sm text-gray-500">
              Periode: {props.period || 'Hari ini'} | Total {filteredAndSortedData().length} entri
            </p>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('metric')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Metrik</span>
                      <Show when={sortConfig().key === 'metric'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('value')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Nilai</span>
                      <Show when={sortConfig().key === 'value'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kategori</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Efisiensi</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <For each={paginatedData()}>
                  {(data) => {
                    const TrendIcon = getTrendIcon(data.trend);
                    
                    return (
                      <tr class="hover:bg-gray-50">
                        <td class="px-4 py-3">
                          <div class="flex items-center">
                            <BarChart3 class="w-5 h-5 text-blue-600 mr-2" />
                            <div>
                              <div class="font-medium text-gray-900">{data.metric}</div>
                              {data.location && (
                                <div class="text-xs text-gray-500 flex items-center">
                                  <MapPin class="w-3 h-3 mr-1" />
                                  {data.location}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-lg font-bold text-gray-900">
                            {formatValue(data.value, data.metric)}
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <span class="inline-flex px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800">
                            {data.category}
                          </span>
                        </td>
                        <td class="px-4 py-3">
                          <div class={`flex items-center ${getTrendColor(data.trend)}`}>
                            <TrendIcon class="w-4 h-4 mr-1" />
                            <span class="text-sm font-medium capitalize">{data.trend}</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          {data.efficiency ? (
                            <div class="flex items-center">
                              <div class="w-full bg-gray-200 rounded-full h-2 mr-2">
                                <div 
                                  class="bg-emerald-500 h-2 rounded-full" 
                                  style={{ width: `${data.efficiency}%` }}
                                ></div>
                              </div>
                              <span class="text-sm font-medium text-emerald-600">
                                {data.efficiency}%
                              </span>
                            </div>
                          ) : (
                            <span class="text-gray-400">-</span>
                          )}
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">
                            {data.timestamp.toLocaleTimeString('id-ID')}
                          </div>
                          <div class="text-xs text-gray-500">
                            {data.timestamp.toLocaleDateString('id-ID')}
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                              <Eye class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                              <Download class="w-4 h-4" />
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
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsLeft class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage() - 1))}
              disabled={currentPage() === 1}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            
            <span class="px-3 py-1 text-sm text-gray-700">
              {currentPage()} / {paginationInfo().totalPages}
            </span>
            
            <button
              onClick={() => setCurrentPage(Math.min(paginationInfo().totalPages, currentPage() + 1))}
              disabled={currentPage() === paginationInfo().totalPages}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(paginationInfo().totalPages)}
              disabled={currentPage() === paginationInfo().totalPages}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </Show>

      {/* No Data State */}
      <Show when={filteredAndSortedData().length === 0}>
        <div class="text-center py-12">
          <BarChart3 class="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada data analytics ditemukan</h3>
          <p class="text-gray-500 mb-4">Coba sesuaikan kriteria pencarian Anda</p>
          <button
            onClick={() => {
              setSearchText('');
              setCurrentPage(1);
            }}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Reset Filter
          </button>
        </div>
      </Show>
    </div>
  );
} 