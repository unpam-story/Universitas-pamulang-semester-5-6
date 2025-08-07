import { createSignal, createMemo, For } from 'solid-js';
import { Icon } from '../components/ui/Icon';

interface RideHistory {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  distance: number;
  startLocation: string;
  endLocation: string;
  cost: number;
  co2Saved: number;
  caloriesBurned: number;
  rating: number;
  prayerBreaks: number;
  bikeModel: string;
  paymentMethod: string;
}

const mockRideHistory: RideHistory[] = [
  {
    id: 'RH001',
    date: '2024-01-15',
    startTime: '08:30',
    endTime: '09:15',
    duration: '45 min',
    distance: 3.2,
    startLocation: 'Fakultas Sains & Teknologi',
    endLocation: 'Perpustakaan Utama',
    cost: 5000,
    co2Saved: 640,
    caloriesBurned: 85,
    rating: 5,
    prayerBreaks: 0,
    bikeModel: 'UNPAM-E001',
    paymentMethod: 'UNPAM Wallet'
  },
  {
    id: 'RH002',
    date: '2024-01-15',
    startTime: '13:45',
    endTime: '14:30',
    duration: '45 min',
    distance: 2.8,
    startLocation: 'Masjid At-Taqwa',
    endLocation: 'Fakultas Ekonomi',
    cost: 4500,
    co2Saved: 560,
    caloriesBurned: 75,
    rating: 4,
    prayerBreaks: 1,
    bikeModel: 'UNPAM-E012',
    paymentMethod: 'Dana'
  },
  {
    id: 'RH003',
    date: '2024-01-14',
    startTime: '10:20',
    endTime: '11:10',
    duration: '50 min',
    distance: 4.1,
    startLocation: 'Rektorat UNPAM',
    endLocation: 'Fakultas Syariah',
    cost: 6000,
    co2Saved: 820,
    caloriesBurned: 105,
    rating: 5,
    prayerBreaks: 0,
    bikeModel: 'UNPAM-E007',
    paymentMethod: 'UNPAM Wallet'
  },
  {
    id: 'RH004',
    date: '2024-01-12',
    startTime: '07:15',
    endTime: '08:00',
    duration: '45 min',
    distance: 3.5,
    startLocation: 'Gerbang Utama',
    endLocation: 'Fakultas Dakwah',
    cost: 5500,
    co2Saved: 700,
    caloriesBurned: 90,
    rating: 4,
    prayerBreaks: 0,
    bikeModel: 'UNPAM-E015',
    paymentMethod: 'GoPay'
  },
  {
    id: 'RH005',
    date: '2024-01-11',
    startTime: '15:30',
    endTime: '16:45',
    duration: '1h 15min',
    distance: 5.2,
    startLocation: 'Fakultas Ushuluddin',
    endLocation: 'Student Center',
    cost: 7500,
    co2Saved: 1040,
    caloriesBurned: 135,
    rating: 5,
    prayerBreaks: 1,
    bikeModel: 'UNPAM-E003',
    paymentMethod: 'UNPAM Wallet'
  }
];

