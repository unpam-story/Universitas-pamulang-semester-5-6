import { Component, createSignal, Show, For, onMount } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  // Navigation & UI
  ArrowLeft,
  Search,
  Filter,
  RefreshCw,
  
  // Map & Location
  MapPin,
  Navigation,
  Compass,
  Target,
  
  // Bike & Status
  Bike,
  Battery,
  Zap,
  Clock,
  
  // Actions
  QrCode,
  Phone,
  Bookmark,
  Share,
  
  // Status Icons
  CheckCircle,
  AlertCircle,
  Info,
  Leaf,
  
  // Sorting & Filters
  ArrowUpDown,
  ChevronDown,
  X
} from 'lucide-solid';
import BikeMapSimple from '../components/ui/BikeMapSimple';

interface BikeStation {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  distance: string;
  walkingTime: number; // minutes
  availableBikes: number;
  totalSpots: number;
  batteryLevels: number[];
  amenities: string[];
  isActive: boolean;
  lastUpdate: string;
}

interface FilterOptions {
  sortBy: 'distance' | 'availability' | 'battery';
  showOnlyAvailable: boolean;
  minBattery: number;
  maxDistance: number; // meters
}

const BikeFinder: Component = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = createSignal('');
  const [showFilters, setShowFilters] = createSignal(false);
  const [selectedStation, setSelectedStation] = createSignal<BikeStation | null>(null);
  const [showStationDetail, setShowStationDetail] = createSignal(false);
  const [showMap, setShowMap] = createSignal(false);
  const [isRefreshing, setIsRefreshing] = createSignal(false);
  const [currentLocation, setCurrentLocation] = createSignal('Gedung FST');
  
  // Filter state
  const [filters, setFilters] = createSignal<FilterOptions>({
    sortBy: 'distance',
    showOnlyAvailable: true,
    minBattery: 50,
    maxDistance: 500
  });

  // Mock bike stations data
  const [bikeStations, setBikeStations] = createSignal<BikeStation[]>([
    {
      id: '1',
      name: 'Fakultas Sains & Teknologi',
      location: 'Gedung FST Lantai 1',
      coordinates: { lat: -6.292, lng: 106.818 },
      distance: '50m',
      walkingTime: 1,
      availableBikes: 8,
      totalSpots: 12,
      batteryLevels: [85, 92, 78, 88, 95, 67, 89, 91],
      amenities: ['Covered', 'CCTV', 'Lighting'],
      isActive: true,
      lastUpdate: '2 menit lalu'
    },
    {
      id: '2',
      name: 'Perpustakaan Pusat',
      location: 'Depan Gedung Perpustakaan',
      coordinates: { lat: -6.293, lng: 106.819 },
      distance: '120m',
      walkingTime: 2,
      availableBikes: 5,
      totalSpots: 10,
      batteryLevels: [76, 83, 91, 88, 79],
      amenities: ['Covered', 'CCTV'],
      isActive: true,
      lastUpdate: '1 menit lalu'
    },
    {
      id: '3',
      name: 'Masjid Al-Ghifari',
      location: 'Area Parkir Masjid',
      coordinates: { lat: -6.294, lng: 106.817 },
      distance: '200m',
      walkingTime: 3,
      availableBikes: 12,
      totalSpots: 15,
      batteryLevels: [89, 92, 85, 78, 94, 87, 91, 83, 96, 79, 88, 90],
      amenities: ['Covered', 'CCTV', 'Lighting', 'Prayer Area'],
      isActive: true,
      lastUpdate: '30 detik lalu'
    },
    {
      id: '4',
      name: 'Fakultas Ekonomi',
      location: 'Gedung FEB Lantai 1',
      coordinates: { lat: -6.295, lng: 106.820 },
      distance: '350m',
      walkingTime: 5,
      availableBikes: 3,
      totalSpots: 8,
      batteryLevels: [45, 67, 82],
      amenities: ['CCTV', 'Lighting'],
      isActive: true,
      lastUpdate: '5 menit lalu'
    },
    {
      id: '5',
      name: 'Rektorat',
      location: 'Gedung Rektorat',
      coordinates: { lat: -6.291, lng: 106.821 },
      distance: '400m',
      walkingTime: 6,
      availableBikes: 0,
      totalSpots: 6,
      batteryLevels: [],
      amenities: ['Covered', 'CCTV', 'Lighting', 'Guard'],
      isActive: false,
      lastUpdate: '10 menit lalu'
    }
  ]);

  onMount(() => {
    // Simulate getting current location
    setTimeout(() => {
      setCurrentLocation('Gedung FST');
    }, 1000);
  });

  const filteredStations = () => {
    let stations = bikeStations();

    // Filter by search query
    if (searchQuery()) {
      stations = stations.filter(station => 
        station.name.toLowerCase().includes(searchQuery().toLowerCase()) ||
        station.location.toLowerCase().includes(searchQuery().toLowerCase())
      );
    }

    // Apply filters
    const filterOptions = filters();
    
    if (filterOptions.showOnlyAvailable) {
      stations = stations.filter(station => station.availableBikes > 0);
    }

    if (filterOptions.minBattery > 0) {
      stations = stations.filter(station => {
        const avgBattery = station.batteryLevels.reduce((a, b) => a + b, 0) / station.batteryLevels.length;
        return avgBattery >= filterOptions.minBattery;
      });
    }

    if (filterOptions.maxDistance > 0) {
      stations = stations.filter(station => 
        parseInt(station.distance.replace(/\D/g, '')) <= filterOptions.maxDistance
      );
    }

    // Sort stations
    switch (filterOptions.sortBy) {
      case 'distance':
        stations.sort((a, b) => 
          parseInt(a.distance.replace(/\D/g, '')) - parseInt(b.distance.replace(/\D/g, ''))
        );
        break;
      case 'availability':
        stations.sort((a, b) => b.availableBikes - a.availableBikes);
        break;
      case 'battery':
        stations.sort((a, b) => {
          const avgA = a.batteryLevels.reduce((acc, val) => acc + val, 0) / a.batteryLevels.length || 0;
          const avgB = b.batteryLevels.reduce((acc, val) => acc + val, 0) / b.batteryLevels.length || 0;
          return avgB - avgA;
        });
        break;
    }

    return stations;
  };

  const refreshStations = () => {
    setIsRefreshing(true);
    
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
      // In real app, would fetch updated data
    }, 1500);
  };

  const navigateToStation = (station: BikeStation) => {
    setSelectedStation(station);
    setShowMap(true);
  };

  const reserveBike = (stationId: string) => {
    // In real app, would make reservation
    navigate(`/qr-scanner?station=${stationId}`);
  };

  const getBatteryColor = (level: number) => {
    if (level >= 80) return 'bg-emerald-500';
    if (level >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage >= 60) return 'text-emerald-400';
    if (percentage >= 30) return 'text-amber-400';
    return 'text-red-400';
  };

  const getAvgBattery = (levels: number[]) => {
    if (levels.length === 0) return 0;
    return Math.round(levels.reduce((a, b) => a + b, 0) / levels.length);
  };

  const getSortText = (sortBy: string) => {
    switch (sortBy) {
      case 'distance': return 'Jarak';
      case 'availability': return 'Ketersediaan';
      case 'battery': return 'Baterai';
      default: return 'Jarak';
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

      {/* Filters Modal */}
      <Show when={showFilters()}>
        <div style="margin-bottom: 105px;" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={() => setShowFilters(false)}>
          <div class="absolute bottom-0 left-0 right-0 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div class="bg-white/15 backdrop-blur-2xl rounded-t-2xl p-4 border-t border-white/30 shadow-2xl">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-white text-lg">Filter & Urutkan</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  class="p-2 bg-white/15 rounded-full hover:bg-white/25 transition-colors"
                >
                  <X size={16} class="text-white" />
                </button>
              </div>

              <div class="space-y-4">
                {/* Sort By */}
                <div>
                  <label class="block text-white font-semibold text-sm mb-2">Urutkan Berdasarkan</label>
                  <div class="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, sortBy: 'distance' }))}
                      class={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                        filters().sortBy === 'distance'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/15 text-white/80 hover:bg-white/25'
                      }`}
                    >
                      Jarak
                    </button>
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, sortBy: 'availability' }))}
                      class={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                        filters().sortBy === 'availability'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/15 text-white/80 hover:bg-white/25'
                      }`}
                    >
                      Ketersediaan
                    </button>
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, sortBy: 'battery' }))}
                      class={`py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                        filters().sortBy === 'battery'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/15 text-white/80 hover:bg-white/25'
                      }`}
                    >
                      Baterai
                    </button>
                  </div>
                </div>

                {/* Filters */}
                <div>
                  <label class="flex items-center space-x-2 mb-3">
                    <input
                      type="checkbox"
                      checked={filters().showOnlyAvailable}
                      onChange={(e) => setFilters(prev => ({ ...prev, showOnlyAvailable: e.target.checked }))}
                      class="w-4 h-4 text-blue-400 border border-white/30 rounded focus:ring-1 focus:ring-blue-400/30 bg-white/10"
                    />
                    <span class="text-white text-sm">Tampilkan hanya yang tersedia</span>
                  </label>

                  <div class="space-y-3">
                    <div>
                      <label class="block text-white text-sm mb-1">Baterai Minimum: {filters().minBattery}%</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="10"
                        value={filters().minBattery}
                        onChange={(e) => setFilters(prev => ({ ...prev, minBattery: parseInt(e.target.value) }))}
                        class="w-full h-2 bg-white/20 rounded-lg appearance-none slider"
                      />
                    </div>

                    <div>
                      <label class="block text-white text-sm mb-1">Jarak Maksimum: {filters().maxDistance}m</label>
                      <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        value={filters().maxDistance}
                        onChange={(e) => setFilters(prev => ({ ...prev, maxDistance: parseInt(e.target.value) }))}
                        class="w-full h-2 bg-white/20 rounded-lg appearance-none slider"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowFilters(false)}
                  class="w-full py-3 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105"
                >
                  Terapkan Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* BikeMap Modal */}
      <BikeMapSimple 
        isOpen={showMap()}
        onClose={() => setShowMap(false)}
        stations={bikeStations()}
        selectedStation={selectedStation()}
        onStationSelect={(station) => {
          setSelectedStation(station);
          setShowStationDetail(true);
          setShowMap(false);
        }}
      />

      {/* Station Detail Modal */}
      <Show when={showStationDetail() && selectedStation()}>
        <div style="margin-bottom: 105px;" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={() => setShowStationDetail(false)}>
          <div class="absolute bottom-0 left-0 right-0 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div class="bg-white/15 backdrop-blur-2xl rounded-t-2xl p-4 border-t border-white/30 shadow-2xl">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-white text-lg">{selectedStation()?.name}</h3>
                <button
                  onClick={() => setShowStationDetail(false)}
                  class="p-2 bg-white/15 rounded-full hover:bg-white/25 transition-colors"
                >
                  <X size={16} class="text-white" />
                </button>
              </div>

              <Show when={selectedStation()}>
                {(station) => (
                  <div class="space-y-4">
                    {/* Basic Info */}
                    <div class="grid grid-cols-2 gap-3">
                      <div class="bg-white/10 rounded-lg p-3">
                        <div class="flex items-center space-x-2 mb-1">
                          <Bike size={14} class="text-emerald-400" />
                          <span class="text-white/80 text-xs">Tersedia</span>
                        </div>
                        <p class="text-white font-bold text-lg">
                          {station().availableBikes}/{station().totalSpots}
                        </p>
                      </div>
                      
                      <div class="bg-white/10 rounded-lg p-3">
                        <div class="flex items-center space-x-2 mb-1">
                          <Navigation size={14} class="text-blue-400" />
                          <span class="text-white/80 text-xs">Jarak</span>
                        </div>
                        <p class="text-white font-bold text-lg">{station().distance}</p>
                      </div>
                    </div>

                    {/* Battery Levels */}
                    <div>
                      <h4 class="text-white font-semibold text-sm mb-2 flex items-center">
                        <Battery size={14} class="mr-2 text-amber-400" />
                        Level Baterai Sepeda
                      </h4>
                      <div class="flex space-x-1">
                        <For each={station().batteryLevels}>
                          {(level) => (
                            <div class="flex-1 bg-white/20 rounded-full h-6 flex items-end overflow-hidden">
                              <div 
                                class={`w-full rounded-full transition-all duration-300 ${getBatteryColor(level)}`}
                                style={`height: ${level}%`}
                              />
                            </div>
                          )}
                        </For>
                      </div>
                      <p class="text-white/60 text-xs mt-1">
                        Rata-rata: {getAvgBattery(station().batteryLevels)}%
                      </p>
                    </div>

                    {/* Amenities */}
                    <div>
                      <h4 class="text-white font-semibold text-sm mb-2">Fasilitas</h4>
                      <div class="flex flex-wrap gap-2">
                        <For each={station().amenities}>
                          {(amenity) => (
                            <span class="px-2 py-1 bg-white/15 rounded-full text-xs text-white/80">
                              {amenity}
                            </span>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Actions */}
                    <div class="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => navigateToStation(station())}
                        class="py-3 px-4 bg-white/15 border border-white/30 rounded-lg font-semibold text-white text-sm hover:bg-white/25 transition-all duration-300"
                      >
                        <div class="flex items-center justify-center space-x-2">
                          <Navigation size={14} />
                          <span>Navigasi</span>
                        </div>
                      </button>
                      
                      <button
                        onClick={() => reserveBike(station().id)}
                        disabled={station().availableBikes === 0}
                        class={`py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                          station().availableBikes === 0
                            ? 'bg-white/10 text-white/50 cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white hover:scale-105'
                        }`}
                      >
                        <div class="flex items-center justify-center space-x-2">
                          <QrCode size={14} />
                          <span>Scan QR</span>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </Show>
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
              <h1 class="font-bold text-white text-lg font-display">Cari Sepeda</h1>
              <p class="text-white/80 text-xs">Temukan sepeda terdekat</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(true)}
              class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
            >
              <Filter size={16} class="text-white" />
            </button>
            
            <button
              onClick={refreshStations}
              disabled={isRefreshing()}
              class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
            >
              <RefreshCw size={16} class={`text-white ${isRefreshing() ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div class="px-4 space-y-4">
          {/* Search & Current Location */}
          <div class="space-y-3 animate-slide-up">
            {/* Search Bar */}
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} class="text-white/60" />
              </div>
              <input
                type="text"
                value={searchQuery()}
                onInput={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari stasiun sepeda..."
                class="w-full pl-10 pr-4 py-3 border border-white/30 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-sm placeholder-white/50 bg-white/10 backdrop-blur-sm text-white"
              />
            </div>

            {/* Current Location */}
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg">
              <div class="flex items-center space-x-2">
                <div class="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Target size={14} class="text-blue-400" />
                </div>
                <div class="flex-1">
                  <p class="text-white font-semibold text-sm">Lokasi Anda</p>
                  <p class="text-white/70 text-xs">{currentLocation()}</p>
                </div>
                <span class="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-semibold">
                  Aktif
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div class="grid grid-cols-3 gap-3 animate-slide-up" style="animation-delay: 0.1s">
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg text-center">
              <div class="flex items-center justify-center space-x-1 mb-1">
                <Bike size={12} class="text-emerald-400" />
                <span class="font-bold text-white text-sm">
                  {bikeStations().reduce((acc, station) => acc + station.availableBikes, 0)}
                </span>
              </div>
              <p class="text-white/60 text-xs">Tersedia</p>
            </div>
            
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg text-center">
              <div class="flex items-center justify-center space-x-1 mb-1">
                <MapPin size={12} class="text-blue-400" />
                <span class="font-bold text-white text-sm">{bikeStations().length}</span>
              </div>
              <p class="text-white/60 text-xs">Stasiun</p>
            </div>
            
            <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-3 border border-white/30 shadow-lg text-center">
              <div class="flex items-center justify-center space-x-1 mb-1">
                <Battery size={12} class="text-amber-400" />
                <span class="font-bold text-white text-sm">82%</span>
              </div>
              <p class="text-white/60 text-xs">Rata² Baterai</p>
            </div>
          </div>

          {/* Sort Indicator */}
          <div class="flex items-center justify-between bg-white/10 backdrop-blur-2xl rounded-lg p-2 border border-white/30 animate-slide-up" style="animation-delay: 0.2s">
            <div class="flex items-center space-x-2">
              <ArrowUpDown size={12} class="text-white/60" />
              <span class="text-white/80 text-xs">Diurutkan berdasarkan: </span>
              <span class="text-amber-300 text-xs font-semibold">{getSortText(filters().sortBy)}</span>
            </div>
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span class="text-white/60 text-xs">Live</span>
            </div>
          </div>

          {/* Stations List */}
          <div class="space-y-3 animate-slide-up" style="animation-delay: 0.3s">
            <Show when={filteredStations().length === 0}>
              <div class="text-center py-8">
                <div class="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                  <MapPin size={24} class="text-white/60" />
                </div>
                <h3 class="font-bold text-white text-lg mb-2">Tidak Ada Stasiun</h3>
                <p class="text-white/80 text-sm">
                  Tidak ada stasiun yang sesuai dengan filter Anda.
                </p>
                <button
                  onClick={() => setShowFilters(true)}
                  class="mt-4 py-2 px-4 bg-blue-500 rounded-lg font-semibold text-white text-sm hover:scale-105 transition-all duration-300"
                >
                  Ubah Filter
                </button>
              </div>
            </Show>

            <For each={filteredStations()}>
              {(station) => (
                <div 
                  class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg hover:bg-white/15 transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    setSelectedStation(station);
                    setShowStationDetail(true);
                  }}
                >
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex-1">
                      <h4 class="font-bold text-white text-sm mb-1">{station.name}</h4>
                      <p class="text-white/70 text-xs">{station.location}</p>
                    </div>
                    <div class="text-right">
                      <p class={`font-bold text-sm ${getAvailabilityColor(station.availableBikes, station.totalSpots)}`}>
                        {station.availableBikes}/{station.totalSpots}
                      </p>
                      <p class="text-white/60 text-xs">sepeda</p>
                    </div>
                  </div>

                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center space-x-4">
                      <div class="flex items-center space-x-1">
                        <Navigation size={12} class="text-blue-400" />
                        <span class="text-white/80 text-xs">{station.distance}</span>
                      </div>
                      <div class="flex items-center space-x-1">
                        <Clock size={12} class="text-amber-400" />
                        <span class="text-white/80 text-xs">{station.walkingTime} mnt</span>
                      </div>
                    </div>
                    <div class="flex items-center space-x-1">
                      <Battery size={12} class="text-emerald-400" />
                      <span class="text-white/80 text-xs">{getAvgBattery(station.batteryLevels)}%</span>
                    </div>
                  </div>

                  {/* Battery Level Indicators */}
                  <div class="flex items-center space-x-1 mb-3">
                    <For each={station.batteryLevels.slice(0, 8)}>
                      {(level) => (
                        <div class="flex-1 bg-white/20 rounded-full h-1.5">
                          <div 
                            class={`h-1.5 rounded-full transition-all duration-300 ${getBatteryColor(level)}`}
                            style={`width: ${level}%`}
                          />
                        </div>
                      )}
                    </For>
                    <Show when={station.batteryLevels.length > 8}>
                      <span class="text-white/60 text-xs ml-1">+{station.batteryLevels.length - 8}</span>
                    </Show>
                  </div>

                  {/* Status & Actions */}
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <div class={`w-2 h-2 rounded-full ${station.isActive ? 'bg-emerald-400' : 'bg-red-400'}`}></div>
                      <span class="text-white/70 text-xs">
                        {station.isActive ? 'Aktif' : 'Tidak Aktif'}
                      </span>
                      <span class="text-white/50 text-xs">• {station.lastUpdate}</span>
                    </div>
                    
                    <div class="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToStation(station);
                        }}
                        class="p-1.5 bg-white/15 rounded-lg hover:bg-white/25 transition-colors"
                      >
                        <Navigation size={12} class="text-blue-400" />
                      </button>
                      
                      <Show when={station.availableBikes > 0}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            reserveBike(station.id);
                          }}
                          class="p-1.5 bg-emerald-500/20 rounded-lg hover:bg-emerald-500/30 transition-colors"
                        >
                          <QrCode size={12} class="text-emerald-400" />
                        </button>
                      </Show>
                    </div>
                  </div>
                </div>
              )}
            </For>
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
        
        /* Custom slider styling */
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #10b981);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-webkit-slider-track {
          height: 8px;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default BikeFinder; 