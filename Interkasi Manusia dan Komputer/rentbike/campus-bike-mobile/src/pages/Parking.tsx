import { createSignal, For, Show } from 'solid-js';
import { Icon } from '../components/ui/Icon';

interface ParkingStation {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  capacity: number;
  available: number;
  type: 'main' | 'faculty' | 'mosque' | 'general';
  facilities: string[];
  distance: string;
  walkTime: string;
  isRecommended?: boolean;
  status: 'active' | 'maintenance' | 'full';
}

interface ParkingRule {
  title: string;
  description: string;
  icon: string;
  type: 'do' | 'dont';
}

export default function Parking() {
  const [selectedView, setSelectedView] = createSignal('map');
  const [selectedType, setSelectedType] = createSignal('all');
  const [userLocation, setUserLocation] = createSignal({ lat: -6.2707, lng: 106.7841 }); // UNPAM Banten

  const views = [
    { id: 'map', label: 'Peta', icon: 'map' },
    { id: 'list', label: 'Daftar', icon: 'list' },
    { id: 'guide', label: 'Panduan', icon: 'book-open' }
  ];

  const stationTypes = [
    { value: 'all', label: 'Semua', icon: 'map-pin' },
    { value: 'main', label: 'Utama', icon: 'star' },
    { value: 'faculty', label: 'Fakultas', icon: 'graduation-cap' },
    { value: 'mosque', label: 'Masjid', icon: 'heart' }
  ];

  const mockParkingStations: ParkingStation[] = [
    {
      id: 'PS001',
      name: 'Stasiun Utama Rektorat',
      location: 'Gedung Rektorat UNPAM Banten',
      coordinates: { lat: -6.2707, lng: 106.7841 },
      capacity: 30,
      available: 8,
      type: 'main',
      facilities: ['Security 24/7', 'CCTV', 'Charging Station', 'Shelter'],
      distance: '50m',
      walkTime: '1 menit',
      isRecommended: true,
      status: 'active'
    },
    {
      id: 'PS002',
      name: 'Fakultas Sains & Teknologi',
      location: 'Gedung FST Lantai 1',
      coordinates: { lat: -6.2715, lng: 106.7845 },
      capacity: 20,
      available: 12,
      type: 'faculty',
      facilities: ['CCTV', 'Shelter', 'Near Labs'],
      distance: '120m',
      walkTime: '2 menit',
      status: 'active'
    },
    {
      id: 'PS003',
      name: 'Masjid At-Taqwa',
      location: 'Kompleks Masjid Kampus',
      coordinates: { lat: -6.2700, lng: 106.7835 },
      capacity: 25,
      available: 15,
      type: 'mosque',
      facilities: ['Dekat Wudhu', 'Teduh', 'Security', 'Prayer Time Display'],
      distance: '200m',
      walkTime: '3 menit',
      isRecommended: true,
      status: 'active'
    },
    {
      id: 'PS004',
      name: 'Fakultas Ekonomi & Bisnis',
      location: 'Gedung FEB Utara',
      coordinates: { lat: -6.2720, lng: 106.7850 },
      capacity: 18,
      available: 5,
      type: 'faculty',
      facilities: ['CCTV', 'Near Canteen'],
      distance: '300m',
      walkTime: '4 menit',
      status: 'active'
    },
    {
      id: 'PS005',
      name: 'Student Center',
      location: 'Pusat Kegiatan Mahasiswa',
      coordinates: { lat: -6.2695, lng: 106.7855 },
      capacity: 15,
      available: 0,
      type: 'general',
      facilities: ['CCTV', 'Food Court', 'ATM'],
      distance: '400m',
      walkTime: '5 menit',
      status: 'full'
    },
    {
      id: 'PS006',
      name: 'Perpustakaan Pusat',
      location: 'Gedung Perpustakaan Lt. 1',
      coordinates: { lat: -6.2710, lng: 106.7860 },
      capacity: 12,
      available: 7,
      type: 'general',
      facilities: ['Quiet Zone', 'Study Area', 'WiFi'],
      distance: '250m',
      walkTime: '3 menit',
      status: 'active'
    }
  ];

  const parkingRules: ParkingRule[] = [
    {
      title: 'Parkir di Area Designated',
      description: 'Selalu parkir di area yang telah ditentukan dengan logo UNPAM Bike',
      icon: 'map-pin',
      type: 'do'
    },
    {
      title: 'Lock Sepeda dengan Benar',
      description: 'Pastikan sepeda terkunci dan dapatkan konfirmasi di aplikasi',
      icon: 'lock',
      type: 'do'
    },
    {
      title: 'Rapikan Posisi Sepeda',
      description: 'Parkir dengan rapi agar tidak mengganggu pengguna lain',
      icon: 'align-center',
      type: 'do'
    },
    {
      title: 'Jangan Parkir Sembarangan',
      description: 'Hindari parkir di jalan, akses darurat, atau area privat',
      icon: 'x-circle',
      type: 'dont'
    },
    {
      title: 'Jangan Tinggalkan Barang',
      description: 'Jangan meninggalkan barang pribadi di keranjang sepeda',
      icon: 'shopping-cart',
      type: 'dont'
    },
    {
      title: 'Jangan Blokir Akses',
      description: 'Jangan parkir menghalangi pintu, tangga, atau jalur evakuasi',
      icon: 'alert-triangle',
      type: 'dont'
    }
  ];

  const filteredStations = () => {
    if (selectedType() === 'all') return mockParkingStations;
    return mockParkingStations.filter(station => station.type === selectedType());
  };

  const getStationStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'maintenance': return 'bg-amber-100 text-amber-700';
      case 'full': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Aktif';
      case 'maintenance': return 'Maintenance';
      case 'full': return 'Penuh';
      default: return 'Unknown';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'main': return 'star';
      case 'faculty': return 'graduation-cap';
      case 'mosque': return 'heart';
      case 'general': return 'map-pin';
      default: return 'map-pin';
    }
  };

  const getAvailabilityPercentage = (station: ParkingStation) => {
    return Math.round((station.available / station.capacity) * 100);
  };

  const getAvailabilityColor = (percentage: number) => {
    if (percentage >= 50) return 'from-green-500 to-green-600';
    if (percentage >= 25) return 'from-amber-500 to-amber-600';
    return 'from-red-500 to-red-600';
  };

  return (
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 pt-safe-top">
      {/* Header */}
      <div class="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-white/20">
        <div class="flex items-center justify-between p-4">
          <div class="flex items-center space-x-3">
            <button class="p-2 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <Icon name="arrow-left" class="w-5 h-5 text-slate-700" />
            </button>
            <div>
              <h1 class="text-xl font-bold text-slate-900">Parkir & Return</h1>
              <p class="text-sm text-slate-600">Panduan parkir sepeda yang benar</p>
            </div>
          </div>
          <button class="p-2 rounded-xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-200 shadow-lg">
            <Icon name="navigation" class="w-5 h-5 text-emerald-600" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div class="p-4">
        <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
          <h2 class="text-lg font-bold mb-4">Status Parkir Real-time</h2>
          <div class="grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-2xl font-bold">
                {mockParkingStations.reduce((sum, station) => sum + station.available, 0)}
              </div>
              <div class="text-emerald-100 text-sm">Slot Tersedia</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold">
                {mockParkingStations.filter(s => s.status === 'active').length}
              </div>
              <div class="text-emerald-100 text-sm">Stasiun Aktif</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold">
                {mockParkingStations.reduce((sum, station) => sum + station.capacity, 0)}
              </div>
              <div class="text-emerald-100 text-sm">Total Kapasitas</div>
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div class="bg-white/70 backdrop-blur-xl border-b border-white/20 px-4 py-2">
        <div class="flex space-x-1">
          <For each={views}>
            {(view) => (
              <button
                onClick={() => setSelectedView(view.id)}
                class={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all duration-300 ${
                  selectedView() === view.id
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <Icon name={view.icon} class="w-4 h-4" />
                <span class="text-sm font-medium">{view.label}</span>
              </button>
            )}
          </For>
        </div>
      </div>

      <div class="p-4 space-y-6">
        {/* Map View */}
        {selectedView() === 'map' && (
          <>
            {/* Type Filter */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
              <h3 class="font-semibold text-slate-900 mb-3">Filter Lokasi</h3>
              <div class="grid grid-cols-2 gap-2">
                <For each={stationTypes}>
                  {(type) => (
                    <button
                      onClick={() => setSelectedType(type.value)}
                      class={`flex items-center space-x-2 p-3 rounded-xl transition-all duration-300 ${
                        selectedType() === type.value
                          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                          : 'bg-white/50 text-slate-700 hover:bg-blue-50'
                      }`}
                    >
                      <Icon name={type.icon} class="w-4 h-4" />
                      <span class="text-sm font-medium">{type.label}</span>
                    </button>
                  )}
                </For>
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl overflow-hidden">
              <div class="h-64 bg-gradient-to-br from-blue-100 to-emerald-100 flex items-center justify-center relative">
                <div class="text-center">
                  <Icon name="map" class="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 class="text-lg font-semibold text-slate-900 mb-2">Peta Interaktif</h3>
                  <p class="text-slate-600">Lihat lokasi stasiun parkir di kampus UNPAM Banten</p>
                </div>
                
                {/* Map Markers */}
                <div class="absolute top-4 left-4 bg-red-500 text-white p-2 rounded-full shadow-lg">
                  <Icon name="map-pin" class="w-4 h-4" />
                </div>
                <div class="absolute top-12 right-8 bg-emerald-500 text-white p-2 rounded-full shadow-lg">
                  <Icon name="map-pin" class="w-4 h-4" />
                </div>
                <div class="absolute bottom-8 left-8 bg-blue-500 text-white p-2 rounded-full shadow-lg">
                  <Icon name="map-pin" class="w-4 h-4" />
                </div>
                <div class="absolute bottom-4 right-4 bg-amber-500 text-white p-2 rounded-full shadow-lg">
                  <Icon name="map-pin" class="w-4 h-4" />
                </div>
              </div>
              
              <div class="p-4 bg-white/50">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4">
                    <button class="flex items-center space-x-2 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium">
                      <Icon name="crosshair" class="w-4 h-4" />
                      <span>Lokasi Saya</span>
                    </button>
                    <button class="flex items-center space-x-2 px-3 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium">
                      <Icon name="route" class="w-4 h-4" />
                      <span>Arahkan</span>
                    </button>
                  </div>
                  <div class="text-right">
                    <div class="text-sm text-slate-600">Radius pencarian</div>
                    <div class="text-lg font-bold text-slate-900">500m</div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* List View */}
        {selectedView() === 'list' && (
          <>
            {/* Type Filter */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
              <h3 class="font-semibold text-slate-900 mb-3">Filter Lokasi</h3>
              <div class="grid grid-cols-2 gap-2">
                <For each={stationTypes}>
                  {(type) => (
                    <button
                      onClick={() => setSelectedType(type.value)}
                      class={`flex items-center space-x-2 p-3 rounded-xl transition-all duration-300 ${
                        selectedType() === type.value
                          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                          : 'bg-white/50 text-slate-700 hover:bg-blue-50'
                      }`}
                    >
                      <Icon name={type.icon} class="w-4 h-4" />
                      <span class="text-sm font-medium">{type.label}</span>
                    </button>
                  )}
                </For>
              </div>
            </div>

            {/* Stations List */}
            <div class="space-y-4">
              <For each={filteredStations()}>
                {(station) => (
                  <div class={`bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl ${
                    station.isRecommended ? 'ring-2 ring-emerald-200' : ''
                  }`}>
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex items-start space-x-3">
                        <div class="p-2 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl text-white">
                          <Icon name={getTypeIcon(station.type)} class="w-5 h-5" />
                        </div>
                        <div class="flex-1">
                          <div class="flex items-center space-x-2 mb-1">
                            <h3 class="font-semibold text-slate-900">{station.name}</h3>
                            {station.isRecommended && (
                              <span class="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                                Rekomendasi
                              </span>
                            )}
                          </div>
                          <p class="text-sm text-slate-600 mb-2">{station.location}</p>
                          
                          <div class="flex items-center space-x-4 text-sm text-slate-500">
                            <div class="flex items-center space-x-1">
                              <Icon name="map-pin" class="w-4 h-4" />
                              <span>{station.distance}</span>
                            </div>
                            <div class="flex items-center space-x-1">
                              <Icon name="clock" class="w-4 h-4" />
                              <span>{station.walkTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div class="text-right">
                        <span class={`px-2 py-1 rounded-full text-xs font-medium ${getStationStatusColor(station.status)}`}>
                          {getStatusText(station.status)}
                        </span>
                      </div>
                    </div>

                    {/* Availability Bar */}
                    <div class="mb-4">
                      <div class="flex justify-between text-sm mb-2">
                        <span class="text-slate-600">Ketersediaan Slot</span>
                        <span class="font-medium text-slate-900">
                          {station.available}/{station.capacity} slot
                        </span>
                      </div>
                      <div class="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          class={`h-3 rounded-full transition-all duration-500 bg-gradient-to-r ${
                            getAvailabilityColor(getAvailabilityPercentage(station))
                          }`}
                          style={`width: ${getAvailabilityPercentage(station)}%`}
                        ></div>
                      </div>
                    </div>

                    {/* Facilities */}
                    <div class="mb-4">
                      <h4 class="text-sm font-medium text-slate-900 mb-2">Fasilitas</h4>
                      <div class="flex flex-wrap gap-2">
                        <For each={station.facilities}>
                          {(facility) => (
                            <span class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                              {facility}
                            </span>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Actions */}
                    <div class="flex space-x-3">
                      <button 
                        class={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                          station.status === 'active' && station.available > 0
                            ? 'bg-blue-500 text-white hover:bg-blue-600'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                        disabled={station.status !== 'active' || station.available === 0}
                      >
                        <div class="flex items-center justify-center space-x-2">
                          <Icon name="navigation" class="w-4 h-4" />
                          <span>Navigasi</span>
                        </div>
                      </button>
                      <button class="px-4 py-2 border border-gray-200 text-slate-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                        Detail
                      </button>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </>
        )}

        {/* Guide View */}
        {selectedView() === 'guide' && (
          <>
            {/* How to Return */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h3 class="text-lg font-semibold text-slate-900 mb-4">Cara Mengembalikan Sepeda</h3>
              
              <div class="space-y-4">
                <div class="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl">
                  <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-slate-900 mb-1">Pilih Stasiun Parkir</h4>
                    <p class="text-slate-600 text-sm">Cari stasiun parkir terdekat dengan slot yang tersedia di aplikasi</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4 p-4 bg-emerald-50 rounded-xl">
                  <div class="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-slate-900 mb-1">Parkir dengan Benar</h4>
                    <p class="text-slate-600 text-sm">Posisikan sepeda rapi di slot yang tersedia, jangan menghalangi akses</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                  <div class="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-slate-900 mb-1">Lock & Konfirmasi</h4>
                    <p class="text-slate-600 text-sm">Kunci sepeda dan tap "Akhiri Perjalanan" di aplikasi untuk konfirmasi</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4 p-4 bg-purple-50 rounded-xl">
                  <div class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    4
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-slate-900 mb-1">Rating & Feedback</h4>
                    <p class="text-slate-600 text-sm">Berikan rating perjalanan dan laporkan jika ada masalah pada sepeda</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Parking Rules */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h3 class="text-lg font-semibold text-slate-900 mb-4">Aturan Parkir</h3>
              
              <div class="space-y-4">
                <div>
                  <h4 class="font-medium text-green-600 mb-3 flex items-center space-x-2">
                    <Icon name="check-circle" class="w-5 h-5" />
                    <span>Yang Harus Dilakukan</span>
                  </h4>
                  <div class="space-y-3">
                    <For each={parkingRules.filter(rule => rule.type === 'do')}>
                      {(rule) => (
                        <div class="flex items-start space-x-3 p-3 bg-green-50 rounded-xl">
                          <Icon name={rule.icon} class="w-5 h-5 text-green-600 mt-0.5" />
                          <div>
                            <h5 class="font-medium text-slate-900">{rule.title}</h5>
                            <p class="text-slate-600 text-sm">{rule.description}</p>
                          </div>
                        </div>
                      )}
                    </For>
                  </div>
                </div>

                <div>
                  <h4 class="font-medium text-red-600 mb-3 flex items-center space-x-2">
                    <Icon name="x-circle" class="w-5 h-5" />
                    <span>Yang Tidak Boleh Dilakukan</span>
                  </h4>
                  <div class="space-y-3">
                    <For each={parkingRules.filter(rule => rule.type === 'dont')}>
                      {(rule) => (
                        <div class="flex items-start space-x-3 p-3 bg-red-50 rounded-xl">
                          <Icon name={rule.icon} class="w-5 h-5 text-red-600 mt-0.5" />
                          <div>
                            <h5 class="font-medium text-slate-900">{rule.title}</h5>
                            <p class="text-slate-600 text-sm">{rule.description}</p>
                          </div>
                        </div>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </div>

            {/* Islamic Parking Ethics */}
            <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
              <div class="flex items-center space-x-3 mb-4">
                <Icon name="heart" class="w-6 h-6" />
                <h3 class="text-lg font-bold">Etika Parkir Islami</h3>
              </div>
              
              <ul class="space-y-3 text-emerald-100">
                <li class="flex items-start space-x-2">
                  <Icon name="check" class="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Parkir dengan mempertimbangkan kemudahan pengguna lain (tasamuh)</span>
                </li>
                <li class="flex items-start space-x-2">
                  <Icon name="check" class="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Tidak mengambil hak orang lain dengan parkir sembarangan</span>
                </li>
                <li class="flex items-start space-x-2">
                  <Icon name="check" class="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Menjaga kebersihan area parkir sebagai bentuk sedekah</span>
                </li>
                <li class="flex items-start space-x-2">
                  <Icon name="check" class="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Prioritaskan area dekat masjid untuk yang akan sholat</span>
                </li>
                <li class="flex items-start space-x-2">
                  <Icon name="check" class="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Berbagi informasi slot kosong dengan komunitas (ta'awun)</span>
                </li>
              </ul>
            </div>

            {/* Emergency Return */}
            <div class="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-xl">
              <div class="flex items-center space-x-3 mb-4">
                <Icon name="alert-triangle" class="w-6 h-6" />
                <h3 class="text-lg font-bold">Pengembalian Darurat</h3>
              </div>
              
              <div class="space-y-3 text-red-100">
                <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <h4 class="font-medium text-white mb-1">Sepeda Rusak di Jalan</h4>
                  <p class="text-sm">Hubungi emergency hotline 911-BIKE, tim akan mengambil sepeda dan mengantar Anda ke tujuan</p>
                </div>
                
                <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <h4 class="font-medium text-white mb-1">Tidak Ada Slot Parkir</h4>
                  <p class="text-sm">Parkir di area aman terdekat, foto lokasi, dan laporkan melalui aplikasi untuk penanganan khusus</p>
                </div>
                
                <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <h4 class="font-medium text-white mb-1">Kondisi Cuaca Buruk</h4>
                  <p class="text-sm">Cari shelter terdekat, parkir sepeda dengan aman, dan hubungi support untuk bantuan</p>
                </div>
              </div>
            </div>

            {/* Contact for Issues */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h3 class="text-lg font-semibold text-slate-900 mb-4">Butuh Bantuan?</h3>
              
              <div class="grid grid-cols-2 gap-3">
                <button class="flex items-center space-x-3 p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors">
                  <Icon name="phone" class="w-5 h-5 text-red-600" />
                  <div class="text-left">
                    <div class="font-medium text-red-900">Emergency</div>
                    <div class="text-red-700 text-sm">911-BIKE</div>
                  </div>
                </button>
                
                <button class="flex items-center space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors">
                  <Icon name="message-circle" class="w-5 h-5 text-blue-600" />
                  <div class="text-left">
                    <div class="font-medium text-blue-900">Live Chat</div>
                    <div class="text-blue-700 text-sm">24/7 Support</div>
                  </div>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}