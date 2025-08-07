import { createSignal, For } from 'solid-js';
import { Icon } from '../components/ui/Icon';
import { appState } from '../stores/appStore';

interface SettingItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'toggle' | 'select' | 'action' | 'link';
  value?: boolean | string;
  options?: { label: string; value: string }[];
  action?: () => void;
}

interface SettingSection {
  title: string;
  description?: string;
  items: SettingItem[];
}

export default function Settings() {
  const [notifications, setNotifications] = createSignal(true);
  const [prayerAlerts, setPrayerAlerts] = createSignal(true);
  const [locationSharing, setLocationSharing] = createSignal(true);
  const [ecoReports, setEcoReports] = createSignal(true);
  const [darkMode, setDarkMode] = createSignal(false);
  const [language, setLanguage] = createSignal('id');
  const [voiceGuidance, setVoiceGuidance] = createSignal(true);
  const [selectedUnit, setSelectedUnit] = createSignal('km');

  const settingSections: SettingSection[] = [
    {
      title: 'Akun & Profil',
      description: 'Kelola informasi pribadi Anda',
      items: [
        {
          id: 'profile',
          title: 'Edit Profil',
          description: 'Ubah foto, nama, dan informasi personal',
          icon: 'user',
          type: 'action',
          action: () => console.log('Edit Profile')
        },
        {
          id: 'faculty',
          title: 'Fakultas & Jurusan',
          description: 'Perbarui informasi akademik',
          icon: 'graduation-cap',
          type: 'action',
          action: () => console.log('Update Faculty')
        },
        {
          id: 'verification',
          title: 'Verifikasi Identitas',
          description: 'Lengkapi verifikasi sebagai civitas UNPAM',
          icon: 'shield-check',
          type: 'action',
          action: () => console.log('Identity Verification')
        }
      ]
    },
    {
      title: 'Notifikasi',
      description: 'Atur preferensi pemberitahuan',
      items: [
        {
          id: 'notifications',
          title: 'Notifikasi Push',
          description: 'Terima pemberitahuan tentang perjalanan dan promosi',
          icon: 'bell',
          type: 'toggle',
          value: notifications()
        },
        {
          id: 'prayer-alerts',
          title: 'Pengingat Sholat',
          description: 'Notifikasi waktu sholat saat berkendara',
          icon: 'clock',
          type: 'toggle',
          value: prayerAlerts()
        },
        {
          id: 'eco-reports',
          title: 'Laporan Eco',
          description: 'Ringkasan mingguan dampak lingkungan Anda',
          icon: 'leaf',
          type: 'toggle',
          value: ecoReports()
        },
        {
          id: 'community-updates',
          title: 'Update Komunitas',
          description: 'Pemberitahuan dari challenge dan grup',
          icon: 'users',
          type: 'toggle',
          value: true
        }
      ]
    },
    {
      title: 'Privasi & Keamanan',
      description: 'Kontrol data dan keamanan akun',
      items: [
        {
          id: 'location-sharing',
          title: 'Bagikan Lokasi',
          description: 'Izinkan berbagi lokasi untuk fitur navigasi',
          icon: 'map-pin',
          type: 'toggle',
          value: locationSharing()
        },
        {
          id: 'activity-tracking',
          title: 'Lacak Aktivitas',
          description: 'Simpan riwayat perjalanan untuk statistik',
          icon: 'activity',
          type: 'toggle',
          value: true
        },
        {
          id: 'change-password',
          title: 'Ubah Password',
          description: 'Perbarui kata sandi akun Anda',
          icon: 'lock',
          type: 'action',
          action: () => console.log('Change Password')
        },
        {
          id: 'two-factor',
          title: 'Autentikasi 2 Faktor',
          description: 'Aktifkan keamanan tambahan',
          icon: 'shield',
          type: 'action',
          action: () => console.log('Two Factor Auth')
        },
        {
          id: 'data-export',
          title: 'Ekspor Data',
          description: 'Unduh salinan data pribadi Anda',
          icon: 'download',
          type: 'action',
          action: () => console.log('Export Data')
        }
      ]
    },
    {
      title: 'Preferensi Aplikasi',
      description: 'Sesuaikan pengalaman menggunakan aplikasi',
      items: [
        {
          id: 'language',
          title: 'Bahasa',
          description: 'Pilih bahasa interface aplikasi',
          icon: 'globe',
          type: 'select',
          value: language(),
          options: [
            { label: 'Bahasa Indonesia', value: 'id' },
            { label: 'English', value: 'en' },
            { label: 'العربية', value: 'ar' }
          ]
        },
        {
          id: 'units',
          title: 'Satuan Jarak',
          description: 'Kilometer atau mil untuk pengukuran',
          icon: 'ruler',
          type: 'select',
          value: selectedUnit(),
          options: [
            { label: 'Kilometer (km)', value: 'km' },
            { label: 'Miles (mi)', value: 'mi' }
          ]
        },
        {
          id: 'voice-guidance',
          title: 'Panduan Suara',
          description: 'Instruksi navigasi dengan suara',
          icon: 'volume-2',
          type: 'toggle',
          value: voiceGuidance()
        },
        {
          id: 'dark-mode',
          title: 'Mode Gelap',
          description: 'Gunakan tema gelap untuk aplikasi',
          icon: 'moon',
          type: 'toggle',
          value: darkMode()
        }
      ]
    },
    {
      title: 'Bantuan & Dukungan',
      description: 'Dapatkan bantuan dan informasi',
      items: [
        {
          id: 'help-center',
          title: 'Pusat Bantuan',
          description: 'FAQ dan panduan penggunaan',
          icon: 'help-circle',
          type: 'link'
        },
        {
          id: 'contact-support',
          title: 'Hubungi Dukungan',
          description: 'Chat dengan tim customer service',
          icon: 'message-circle',
          type: 'action',
          action: () => console.log('Contact Support')
        },
        {
          id: 'report-issue',
          title: 'Laporkan Masalah',
          description: 'Kirim feedback atau bug report',
          icon: 'flag',
          type: 'action',
          action: () => console.log('Report Issue')
        },
        {
          id: 'community-guidelines',
          title: 'Panduan Komunitas',
          description: 'Aturan dan etika berkomunitas',
          icon: 'book-open',
          type: 'link'
        }
      ]
    },
    {
      title: 'Tentang',
      description: 'Informasi aplikasi dan legal',
      items: [
        {
          id: 'app-version',
          title: 'Versi Aplikasi',
          description: 'UNPAM Bike v2.1.0 (Build 2024.01)',
          icon: 'smartphone',
          type: 'action',
          action: () => console.log('Check Updates')
        },
        {
          id: 'terms',
          title: 'Syarat & Ketentuan',
          description: 'Ketentuan penggunaan aplikasi',
          icon: 'file-text',
          type: 'link'
        },
        {
          id: 'privacy-policy',
          title: 'Kebijakan Privasi',
          description: 'Cara kami melindungi data Anda',
          icon: 'shield-check',
          type: 'link'
        },
        {
          id: 'open-source',
          title: 'Open Source Licenses',
          description: 'Lisensi komponen open source',
          icon: 'code',
          type: 'link'
        }
      ]
    }
  ];

  const handleToggle = (id: string, currentValue: boolean) => {
    switch (id) {
      case 'notifications':
        setNotifications(!currentValue);
        break;
      case 'prayer-alerts':
        setPrayerAlerts(!currentValue);
        break;
      case 'location-sharing':
        setLocationSharing(!currentValue);
        break;
      case 'eco-reports':
        setEcoReports(!currentValue);
        break;
      case 'dark-mode':
        setDarkMode(!currentValue);
        break;
      case 'voice-guidance':
        setVoiceGuidance(!currentValue);
        break;
    }
  };

  const user = () => ({
      ...appState.user,
      nim: '221011750xxx',
      faculty: 'Fakultas Ilmu Komputer',
      status: 'Mahasiswa Aktif',
      ecoLevel: 5
    });
  

  const handleSelect = (id: string, value: string) => {
    switch (id) {
      case 'language':
        setLanguage(value);
        break;
      case 'units':
        setSelectedUnit(value);
        break;
    }
  };

  const getSettingValue = (item: SettingItem) => {
    switch (item.id) {
      case 'notifications': return notifications();
      case 'prayer-alerts': return prayerAlerts();
      case 'location-sharing': return locationSharing();
      case 'eco-reports': return ecoReports();
      case 'dark-mode': return darkMode();
      case 'voice-guidance': return voiceGuidance();
      case 'language': return language();
      case 'units': return selectedUnit();
      default: return item.value;
    }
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
              <h1 class="text-xl font-bold text-slate-900">Pengaturan</h1>
              <p class="text-sm text-slate-600">Kelola preferensi aplikasi</p>
            </div>
          </div>
          <button class="p-2 rounded-xl bg-blue-500/10 backdrop-blur-sm border border-blue-200 shadow-lg">
            <Icon name="settings" class="w-5 h-5 text-blue-600" />
          </button>
        </div>
      </div>

      <div class="p-4 space-y-6">
        {/* User Info Card */}
        <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
          <div class="flex items-center space-x-4">
            <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Icon name="user" class="w-8 h-8 text-white" />
            </div>
            <div class="flex-1">
              <h2 class="text-lg font-bold">{user().name}</h2>
              <p class="text-emerald-100">{user().faculty} • {user().nim}</p>
              <div class="flex items-center space-x-4 mt-2">
                <div class="flex items-center space-x-1">
                  <Icon name="star" class="w-4 h-4 text-amber-300" />
                  <span class="text-sm">Eco Warrior</span>
                </div>
                <div class="flex items-center space-x-1">
                  <Icon name="shield-check" class="w-4 h-4 text-emerald-200" />
                  <span class="text-sm">Terverifikasi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <For each={settingSections}>
          {(section) => (
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <div class="mb-4">
                <h3 class="text-lg font-semibold text-slate-900">{section.title}</h3>
                {section.description && (
                  <p class="text-sm text-slate-600 mt-1">{section.description}</p>
                )}
              </div>
              
              <div class="space-y-4">
                <For each={section.items}>
                  {(item) => (
                    <div class="flex items-center justify-between p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-200">
                      <div class="flex items-center space-x-3 flex-1">
                        <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                          <Icon name={item.icon} class="w-5 h-5 text-white" />
                        </div>
                        <div class="flex-1">
                          <h4 class="font-medium text-slate-900">{item.title}</h4>
                          <p class="text-sm text-slate-600">{item.description}</p>
                        </div>
                      </div>
                      
                      <div class="ml-4">
                        {/* Toggle Switch */}
                        {item.type === 'toggle' && (
                          <button
                            onClick={() => handleToggle(item.id, getSettingValue(item) as boolean)}
                            class={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              getSettingValue(item) ? 'bg-emerald-500' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              class={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                getSettingValue(item) ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        )}
                        
                        {/* Select Dropdown */}
                        {item.type === 'select' && (
                          <select
                            value={getSettingValue(item) as string}
                            onChange={(e) => handleSelect(item.id, e.currentTarget.value)}
                            class="px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                          >
                            <For each={item.options}>
                              {(option) => (
                                <option value={option.value}>{option.label}</option>
                              )}
                            </For>
                          </select>
                        )}
                        
                        {/* Action Button */}
                        {(item.type === 'action' || item.type === 'link') && (
                          <button
                            onClick={item.action}
                            class="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:text-blue-700 transition-colors"
                          >
                            <Icon name="chevron-right" class="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>
          )}
        </For>

        {/* Storage & Data Usage */}
        <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
          <h3 class="text-lg font-semibold text-slate-900 mb-4">Storage & Data</h3>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-slate-900">Cache Data</h4>
                <p class="text-sm text-slate-600">Data sementara aplikasi</p>
              </div>
              <div class="text-right">
                <div class="text-lg font-bold text-slate-900">128 MB</div>
                <button class="text-sm text-red-600 hover:text-red-700 transition-colors">
                  Hapus Cache
                </button>
              </div>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-slate-900">Offline Maps</h4>
                <p class="text-sm text-slate-600">Peta area kampus</p>
              </div>
              <div class="text-right">
                <div class="text-lg font-bold text-slate-900">45 MB</div>
                <button class="text-sm text-blue-600 hover:text-blue-700 transition-colors">
                  Update
                </button>
              </div>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-medium text-slate-900">Ride History</h4>
                <p class="text-sm text-slate-600">Data perjalanan tersimpan</p>
              </div>
              <div class="text-right">
                <div class="text-lg font-bold text-slate-900">2.3 MB</div>
                <button class="text-sm text-slate-600 hover:text-slate-700 transition-colors">
                  Kelola
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency & Safety */}
        <div class="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-xl">
          <div class="flex items-center space-x-3 mb-4">
            <Icon name="shield-alert" class="w-6 h-6" />
            <h3 class="text-lg font-bold">Keamanan & Darurat</h3>
          </div>
          
          <div class="space-y-3">
            <div class="flex items-center justify-between p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <div>
                <h4 class="font-medium">Kontak Darurat</h4>
                <p class="text-red-100 text-sm">Hubungi security kampus</p>
              </div>
              <button class="px-4 py-2 bg-white text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors">
                Setting
              </button>
            </div>
            
            <div class="flex items-center justify-between p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <div>
                <h4 class="font-medium">SOS Button</h4>
                <p class="text-red-100 text-sm">Tombol panic saat berkendara</p>
              </div>
              <div class="relative inline-flex h-6 w-11 items-center rounded-full bg-white/30">
                <span class="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
          <h3 class="text-lg font-semibold text-slate-900 mb-4">Aksi Akun</h3>
          
          <div class="space-y-3">
            <button class="w-full flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors">
              <div class="flex items-center space-x-3">
                <Icon name="log-out" class="w-5 h-5 text-amber-600" />
                <div class="text-left">
                  <h4 class="font-medium text-amber-900">Keluar</h4>
                  <p class="text-sm text-amber-700">Logout dari akun ini</p>
                </div>
              </div>
              <Icon name="chevron-right" class="w-4 h-4 text-amber-600" />
            </button>
            
            <button class="w-full flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors">
              <div class="flex items-center space-x-3">
                <Icon name="trash-2" class="w-5 h-5 text-red-600" />
                <div class="text-left">
                  <h4 class="font-medium text-red-900">Hapus Akun</h4>
                  <p class="text-sm text-red-700">Permanen hapus semua data</p>
                </div>
              </div>
              <Icon name="chevron-right" class="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>

        {/* App Info */}
        <div class="text-center py-6">
          <div class="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 rounded-full">
            <Icon name="heart" class="w-4 h-4 text-red-500" />
            <span class="text-sm text-slate-600">
              Dibuat dengan ❤️ untuk civitas UNPAM Jakarta
            </span>
          </div>
          <p class="text-xs text-slate-500 mt-2">
            © 2024 Universitas Pamulang
          </p>
        </div>
      </div>
    </div>
  );
}