export default function History() {
  const [selectedPeriod, setSelectedPeriod] = createSignal('week');
  const [searchQuery, setSearchQuery] = createSignal('');
  const [selectedFilter, setSelectedFilter] = createSignal('all');

  const periods = [
    { value: 'week', label: 'Minggu Ini', days: 7 },
    { value: 'month', label: 'Bulan Ini', days: 30 },
    { value: 'year', label: 'Tahun Ini', days: 365 }
  ];

  const filterOptions = [
    { value: 'all', label: 'Semua' },
    { value: 'high-rating', label: 'Rating Tinggi (4-5)' },
    { value: 'long-distance', label: 'Jarak Jauh (>3km)' },
    { value: 'prayer-breaks', label: 'Ada Jeda Sholat' }
  ];

  const filteredHistory = createMemo(() => {
    let filtered = mockRideHistory;

    // Apply search filter
    if (searchQuery()) {
      filtered = filtered.filter(ride => 
        ride.startLocation.toLowerCase().includes(searchQuery().toLowerCase()) ||
        ride.endLocation.toLowerCase().includes(searchQuery().toLowerCase()) ||
        ride.bikeModel.toLowerCase().includes(searchQuery().toLowerCase())
      );
    }

    // Apply category filter
    switch (selectedFilter()) {
      case 'high-rating':
        filtered = filtered.filter(ride => ride.rating >= 4);
        break;
      case 'long-distance':
        filtered = filtered.filter(ride => ride.distance > 3);
        break;
      case 'prayer-breaks':
        filtered = filtered.filter(ride => ride.prayerBreaks > 0);
        break;
    }

    return filtered;
  });

  const periodStats = createMemo(() => {
    const rides = filteredHistory();
    return {
      totalRides: rides.length,
      totalDistance: rides.reduce((sum, ride) => sum + ride.distance, 0),
      totalCost: rides.reduce((sum, ride) => sum + ride.cost, 0),
      totalCO2Saved: rides.reduce((sum, ride) => sum + ride.co2Saved, 0),
      totalCalories: rides.reduce((sum, ride) => sum + ride.caloriesBurned, 0),
      averageRating: rides.length > 0 
        ? rides.reduce((sum, ride) => sum + ride.rating, 0) / rides.length 
        : 0,
      totalPrayerBreaks: rides.reduce((sum, ride) => sum + ride.prayerBreaks, 0)
    };
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon 
        name={i < rating ? "star" : "star"} 
        class={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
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
              <h1 class="text-xl font-bold text-slate-900">Riwayat Perjalanan</h1>
              <p class="text-sm text-slate-600">Jejak ramah lingkungan Anda</p>
            </div>
          </div>
          <button class="p-2 rounded-xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-200 shadow-lg">
            <Icon name="download" class="w-5 h-5 text-emerald-600" />
          </button>
        </div>
      </div>

      <div class="p-4 space-y-6">
        {/* Period Selection */}
        <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
          <h2 class="text-lg font-semibold text-slate-900 mb-4">Periode</h2>
          <div class="grid grid-cols-3 gap-3">
            <For each={periods}>
              {(period) => (
                <button
                  onClick={() => setSelectedPeriod(period.value)}
                  class={`p-3 rounded-xl border-2 transition-all duration-300 ${
                    selectedPeriod() === period.value
                      ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-white/50 border-gray-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  <div class="text-sm font-medium">{period.label}</div>
                </button>
              )}
            </For>
          </div>
        </div>

        {/* Statistics Cards */}
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-4 text-white shadow-xl">
            <div class="flex items-center justify-between mb-2">
              <Icon name="route" class="w-8 h-8 text-emerald-100" />
              <span class="text-emerald-100 text-xs font-medium">Total</span>
            </div>
            <div class="text-2xl font-bold">{periodStats().totalRides}</div>
            <div class="text-emerald-100 text-sm">Perjalanan</div>
          </div>

          <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 text-white shadow-xl">
            <div class="flex items-center justify-between mb-2">
              <Icon name="map-pin" class="w-8 h-8 text-blue-100" />
              <span class="text-blue-100 text-xs font-medium">Jarak</span>
            </div>
            <div class="text-2xl font-bold">{periodStats().totalDistance.toFixed(1)}</div>
            <div class="text-blue-100 text-sm">Kilometer</div>
          </div>

          <div class="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 text-white shadow-xl">
            <div class="flex items-center justify-between mb-2">
              <Icon name="leaf" class="w-8 h-8 text-amber-100" />
              <span class="text-amber-100 text-xs font-medium">CO₂</span>
            </div>
            <div class="text-2xl font-bold">{(periodStats().totalCO2Saved / 1000).toFixed(1)}</div>
            <div class="text-amber-100 text-sm">kg Dihemat</div>
          </div>

          <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 text-white shadow-xl">
            <div class="flex items-center justify-between mb-2">
              <Icon name="zap" class="w-8 h-8 text-purple-100" />
              <span class="text-purple-100 text-xs font-medium">Kalori</span>
            </div>
            <div class="text-2xl font-bold">{periodStats().totalCalories}</div>
            <div class="text-purple-100 text-sm">Terbakar</div>
          </div>
        </div>

        {/* Financial & Rating Summary */}
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
            <div class="flex items-center space-x-3 mb-2">
              <div class="p-2 bg-green-100 rounded-lg">
                <Icon name="credit-card" class="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div class="text-sm text-slate-600">Total Biaya</div>
                <div class="text-lg font-bold text-slate-900">
                  Rp {periodStats().totalCost.toLocaleString('id-ID')}
                </div>
              </div>
            </div>
            <div class="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full inline-block">
              Halal & Transparan
            </div>
          </div>

          <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
            <div class="flex items-center space-x-3 mb-2">
              <div class="p-2 bg-amber-100 rounded-lg">
                <Icon name="star" class="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <div class="text-sm text-slate-600">Rating Rata-rata</div>
                <div class="text-lg font-bold text-slate-900">
                  {periodStats().averageRating.toFixed(1)}/5.0
                </div>
              </div>
            </div>
            <div class="flex space-x-1">
              {getRatingStars(Math.round(periodStats().averageRating))}
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl space-y-4">
          <div class="relative">
            <Icon name="search" class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari lokasi atau kode sepeda..."
              value={searchQuery()}
              onInput={(e) => setSearchQuery(e.currentTarget.value)}
              class="w-full pl-12 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            />
          </div>

          <div class="grid grid-cols-2 gap-2">
            <For each={filterOptions}>
              {(filter) => (
                <button
                  onClick={() => setSelectedFilter(filter.value)}
                  class={`p-2 rounded-lg text-sm transition-all duration-300 ${
                    selectedFilter() === filter.value
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-white/50 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {filter.label}
                </button>
              )}
            </For>
          </div>
        </div>

        {/* History List */}
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-slate-900">
              {filteredHistory().length} Perjalanan Ditemukan
            </h3>
            {periodStats().totalPrayerBreaks > 0 && (
              <div class="flex items-center space-x-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                <Icon name="clock" class="w-4 h-4" />
                <span class="text-sm font-medium">{periodStats().totalPrayerBreaks} Jeda Sholat</span>
              </div>
            )}
          </div>

          <For each={filteredHistory()}>
            {(ride) => (
              <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div class="flex items-start justify-between mb-3">
                  <div class="flex-1">
                    <div class="flex items-center space-x-2 mb-1">
                      <h4 class="font-semibold text-slate-900">{formatDate(ride.date)}</h4>
                      {ride.prayerBreaks > 0 && (
                        <div class="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium">
                          +{ride.prayerBreaks} Sholat
                        </div>
                      )}
                    </div>
                    <div class="text-sm text-slate-600">{ride.startTime} - {ride.endTime} • {ride.duration}</div>
                  </div>
                  <div class="text-right">
                    <div class="font-bold text-slate-900">Rp {ride.cost.toLocaleString('id-ID')}</div>
                    <div class="flex space-x-1 justify-end mt-1">
                      {getRatingStars(ride.rating)}
                    </div>
                  </div>
                </div>

                <div class="space-y-2 mb-3">
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span class="text-sm text-slate-700">{ride.startLocation}</span>
                  </div>
                  <div class="ml-1.5 border-l-2 border-dashed border-gray-300 h-4"></div>
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span class="text-sm text-slate-700">{ride.endLocation}</span>
                  </div>
                </div>

                <div class="grid grid-cols-4 gap-4 pt-3 border-t border-gray-200">
                  <div class="text-center">
                    <div class="text-xs text-slate-500">Jarak</div>
                    <div class="text-sm font-medium text-slate-900">{ride.distance} km</div>
                  </div>
                  <div class="text-center">
                    <div class="text-xs text-slate-500">CO₂ Hemat</div>
                    <div class="text-sm font-medium text-emerald-600">{ride.co2Saved}g</div>
                  </div>
                  <div class="text-center">
                    <div class="text-xs text-slate-500">Kalori</div>
                    <div class="text-sm font-medium text-purple-600">{ride.caloriesBurned}</div>
                  </div>
                  <div class="text-center">
                    <div class="text-xs text-slate-500">Sepeda</div>
                    <div class="text-sm font-medium text-slate-900">{ride.bikeModel}</div>
                  </div>
                </div>

                <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                  <div class="flex items-center space-x-2">
                    <Icon name="credit-card" class="w-4 h-4 text-slate-500" />
                    <span class="text-sm text-slate-600">{ride.paymentMethod}</span>
                  </div>
                  <button class="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                    Detail Perjalanan
                  </button>
                </div>
              </div>
            )}
          </For>
        </div>

        {/* Empty State */}
        {filteredHistory().length === 0 && (
          <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-xl text-center">
            <div class="p-4 bg-slate-100 rounded-full w-16 h-16 mx-auto mb-4">
              <Icon name="map-pin" class="w-8 h-8 text-slate-400 mx-auto mt-2" />
            </div>
            <h3 class="text-lg font-semibold text-slate-900 mb-2">Belum Ada Perjalanan</h3>
            <p class="text-slate-600 mb-4">
              Mulai perjalanan pertama Anda dengan UNPAM Bike untuk melihat riwayat di sini
            </p>
            <button class="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors duration-200">
              Mulai Perjalanan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}