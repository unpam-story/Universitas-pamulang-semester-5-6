import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './StationTable.css';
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
  Edit,
  Settings,
  MoreHorizontal,
  MapPin,
  Bike,
  Battery,
  Wrench,
  CheckCircle,
  AlertTriangle,
  Users,
  Activity,
  Signal,
  Sun,
  CloudRain,
  Thermometer,
  Gauge,
  Clock,
  Building,
  Target
} from 'lucide-solid';

interface StationData {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  totalSlots: number;
  availableSlots: number;
  bikesAvailable: number;
  bikesInUse: number;
  bikesMaintenance: number;
  status: 'active' | 'maintenance' | 'offline' | 'full' | 'empty';
  batteryLevel: number;
  lastMaintenance: Date;
  dailyUsage: number;
  weeklyUsage: number;
  popularity: number;
  efficiency: number;
  weatherCondition: string;
  temperature: number;
  connectivity: 'excellent' | 'good' | 'poor' | 'offline';
}

interface Props {
  stationType?: string;
  viewMode?: string;
}

interface SortConfig {
  key: keyof StationData | null;
  direction: 'asc' | 'desc';
}

interface ColumnFilter {
  [key: string]: string;
}

export default function StationTable(props: Props) {
  const [searchText, setSearchText] = createSignal('');
  const [sortConfig, setSortConfig] = createSignal<SortConfig>({ key: null, direction: 'asc' });
  const [columnFilters, setColumnFilters] = createSignal<ColumnFilter>({});
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [showFilters, setShowFilters] = createSignal(false);
  const [showExportMenu, setShowExportMenu] = createSignal(false);
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);

  // Mock station data
  const [stationsData] = createSignal<StationData[]>([
    {
      id: 'ST001',
      name: 'Stasiun Masjid Darul Hikmah',
      location: 'Depan Masjid Pusat Unpam',
      coordinates: { lat: -6.3155, lng: 106.7286 },
      totalSlots: 12,
      availableSlots: 4,
      bikesAvailable: 8,
      bikesInUse: 6,
      bikesMaintenance: 0,
      status: 'active',
      batteryLevel: 85,
      lastMaintenance: new Date('2024-01-10'),
      dailyUsage: 89,
      weeklyUsage: 567,
      popularity: 94,
      efficiency: 91,
      weatherCondition: 'sunny',
      temperature: 32,
      connectivity: 'excellent'
    },
    {
      id: 'ST002',
      name: 'Stasiun FIK Building',
      location: 'Gedung Fakultas Ilmu Komputer',
      coordinates: { lat: -6.3145, lng: 106.7295 },
      totalSlots: 15,
      availableSlots: 2,
      bikesAvailable: 13,
      bikesInUse: 8,
      bikesMaintenance: 1,
      status: 'active',
      batteryLevel: 92,
      lastMaintenance: new Date('2024-01-08'),
      dailyUsage: 124,
      weeklyUsage: 789,
      popularity: 98,
      efficiency: 96,
      weatherCondition: 'cloudy',
      temperature: 30,
      connectivity: 'excellent'
    },
    {
      id: 'ST003',
      name: 'Stasiun Perpustakaan Pusat',
      location: 'Gedung Perpustakaan Unpam',
      coordinates: { lat: -6.3165, lng: 106.7275 },
      totalSlots: 10,
      availableSlots: 7,
      bikesAvailable: 3,
      bikesInUse: 2,
      bikesMaintenance: 1,
      status: 'active',
      batteryLevel: 67,
      lastMaintenance: new Date('2024-01-12'),
      dailyUsage: 45,
      weeklyUsage: 298,
      popularity: 67,
      efficiency: 73,
      weatherCondition: 'sunny',
      temperature: 31,
      connectivity: 'good'
    },
    {
      id: 'ST004',
      name: 'Stasiun FITK Building',
      location: 'Fakultas Ilmu Tarbiyah dan Keguruan',
      coordinates: { lat: -6.3175, lng: 106.7305 },
      totalSlots: 8,
      availableSlots: 0,
      bikesAvailable: 8,
      bikesInUse: 5,
      bikesMaintenance: 0,
      status: 'full',
      batteryLevel: 78,
      lastMaintenance: new Date('2024-01-11'),
      dailyUsage: 67,
      weeklyUsage: 423,
      popularity: 85,
      efficiency: 88,
      weatherCondition: 'sunny',
      temperature: 32,
      connectivity: 'excellent'
    },
    {
      id: 'ST005',
      name: 'Stasiun Gerbang Utama',
      location: 'Pintu Masuk Utama Unpam',
      coordinates: { lat: -6.3185, lng: 106.7265 },
      totalSlots: 20,
      availableSlots: 12,
      bikesAvailable: 8,
      bikesInUse: 3,
      bikesMaintenance: 2,
      status: 'maintenance',
      batteryLevel: 45,
      lastMaintenance: new Date('2024-01-14'),
      dailyUsage: 156,
      weeklyUsage: 1034,
      popularity: 89,
      efficiency: 82,
      weatherCondition: 'sunny',
      temperature: 33,
      connectivity: 'good'
    }
  ]);

  onMount(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });

  // Filter and sort data
  const filteredAndSortedData = () => {
    let data = [...stationsData()];

    // Apply search filter
    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter(station => 
        station.name.toLowerCase().includes(search) ||
        station.location.toLowerCase().includes(search) ||
        station.id.toLowerCase().includes(search) ||
        station.status.toLowerCase().includes(search)
      );
    }

    // Apply column filters
    const filters = columnFilters();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        const filterValue = filters[key].toLowerCase();
        data = data.filter(station => {
          const value = station[key as keyof StationData];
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
      case 'active':
        return { text: 'Aktif', color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle };
      case 'maintenance':
        return { text: 'Maintenance', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Wrench };
      case 'offline':
        return { text: 'Offline', color: 'bg-red-100 text-red-800 border-red-200', icon: AlertTriangle };
      case 'full':
        return { text: 'Penuh', color: 'bg-blue-100 text-blue-800 border-blue-200', icon: Users };
      case 'empty':
        return { text: 'Kosong', color: 'bg-gray-100 text-gray-800 border-gray-200', icon: AlertTriangle };
      default:
        return { text: 'Unknown', color: 'bg-gray-100 text-gray-800 border-gray-200', icon: AlertTriangle };
    }
  };

  const getConnectivityInfo = (connectivity: string) => {
    switch (connectivity) {
      case 'excellent':
        return { text: 'Excellent', color: 'text-green-600', bars: 4 };
      case 'good':
        return { text: 'Good', color: 'text-blue-600', bars: 3 };
      case 'poor':
        return { text: 'Poor', color: 'text-yellow-600', bars: 2 };
      case 'offline':
        return { text: 'Offline', color: 'text-red-600', bars: 0 };
      default:
        return { text: 'Unknown', color: 'text-gray-600', bars: 1 };
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return Sun;
      case 'cloudy':
      case 'rainy':
        return CloudRain;
      default:
        return Sun;
    }
  };

  // Handle sorting
  const handleSort = (key: keyof StationData) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Mobile card component
  const MobileCard = (props: { station: StationData }) => {
    const statusInfo = getStatusInfo(props.station.status);
    const connectivityInfo = getConnectivityInfo(props.station.connectivity);
    const WeatherIcon = getWeatherIcon(props.station.weatherCondition);
    const utilizationRate = Math.round((props.station.bikesInUse / props.station.totalSlots) * 100);
    
    return (
      <div class="station-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center space-x-2">
              <MapPin class="w-5 h-5 text-blue-600" />
              <span>{props.station.name}</span>
            </h3>
            <div class="flex items-center space-x-2 mb-3">
              <span class={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium border ${statusInfo.color}`}>
                <statusInfo.icon class="w-3 h-3" />
                <span>{statusInfo.text}</span>
              </span>
              <span class={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${connectivityInfo.color}`}>
                <Signal class="w-3 h-3 mr-1" />
                {connectivityInfo.text}
              </span>
            </div>
            <div class="text-sm text-gray-600 mb-3">
              <Building class="w-4 h-4 inline mr-1" />
              {props.station.location}
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Sepeda Tersedia</span>
              <div class="text-lg font-bold text-gray-900">{props.station.bikesAvailable}/{props.station.totalSlots}</div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Level Baterai</span>
              <div class="flex items-center space-x-2">
                <div class="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    class={`h-2 rounded-full transition-all duration-500 ${
                      props.station.batteryLevel > 70 ? 'bg-green-500' :
                      props.station.batteryLevel > 30 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${props.station.batteryLevel}%` }}
                  ></div>
                </div>
                <span class="text-sm font-medium text-gray-700">{props.station.batteryLevel}%</span>
              </div>
            </div>
          </div>
          
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Usage Harian</span>
              <div class="text-lg font-bold text-gray-900">{props.station.dailyUsage}</div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Cuaca</span>
              <div class="flex items-center space-x-1">
                <WeatherIcon class="w-4 h-4 text-orange-500" />
                <span class="text-sm font-medium text-gray-700">{props.station.temperature}°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Utilization Bar */}
        <div class="mt-4">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs text-gray-500 uppercase tracking-wide">Tingkat Utilisasi</span>
            <span class="text-xs font-medium text-gray-700">{utilizationRate}%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div 
              class={`h-2 rounded-full transition-all duration-500 ${
                utilizationRate > 80 ? 'bg-red-500' :
                utilizationRate > 60 ? 'bg-yellow-500' :
                'bg-green-500'
              }`}
              style={{ width: `${utilizationRate}%` }}
            ></div>
          </div>
        </div>
        
        <div class="mt-4 flex items-center space-x-2">
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600 transition-colors">
            <Eye class="w-3 h-3" />
            <span>Detail</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-xs hover:bg-emerald-600 transition-colors">
            <Settings class="w-3 h-3" />
            <span>Kelola</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs hover:bg-amber-600 transition-colors">
            <Wrench class="w-3 h-3" />
            <span>Maintenance</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div class="w-full station-table">
      {/* Table Controls */}
      <div class="mb-4 space-y-3">
        {/* Search and Actions Row */}
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-4">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari stasiun..."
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

        {/* Filters Row */}
        <Show when={showFilters()}>
          <div class="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-medium text-gray-700">Filter Stasiun</h3>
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
                  class="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Lokasi</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().location || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, location: e.target.value }))}
                  class="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Konektivitas</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().connectivity || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, connectivity: e.target.value }))}
                  class="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </Show>

        {/* Results Info */}
        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} stasiun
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
            {(station) => <MobileCard station={station} />}
          </For>
        </div>
      </Show>

      {/* Desktop Table View */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">
              Data Stasiun - {props.stationType === 'overview' ? 'Overview' :
                              props.stationType === 'bikes' ? 'Fleet Management' :
                              props.stationType === 'maintenance' ? 'Maintenance' : 'Stasiun'}
            </h3>
            <p class="text-sm text-gray-500">
              Total {filteredAndSortedData().length} stasiun | View: {props.viewMode || 'List'}
            </p>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('name')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Stasiun</span>
                      <Show when={sortConfig().key === 'name'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kapasitas</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('batteryLevel')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Baterai</span>
                      <Show when={sortConfig().key === 'batteryLevel'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('dailyUsage')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Usage</span>
                      <Show when={sortConfig().key === 'dailyUsage'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Konektivitas</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <For each={paginatedData()}>
                  {(station) => {
                    const statusInfo = getStatusInfo(station.status);
                    const connectivityInfo = getConnectivityInfo(station.connectivity);
                    const WeatherIcon = getWeatherIcon(station.weatherCondition);
                    const utilizationRate = Math.round((station.bikesInUse / station.totalSlots) * 100);
                    
                    return (
                      <tr class="hover:bg-gray-50">
                        <td class="px-4 py-3">
                          <div class="flex items-center">
                            <MapPin class="w-5 h-5 text-blue-600 mr-2" />
                            <div>
                              <div class="font-medium text-gray-900">{station.name}</div>
                              <div class="text-sm text-gray-500">{station.location}</div>
                              <div class="text-xs text-gray-400">{station.id}</div>
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <span class={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-md border ${statusInfo.color}`}>
                            <statusInfo.icon class="w-3 h-3 mr-1" />
                            {statusInfo.text}
                          </span>
                          <div class="mt-1 flex items-center text-xs text-gray-500">
                            <WeatherIcon class="w-3 h-3 mr-1" />
                            {station.temperature}°C
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <Bike class="w-4 h-4 text-emerald-600" />
                            <span class="text-sm font-medium text-gray-900">
                              {station.bikesAvailable}/{station.totalSlots}
                            </span>
                          </div>
                          <div class="text-xs text-gray-500 mt-1">
                            Tersedia: {station.availableSlots} slot
                          </div>
                          <div class="w-full bg-gray-200 rounded-full h-1 mt-1">
                            <div 
                              class={`h-1 rounded-full transition-all duration-500 ${
                                utilizationRate > 80 ? 'bg-red-500' :
                                utilizationRate > 60 ? 'bg-yellow-500' :
                                'bg-green-500'
                              }`}
                              style={{ width: `${utilizationRate}%` }}
                            ></div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <Battery class="w-4 h-4 text-blue-600" />
                            <div class="flex-1">
                              <div class="flex items-center justify-between">
                                <span class="text-sm font-medium text-gray-900">{station.batteryLevel}%</span>
                              </div>
                              <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  class={`h-2 rounded-full transition-all duration-500 ${
                                    station.batteryLevel > 70 ? 'bg-green-500' :
                                    station.batteryLevel > 30 ? 'bg-yellow-500' :
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${station.batteryLevel}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-1">
                            <Activity class="w-4 h-4 text-purple-600" />
                            <div>
                              <div class="text-sm font-medium text-gray-900">{station.dailyUsage}</div>
                              <div class="text-xs text-gray-500">hari ini</div>
                            </div>
                          </div>
                          <div class="flex items-center space-x-1 mt-1">
                            <Target class="w-3 h-3 text-emerald-600" />
                            <span class="text-xs text-emerald-600">{station.efficiency}% efisiensi</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-1">
                            <Signal class={`w-4 h-4 ${connectivityInfo.color}`} />
                            <span class={`text-sm font-medium ${connectivityInfo.color}`}>
                              {connectivityInfo.text}
                            </span>
                          </div>
                          <div class="flex items-center space-x-0.5 mt-1">
                            <For each={Array.from({ length: 4 }, (_, i) => i)}>
                              {(bar) => (
                                <div 
                                  class={`w-1 h-2 rounded-sm ${
                                    bar < connectivityInfo.bars ? connectivityInfo.color.replace('text-', 'bg-') : 'bg-gray-300'
                                  }`}
                                ></div>
                              )}
                            </For>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                              <Eye class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                              <Settings class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded">
                              <Wrench class="w-4 h-4" />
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
          <MapPin class="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada stasiun ditemukan</h3>
          <p class="text-gray-500 mb-4">Coba sesuaikan kriteria pencarian atau filter Anda</p>
          <button
            onClick={() => {
              setColumnFilters({});
              setSearchText('');
              setCurrentPage(1);
            }}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Hapus Filter
          </button>
        </div>
      </Show>
    </div>
  );
}