import { Component, createSignal, Show, onMount, onCleanup } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import { 
  QrCode,
  Camera,
  ArrowLeft,
  Zap,
  CheckCircle,
  AlertCircle,
  X,
  Flashlight,
  RotateCcw,
  MapPin,
  Battery,
  Clock,
  Shield,
  Bike,
  Leaf,
  Info,
  CameraOff
} from 'lucide-solid';

interface ScannedBike {
  id: string;
  model: string;
  batteryLevel: number;
  location: string;
  condition: 'excellent' | 'good' | 'maintenance';
  estimatedRange: number;
}

const QRScanner: Component = () => {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = createSignal(true);
  const [scanResult, setScanResult] = createSignal<ScannedBike | null>(null);
  const [isProcessing, setIsProcessing] = createSignal(false);
  const [flashlightOn, setFlashlightOn] = createSignal(false);
  const [hasPermission, setHasPermission] = createSignal<boolean | null>(null);
  const [scanError, setScanError] = createSignal<string | null>(null);
  const [currentTime, setCurrentTime] = createSignal(new Date());

  // Mock scan animation progress
  const [scanProgress, setScanProgress] = createSignal(0);
  let progressInterval: NodeJS.Timeout;

  onMount(() => {
    // Simulate camera permission request
    requestCameraPermission();
    
    // Update time
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    onCleanup(() => {
      clearInterval(timeInterval);
      if (progressInterval) clearInterval(progressInterval);
    });
  });

  const requestCameraPermission = async () => {
    // Simulate permission request
    setTimeout(() => {
      setHasPermission(true);
      startScanAnimation();
    }, 1000);
  };

  const startScanAnimation = () => {
    setScanProgress(0);
    progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const simulateQRScan = () => {
    setIsProcessing(true);
    setScanError(null);
    
    // Simulate scanning process
    setTimeout(() => {
      const mockBike: ScannedBike = {
        id: 'UB-2024-001',
        model: 'UNPAM EcoBike Pro',
        batteryLevel: 87,
        location: 'Fakultas Sains & Teknologi',
        condition: 'excellent',
        estimatedRange: 25
      };
      
      setScanResult(mockBike);
      setIsScanning(false);
      setIsProcessing(false);
    }, 2000);
  };

  const unlockBike = () => {
    navigate(`/active-ride?bike=${scanResult()?.id}`);
  };

  const retryScanning = () => {
    setScanResult(null);
    setScanError(null);
    setIsScanning(true);
    startScanAnimation();
  };

  const getBatteryColor = (level: number) => {
    if (level >= 80) return 'text-emerald-400';
    if (level >= 50) return 'text-amber-400';
    return 'text-red-400';
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'text-emerald-400';
      case 'good': return 'text-blue-400';
      case 'maintenance': return 'text-amber-400';
      default: return 'text-slate-400';
    }
  };

  const getConditionText = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'Sangat Baik';
      case 'good': return 'Baik';
      case 'maintenance': return 'Maintenance';
      default: return 'Unknown';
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
              <h1 class="font-bold text-white text-lg font-display">QR Scanner</h1>
              <p class="text-white/80 text-xs">Pindai QR code pada sepeda</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-2">
            <Show when={isScanning()}>
              <button
                onClick={() => setFlashlightOn(!flashlightOn())}
                class={`p-2 backdrop-blur-xl rounded-full border border-white/30 transition-all duration-300 ${
                  flashlightOn() ? 'bg-amber-500/30' : 'bg-white/15 hover:bg-white/25'
                }`}
              >
                <Flashlight size={16} class={flashlightOn() ? 'text-amber-300' : 'text-white'} />
              </button>
            </Show>
            
            <button
              onClick={() => navigate('/dashboard')}
              class="p-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 hover:bg-white/25 transition-all duration-300"
            >
              <X size={16} class="text-white" />
            </button>
          </div>
        </div>

        {/* Camera Permission State */}
        <Show when={hasPermission() === false}>
          <div class="flex-1 flex items-center justify-center p-4">
            <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl text-center max-w-sm">
              <div class="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
                <CameraOff size={24} class="text-red-400" />
              </div>
              <h3 class="font-bold text-white text-lg mb-2">Izin Kamera Diperlukan</h3>
              <p class="text-white/80 text-sm mb-4">
                Untuk memindai QR code sepeda, aplikasi memerlukan akses ke kamera Anda.
              </p>
              <button
                onClick={requestCameraPermission}
                class="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg font-semibold text-white text-sm transition-all duration-300 hover:scale-105"
              >
                Berikan Izin Kamera
              </button>
            </div>
          </div>
        </Show>

        {/* Loading Permission State */}
        <Show when={hasPermission() === null}>
          <div class="flex-1 flex items-center justify-center p-4">
            <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-6 border border-white/30 shadow-2xl text-center">
              <div class="w-12 h-12 mx-auto mb-4 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
              <p class="text-white/80 text-sm">Mengakses kamera...</p>
            </div>
          </div>
        </Show>

        {/* Main Scanner Interface */}
        <Show when={hasPermission() === true}>
          <div class="px-4">
            {/* Scanning State */}
            <Show when={isScanning()}>
              <div class="animate-slide-up">
                {/* Camera Preview Placeholder */}
                <div class="relative bg-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/30 shadow-2xl mb-4" style="aspect-ratio: 4/3;">
                  {/* Simulated Camera Feed */}
                  <div class="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
                    <div class="absolute inset-0 opacity-20">
                      <div class="w-full h-full" style={{
                        "background-image": `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
                        "background-size": "40px 40px"
                      }}></div>
                    </div>
                  </div>

                  {/* Scanning Overlay */}
                  <div class="absolute inset-0 flex items-center justify-center">
                    <div class="relative">
                      {/* QR Scan Frame */}
                      <div class="w-48 h-48 border-2 border-white/50 rounded-2xl relative">
                        {/* Corner indicators */}
                        <div class="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-amber-400 rounded-tl-lg"></div>
                        <div class="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-amber-400 rounded-tr-lg"></div>
                        <div class="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-amber-400 rounded-bl-lg"></div>
                        <div class="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-amber-400 rounded-br-lg"></div>

                        {/* Scanning line animation */}
                        <div class="absolute inset-0 overflow-hidden rounded-2xl">
                          <div 
                            class="w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-lg shadow-amber-400/50 animate-scan-line"
                            style={`top: ${scanProgress()}%`}
                          ></div>
                        </div>

                        {/* Center guide */}
                        <div class="absolute inset-0 flex items-center justify-center">
                          <div class="w-8 h-8 border border-white/50 rounded-lg flex items-center justify-center">
                            <QrCode size={16} class="text-white/70" />
                          </div>
                        </div>
                      </div>

                      {/* Scanning progress indicator */}
                      <div class="absolute -bottom-12 left-1/2 transform -translate-x-1/2 mb-4">
                        <div class="bg-white/15 backdrop-blur-xl rounded-full px-4 py-2 border border-white/30">
                          <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                            <span class="text-white text-xs font-medium">Mencari QR Code...</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Flashlight indicator */}
                  <Show when={flashlightOn()}>
                    <div class="absolute top-4 right-4">
                      <div class="bg-amber-500/30 backdrop-blur-xl rounded-full px-3 py-1 border border-amber-400/50">
                        <div class="flex items-center space-x-1">
                          <Flashlight size={12} class="text-amber-300" />
                          <span class="text-amber-300 text-xs font-medium">Flash On</span>
                        </div>
                      </div>
                    </div>
                  </Show>
                </div>

                {/* Instructions */}
                <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg mb-4">
                  <div class="flex items-center space-x-3 mb-3">
                    <div class="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <Info size={14} class="text-blue-400" />
                    </div>
                    <h3 class="font-semibold text-white text-sm">Cara Memindai QR Code</h3>
                  </div>
                  <div class="space-y-2 text-xs text-white/80">
                    <p>• Arahkan kamera ke QR code pada sepeda</p>
                    <p>• Pastikan QR code berada dalam frame</p>
                    <p>• Tunggu hingga QR code terbaca otomatis</p>
                    <p>• Gunakan flash jika pencahayaan kurang</p>
                  </div>
                </div>

                {/* Mock Manual Scan Button */}
                <button
                  onClick={simulateQRScan}
                  disabled={isProcessing()}
                  class={`w-full py-4 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    isProcessing()
                      ? 'bg-white/20 text-white/60 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white shadow-lg hover:scale-105'
                  }`}
                >
                  <Show when={isProcessing()} fallback={
                    <div class="flex items-center justify-center space-x-2">
                      <QrCode size={16} />
                      <span>Simulasi Scan QR</span>
                    </div>
                  }>
                    <div class="flex items-center justify-center space-x-2">
                      <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Memproses...</span>
                    </div>
                  </Show>
                </button>
              </div>
            </Show>

            {/* Scan Result State */}
            <Show when={scanResult()}>
              <div class="animate-slide-up">
                {/* Success Header */}
                <div class="text-center mb-4">
                  <div class="w-16 h-16 mx-auto mb-3 bg-emerald-500/20 rounded-full flex items-center justify-center animate-scale-in">
                    <CheckCircle size={24} class="text-emerald-400" />
                  </div>
                  <h2 class="font-bold text-white text-lg mb-1">QR Code Berhasil Dipindai! ✨</h2>
                  <p class="text-white/80 text-sm">Sepeda ditemukan dan siap digunakan</p>
                </div>

                {/* Bike Information */}
                <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl mb-4">
                  <div class="flex items-center space-x-3 mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Bike size={20} class="text-white" />
                    </div>
                    <div class="flex-1">
                      <h3 class="font-bold text-white text-sm">{scanResult()?.model}</h3>
                      <p class="text-white/70 text-xs">ID: {scanResult()?.id}</p>
                    </div>
                    <div class="text-right">
                      <div class="flex items-center space-x-1 mb-1">
                        <Battery size={12} class={getBatteryColor(scanResult()?.batteryLevel || 0)} />
                        <span class={`font-bold text-xs ${getBatteryColor(scanResult()?.batteryLevel || 0)}`}>
                          {scanResult()?.batteryLevel}%
                        </span>
                      </div>
                      <p class="text-white/60 text-xs">
                        ~{scanResult()?.estimatedRange}km jangkauan
                      </p>
                    </div>
                  </div>

                  {/* Bike Status Grid */}
                  <div class="grid grid-cols-2 gap-3 mb-4">
                    <div class="bg-white/10 rounded-lg p-3 text-center">
                      <div class="flex items-center justify-center space-x-1 mb-1">
                        <Shield size={12} class={getConditionColor(scanResult()?.condition || '')} />
                        <span class={`font-semibold text-xs ${getConditionColor(scanResult()?.condition || '')}`}>
                          {getConditionText(scanResult()?.condition || '')}
                        </span>
                      </div>
                      <p class="text-white/60 text-xs">Kondisi</p>
                    </div>
                    
                    <div class="bg-white/10 rounded-lg p-3 text-center">
                      <div class="flex items-center justify-center space-x-1 mb-1">
                        <MapPin size={12} class="text-blue-400" />
                        <span class="font-semibold text-blue-400 text-xs">50m</span>
                      </div>
                      <p class="text-white/60 text-xs">Jarak</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div class="bg-emerald-500/20 rounded-lg p-3 border border-emerald-400/30">
                    <div class="flex items-center space-x-2">
                      <MapPin size={14} class="text-emerald-300" />
                      <div>
                        <p class="font-semibold text-emerald-300 text-xs">Lokasi Sepeda</p>
                        <p class="text-white/80 text-xs">{scanResult()?.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Safety Checklist */}
                <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-4 border border-white/30 shadow-lg mb-4">
                  <h4 class="font-semibold text-white text-sm mb-3 flex items-center">
                    <Shield size={14} class="mr-2 text-amber-300" />
                    Checklist Keselamatan
                  </h4>
                  <div class="space-y-2">
                    <div class="flex items-center space-x-2">
                      <div class="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={10} class="text-white" />
                      </div>
                      <span class="text-white/80 text-xs">Rem berfungsi dengan baik</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={10} class="text-white" />
                      </div>
                      <span class="text-white/80 text-xs">Ban dalam kondisi baik</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={10} class="text-white" />
                      </div>
                      <span class="text-white/80 text-xs">Baterai cukup untuk perjalanan</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div class="space-y-3">
                  <button
                    onClick={unlockBike}
                    class="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 rounded-xl font-bold text-white text-sm shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <div class="flex items-center justify-center space-x-2">
                      <Zap size={16} />
                      <span>Unlock & Mulai Berkendara</span>
                    </div>
                  </button>
                  
                  <button
                    onClick={retryScanning}
                    class="w-full py-3 px-6 bg-white/15 backdrop-blur-xl border border-white/30 rounded-xl font-semibold text-white text-sm hover:bg-white/25 transition-all duration-300"
                  >
                    <div class="flex items-center justify-center space-x-2">
                      <RotateCcw size={14} />
                      <span>Scan Sepeda Lain</span>
                    </div>
                  </button>
                </div>
              </div>
            </Show>

            {/* Error State */}
            <Show when={scanError()}>
              <div class="text-center animate-slide-up">
                <div class="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
                  <AlertCircle size={24} class="text-red-400" />
                </div>
                <h3 class="font-bold text-white text-lg mb-2">Scanning Gagal</h3>
                <p class="text-white/80 text-sm mb-6">{scanError()}</p>
                <button
                  onClick={retryScanning}
                  class="py-3 px-6 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl font-semibold text-white text-sm hover:scale-105 transition-all duration-300"
                >
                  Coba Lagi
                </button>
              </div>
            </Show>
          </div>
        </Show>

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
        
        @keyframes uin-scale-in {
          from { 
            opacity: 0; 
            transform: scale(0.8); 
          }
          to { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        
        @keyframes uin-scan-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(19200%); }
        }
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: uin-slide-down 0.6s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: uin-scale-in 0.5s ease-out forwards;
        }
        
        .animate-scan-line {
          animation: uin-scan-line 2s linear infinite;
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

export default QRScanner; 