import { Component, onMount, onCleanup, createSignal, Show, createEffect } from 'solid-js';
import { X, MapPin, Bike, Battery, Navigation, Zap, Compass } from 'lucide-solid';

interface BikeStation {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  distance: string;
  walkingTime: number;
  availableBikes: number;
  totalSpots: number;
  batteryLevels: number[];
  amenities: string[];
  isActive: boolean;
  lastUpdate: string;
}

interface BikeMapProps {
  isOpen: boolean;
  onClose: () => void;
  stations: BikeStation[];
  selectedStation?: BikeStation | null;
  onStationSelect: (station: BikeStation) => void;
}

const BikeMapSimple: Component<BikeMapProps> = (props) => {
  let mapContainer: HTMLDivElement | undefined;
  let map: any = null;
  const [mapLoaded, setMapLoaded] = createSignal(false);
  const [isLoading, setIsLoading] = createSignal(false);
  const [mapError, setMapError] = createSignal<string | null>(null);

  // Mock bike stations around UNPAM Banten
  const mockStations: BikeStation[] = [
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
  ];

  const getAvgBattery = (levels: number[]) => {
    if (levels.length === 0) return 0;
    return Math.round(levels.reduce((a, b) => a + b, 0) / levels.length);
  };

  const loadMapLibre = async () => {
    try {
      console.log('Loading MapLibre GL...');
      setIsLoading(true);
      setMapError(null);
      
      // Check if container exists
      if (!mapContainer) {
        console.error('Map container not found');
        setMapError('Map container tidak ditemukan');
        setIsLoading(false);
        return;
      }

      // Dynamic import MapLibre GL
      console.log('Attempting to import maplibre-gl...');
      const maplibregl = await import('maplibre-gl');
      console.log('MapLibre GL imported successfully:', !!maplibregl.Map);

      // Initialize MapLibre GL map with the provided style
      console.log('Creating map instance...');
      map = new maplibregl.Map({
        container: mapContainer,
        style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=4Iyrc6TBGKphNJNy3iTH',
        center: [106.818, -6.292], // UNPAM Banten coordinates
        zoom: 16,
        pitch: 45,
        bearing: 0,
        attributionControl: false
      });
      console.log('Map instance created:', !!map);

      console.log('Map initialized, waiting for load event...');

      // Error handling
      map.on('error', (e: any) => {
        console.error('Map error:', e);
        setMapError('Gagal memuat style peta');
        setIsLoading(false);
      });

      // Add navigation controls
      map.addControl(new maplibregl.NavigationControl({
        visualizePitch: true,
        showZoom: true,
        showCompass: true
      }), 'top-right');

      // Add user location marker
      const userMarker = new maplibregl.Marker({
        color: '#3b82f6',
        scale: 1.2
      })
      .setLngLat([106.818, -6.292])
      .addTo(map);

      // Add timeout for map loading
      const loadTimeout = setTimeout(() => {
        if (!mapLoaded()) {
          console.error('Map load timeout after 10 seconds');
          setMapError('Timeout loading map - please check your internet connection');
          setIsLoading(false);
        }
      }, 10000);

      map.on('load', () => {
        console.log('Map loaded successfully!');
        clearTimeout(loadTimeout);
        setIsLoading(false);
        setMapLoaded(true);
        
        // Add bike stations as markers
        mockStations.forEach(station => {
          const getMarkerColor = (station: BikeStation) => {
            if (!station.isActive) return '#94a3b8';
            if (station.availableBikes === 0) return '#ef4444';
            if (station.availableBikes <= 3) return '#f59e0b';
            return '#10b981';
          };

          // Create custom marker element
          const markerElement = document.createElement('div');
          markerElement.className = 'bike-station-marker';
          markerElement.style.cssText = `
            width: 40px;
            height: 40px;
            background: ${getMarkerColor(station)};
            border: 3px solid white;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            position: relative;
            transition: all 0.3s ease;
          `;
          
          // Add bike icon
          markerElement.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="10" rx="2"/>
              <circle cx="12" cy="5" r="2"/>
              <path d="m19 15-3-3 1.5-3h-7l1.5 3-3 3"/>
              <circle cx="17" cy="19" r="2"/>
              <circle cx="7" cy="19" r="2"/>
            </svg>
          `;

          // Add availability badge
          const badge = document.createElement('div');
          badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background: ${station.availableBikes > 0 ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: bold;
            border: 2px solid white;
          `;
          badge.textContent = station.availableBikes.toString();
          markerElement.appendChild(badge);

          // Add hover effect
          markerElement.addEventListener('mouseenter', () => {
            markerElement.style.transform = 'scale(1.2)';
            markerElement.style.zIndex = '1000';
          });
          
          markerElement.addEventListener('mouseleave', () => {
            markerElement.style.transform = 'scale(1)';
            markerElement.style.zIndex = '1';
          });

          // Create marker and add click handler
          const marker = new maplibregl.Marker(markerElement)
            .setLngLat([station.coordinates.lng, station.coordinates.lat])
            .addTo(map);

          // Add popup on click
          markerElement.addEventListener('click', () => {
            props.onStationSelect(station);
            
            // Create popup content
            const popupContent = `
              <div style="padding: 12px; min-width: 200px; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(20px); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                <h3 style="color: white; font-size: 14px; font-weight: bold; margin: 0 0 8px 0;">${station.name}</h3>
                <p style="color: rgba(255,255,255,0.8); font-size: 12px; margin: 0 0 8px 0;">${station.location}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                  <span style="color: rgba(255,255,255,0.7); font-size: 11px;">Tersedia:</span>
                  <span style="color: ${station.availableBikes > 0 ? '#10b981' : '#ef4444'}; font-weight: bold; font-size: 12px;">${station.availableBikes}/${station.totalSpots}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                  <span style="color: rgba(255,255,255,0.7); font-size: 11px;">Battery Avg:</span>
                  <span style="color: #10b981; font-weight: bold; font-size: 12px;">${getAvgBattery(station.batteryLevels)}%</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="color: rgba(255,255,255,0.7); font-size: 11px;">Jarak:</span>
                  <span style="color: rgba(255,255,255,0.9); font-size: 12px;">${station.distance} • ${station.walkingTime} mnt</span>
                </div>
              </div>
            `;

            new maplibregl.Popup({
              closeButton: true,
              closeOnClick: false,
              className: 'bike-station-popup',
              maxWidth: '300px'
            })
            .setLngLat([station.coordinates.lng, station.coordinates.lat])
            .setHTML(popupContent)
            .addTo(map);
          });
        });

        // Fit map to show all stations
        const bounds = new maplibregl.LngLatBounds();
        mockStations.forEach(station => {
          bounds.extend([station.coordinates.lng, station.coordinates.lat]);
        });
        bounds.extend([106.818, -6.292]);
        map.fitBounds(bounds, { padding: 50 });
      });

    } catch (error) {
      console.error('Error loading map:', error);
      setMapError('Gagal memuat MapLibre GL');
      setIsLoading(false);
    }
  };

  // Effect to watch when modal opens
  createEffect(() => {
    console.log('Modal isOpen changed:', props.isOpen, 'map exists:', !!map);
    if (props.isOpen && !map && mapContainer) {
      console.log('Initializing map... container exists:', !!mapContainer);
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        loadMapLibre();
      }, 200);
    } else if (props.isOpen && !mapContainer) {
      console.log('Modal opened but container not ready, waiting...');
      // Try again after a longer delay for container to be ready
      setTimeout(() => {
        if (mapContainer) {
          console.log('Container now ready, initializing map...');
          loadMapLibre();
        } else {
          console.error('Container still not available after delay');
        }
      }, 500);
    }
  });

  onCleanup(() => {
    console.log('Cleaning up map...');
    if (map) {
      map.remove();
      map = null;
    }
    setMapLoaded(false);
    setIsLoading(false);
    setMapError(null);
  });

  const retryLoad = () => {
    console.log('Retrying map load...');
    setMapError(null);
    setIsLoading(true);
    setMapLoaded(false);
    if (map) {
      map.remove();
      map = null;
    }
    setTimeout(() => {
      loadMapLibre();
    }, 100);
  };

  return (
    <Show when={props.isOpen}>
      <div class="fixed inset-0 z-50">
        {/* Enhanced Backdrop */}
        <div 
          class="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={props.onClose}
        />
        
        {/* Map Container */}
        <div class="relative w-full h-full animate-slide-up">
          {/* Header */}
          <div class="absolute top-0 left-0 right-0 z-10 bg-black/20 backdrop-blur-2xl border-b border-white/30 p-4">
            <div class="flex items-center justify-between max-w-md mx-auto">
              <div class="flex items-center space-x-3">
                <button
                  onClick={props.onClose}
                  class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
                >
                  <X size={18} class="text-white" />
                </button>
                <div>
                  <h1 class="font-bold text-white text-lg font-display">Peta Stasiun</h1>
                  <p class="text-white/80 text-xs">Temukan stasiun UNPAM Bike terdekat</p>
                </div>
              </div>
              
              <div class="flex items-center space-x-2">
                <div class="flex items-center space-x-1">
                  <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span class="text-white/70 text-xs">Live</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div 
            ref={(el) => {
              mapContainer = el;
              console.log('Map container ref set:', !!el);
            }}
            class="w-full h-full"
            style="min-height: 100vh;"
          />

          {/* Quick Stats Overlay - Only show when map is loaded */}
          <Show when={mapLoaded()}>
            <div class="absolute bottom-20 left-4 right-4 z-10">
              <div class="bg-white/15 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl max-w-md mx-auto">
                <div class="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div class="flex items-center justify-center space-x-1 mb-1">
                      <Bike size={12} class="text-emerald-400" />
                      <span class="font-bold text-white text-sm">
                        {mockStations.reduce((acc, station) => acc + station.availableBikes, 0)}
                      </span>
                    </div>
                    <p class="text-white/60 text-xs">Tersedia</p>
                  </div>
                  
                  <div>
                    <div class="flex items-center justify-center space-x-1 mb-1">
                      <MapPin size={12} class="text-blue-400" />
                      <span class="font-bold text-white text-sm">{mockStations.length}</span>
                    </div>
                    <p class="text-white/60 text-xs">Stasiun</p>
                  </div>
                  
                  <div>
                    <div class="flex items-center justify-center space-x-1 mb-1">
                      <Battery size={12} class="text-amber-400" />
                      <span class="font-bold text-white text-sm">85%</span>
                    </div>
                    <p class="text-white/60 text-xs">Avg. Battery</p>
                  </div>
                </div>
              </div>
            </div>
          </Show>

          {/* Loading Indicator */}
          <Show when={isLoading() && !mapError()}>
            <div class="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20">
              <div class="text-center">
                <div class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center animate-pulse">
                  <MapPin size={24} class="text-white" />
                </div>
                <h3 class="text-white font-bold mb-2 font-display">Memuat Peta</h3>
                <p class="text-white/70 text-sm">Mencari stasiun UNPAM Bike terdekat...</p>
                <div class="mt-4 flex justify-center">
                  <div class="w-8 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div class="w-full h-full bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </Show>

          {/* Error Indicator */}
          <Show when={mapError()}>
            <div class="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20">
              <div class="text-center">
                <div class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-red-400 to-red-500 rounded-xl flex items-center justify-center">
                  <X size={24} class="text-white" />
                </div>
                <h3 class="text-white font-bold mb-2 font-display">Error Memuat Peta</h3>
                <p class="text-white/70 text-sm mb-4">{mapError()}</p>
                <button
                  onClick={retryLoad}
                  class="py-2 px-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg font-semibold text-white text-sm hover:scale-105 transition-all duration-300"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          </Show>
        </div>
      </div>

      <style>{`
        @import 'maplibre-gl/dist/maplibre-gl.css';
        
        @keyframes uin-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes uin-slide-up {
          from { 
            opacity: 0; 
            transform: translateY(100%); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: uin-fade-in 0.3s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: uin-slide-up 0.5s ease-out forwards;
        }
        
        .font-display {
          font-family: 'Poppins', sans-serif;
        }
        
        /* Map Controls Styling */
        .maplibregl-ctrl-group button {
          background: rgba(255, 255, 255, 0.15) !important;
          backdrop-filter: blur(20px) !important;
          border: 1px solid rgba(255, 255, 255, 0.3) !important;
          color: white !important;
        }
        
        .maplibregl-ctrl-group button:hover {
          background: rgba(255, 255, 255, 0.25) !important;
        }
        
        /* Custom Popup Styling */
        .bike-station-popup .maplibregl-popup-content {
          background: transparent !important;
          padding: 0 !important;
          border-radius: 12px !important;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3) !important;
        }
        
        .bike-station-popup .maplibregl-popup-close-button {
          color: white !important;
          font-size: 16px !important;
          padding: 8px !important;
          right: 8px !important;
          top: 8px !important;
        }
        
        .bike-station-popup .maplibregl-popup-tip {
          border-top-color: rgba(15, 23, 42, 0.95) !important;
        }
      `}</style>
    </Show>
  );
};

export default BikeMapSimple; 