import { createSignal, For, Show } from 'solid-js';
import { Icon } from '../components/ui/Icon';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
  helpful: number;
}

interface TutorialStep {
  title: string;
  description: string;
  icon: string;
}

interface Tutorial {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: TutorialStep[];
  videoUrl?: string;
}

interface SupportContact {
  type: string;
  title: string;
  description: string;
  contact: string;
  availability: string;
  icon: string;
  urgent?: boolean;
}

export default function HelpCenter() {
  const [activeTab, setActiveTab] = createSignal('faq');
  const [searchQuery, setSearchQuery] = createSignal('');
  const [selectedCategory, setSelectedCategory] = createSignal('all');
  const [expandedFAQ, setExpandedFAQ] = createSignal<string | null>(null);

  const tabs = [
    { id: 'faq', label: 'FAQ', icon: 'help-circle' },
    { id: 'tutorials', label: 'Tutorial', icon: 'play-circle' },
    { id: 'contact', label: 'Kontak', icon: 'message-circle' },
    { id: 'guides', label: 'Panduan', icon: 'book-open' }
  ];

  const faqCategories = [
    { value: 'all', label: 'Semua' },
    { value: 'getting-started', label: 'Memulai' },
    { value: 'bike-usage', label: 'Penggunaan Sepeda' },
    { value: 'payment', label: 'Pembayaran' },
    { value: 'safety', label: 'Keamanan' },
    { value: 'prayer', label: 'Ibadah' },
    { value: 'technical', label: 'Teknis' }
  ];

  const mockFAQs: FAQItem[] = [
    {
      id: 'faq1',
      question: 'Bagaimana cara menggunakan UNPAM Bike untuk pertama kali?',
      answer: 'Untuk menggunakan UNPAM Bike: 1) Download aplikasi UNPAM Bike, 2) Daftar menggunakan email UNPAM Tangsel Anda, 3) Verifikasi identitas sebagai civitas akademika, 4) Top up saldo minimal Rp 10.000, 5) Temukan sepeda terdekat di peta, 6) Scan QR code pada sepeda, 7) Mulai perjalanan Anda! Pastikan Anda sudah membaca panduan keselamatan sebelum berkendara.',
      category: 'getting-started',
      tags: ['registrasi', 'pemula', 'panduan'],
      helpful: 45
    },
    {
      id: 'faq2',
      question: 'Apa yang harus dilakukan jika waktu sholat tiba saat sedang berkendara?',
      answer: 'UNPAM Bike mendukung nilai-nilai Islam! Ketika waktu sholat tiba, aplikasi akan memberikan notifikasi dan menunjukkan masjid atau musholla terdekat. Anda dapat: 1) Pause perjalanan (tidak dikenakan biaya selama pause), 2) Parkir sepeda di area aman dekat tempat ibadah, 3) Menunaikan sholat, 4) Lanjutkan perjalanan. Fitur ini otomatis aktif dan akan memberikan bonus eco points untuk setiap jeda sholat.',
      category: 'prayer',
      tags: ['sholat', 'ibadah', 'pause'],
      helpful: 67
    },
    {
      id: 'faq3',
      question: 'Berapa tarif penggunaan UNPAM Bike?',
      answer: 'Tarif UNPAM Bike sangat terjangkau: Rp 2.000 untuk 15 menit pertama, kemudian Rp 1.000 per 10 menit berikutnya. Berlaku tarif khusus civitas UNPAM (50% lebih murah dari tarif umum). Tersedia juga paket berlangganan: Harian (Rp 15.000), Mingguan (Rp 50.000), Bulanan (Rp 150.000). Jeda sholat GRATIS dan tidak dihitung dalam waktu perjalanan.',
      category: 'payment',
      tags: ['tarif', 'harga', 'biaya'],
      helpful: 52
    },
    {
      id: 'faq4',
      question: 'Bagaimana jika sepeda rusak atau battery habis di tengah perjalanan?',
      answer: 'Jangan panic! Ikuti langkah ini: 1) Tekan tombol "Report Issue" di aplikasi, 2) Pilih jenis masalah (battery habis/kerusakan), 3) Foto kondisi sepeda, 4) Tim maintenance akan segera datang, 5) Anda akan dipindahkan ke sepeda pengganti secara gratis, atau 6) Perjalanan akan diakhiri tanpa biaya tambahan. Tim kami standby 24/7 di area kampus.',
      category: 'technical',
      tags: ['battery', 'rusak', 'emergency'],
      helpful: 38
    },
    {
      id: 'faq5',
      question: 'Dimana saja bisa parkir sepeda UNPAM Bike?',
      answer: 'Sepeda UNPAM Bike dapat diparkir di: 1) Stasiun resmi UNPAM Bike (ditandai dengan logo), 2) Area parkir sepeda di setiap fakultas, 3) Dekat masjid/musholla kampus, 4) Area yang tidak mengganggu akses jalan. HINDARI: parkir di dalam gedung, area darurat, atau tempat yang menghalangi akses. Aplikasi akan menunjukkan zona parkir yang direkomendasikan.',
      category: 'bike-usage',
      tags: ['parkir', 'stasiun', 'lokasi'],
      helpful: 29
    },
    {
      id: 'faq6',
      question: 'Apakah ada tips keselamatan berkendara di kampus?',
      answer: 'Safety first! Tips keselamatan: 1) Selalu gunakan helm (disediakan di setiap sepeda), 2) Patuhi rambu lalu lintas kampus, 3) Gunakan bell sepeda saat melewati pejalan kaki, 4) Hindari berkendara saat hujan deras, 5) Gunakan lampu sepeda saat sore/malam, 6) Jaga jarak aman dengan kendaraan lain, 7) Gunakan fitur SOS jika darurat. Kecepatan maksimal dibatasi 25 km/jam untuk keamanan.',
      category: 'safety',
      tags: ['helm', 'keselamatan', 'tips'],
      helpful: 73
    }
  ];

  const mockTutorials: Tutorial[] = [
    {
      id: 'tut1',
      title: 'Cara Menggunakan UNPAM Bike untuk Pemula',
      description: 'Panduan lengkap dari registrasi hingga perjalanan pertama',
      duration: '5 menit',
      difficulty: 'beginner',
      steps: [
        {
          title: 'Download & Registrasi',
          description: 'Install aplikasi dan daftar dengan email UNPAM Tangsel',
          icon: 'smartphone'
        },
        {
          title: 'Verifikasi Identitas',
          description: 'Upload foto KTM dan dokumen sebagai civitas akademika',
          icon: 'shield-check'
        },
        {
          title: 'Top Up Saldo',
          description: 'Isi saldo minimal Rp 10.000 untuk mulai berkendara',
          icon: 'credit-card'
        },
        {
          title: 'Temukan Sepeda',
          description: 'Gunakan peta untuk mencari sepeda terdekat',
          icon: 'map-pin'
        },
        {
          title: 'Scan & Mulai',
          description: 'Scan QR code dan nikmati perjalanan Anda!',
          icon: 'qr-code'
        }
      ]
    },
    {
      id: 'tut2',
      title: 'Fitur Sholat & Jeda Ibadah',
      description: 'Cara menggunakan fitur reminder sholat dan pause otomatis',
      duration: '3 menit',
      difficulty: 'beginner',
      steps: [
        {
          title: 'Setting Pengingat',
          description: 'Aktifkan notifikasi waktu sholat di pengaturan',
          icon: 'bell'
        },
        {
          title: 'Ketika Notifikasi Muncul',
          description: 'Aplikasi akan memberi tahu waktu sholat dan lokasi terdekat',
          icon: 'clock'
        },
        {
          title: 'Pause Perjalanan',
          description: 'Tap tombol pause untuk menghentikan hitungan biaya',
          icon: 'pause'
        },
        {
          title: 'Parkir Aman',
          description: 'Parkir sepeda di area yang aman dekat tempat ibadah',
          icon: 'lock'
        },
        {
          title: 'Lanjutkan Perjalanan',
          description: 'Setelah sholat, scan QR code untuk melanjutkan',
          icon: 'play'
        }
      ]
    },
    {
      id: 'tut3',
      title: 'Mendapatkan Eco Points Maksimal',
      description: 'Tips dan trik untuk mengumpulkan points dan rewards',
      duration: '4 menit',
      difficulty: 'intermediate',
      steps: [
        {
          title: 'Perjalanan Rutin',
          description: 'Gunakan sepeda setiap hari untuk bonus konsistensi',
          icon: 'calendar'
        },
        {
          title: 'Jeda Sholat',
          description: 'Dapatkan bonus 25 poin untuk setiap jeda sholat',
          icon: 'star'
        },
        {
          title: 'Ikut Challenge',
          description: 'Bergabung dengan challenge komunitas untuk poin besar',
          icon: 'trophy'
        },
        {
          title: 'Referral Teman',
          description: 'Ajak teman dan dapatkan 100 poin per referral',
          icon: 'users'
        },
        {
          title: 'Tukar Rewards',
          description: 'Gunakan poin untuk voucher dan merchandise',
          icon: 'gift'
        }
      ]
    }
  ];

  const supportContacts: SupportContact[] = [
    {
      type: 'emergency',
      title: 'Emergency Hotline',
      description: 'Untuk keadaan darurat saat berkendara',
      contact: '(021) 911-BIKE',
      availability: '24/7',
      icon: 'phone',
      urgent: true
    },
    {
      type: 'whatsapp',
      title: 'WhatsApp Support',
      description: 'Chat langsung dengan customer service',
      contact: '+62 812-3456-7890',
      availability: '06:00 - 22:00 WIB',
      icon: 'message-circle'
    },
    {
      type: 'email',
      title: 'Email Support',
      description: 'Untuk pertanyaan non-urgent dan feedback',
      contact: 'support@uinbike.ac.id',
      availability: 'Respon dalam 24 jam',
      icon: 'mail'
    },
    {
      type: 'office',
      title: 'Kantor UNPAM Bike',
      description: 'Kunjungi kantor untuk bantuan langsung',
      contact: 'Gedung Rektorat Lt. 1',
      availability: 'Senin-Jumat 08:00-16:00',
      icon: 'map-pin'
    }
  ];

  const filteredFAQs = () => {
    let filtered = mockFAQs;
    
    if (selectedCategory() !== 'all') {
      filtered = filtered.filter(faq => faq.category === selectedCategory());
    }
    
    if (searchQuery()) {
      filtered = filtered.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery().toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery().toLowerCase()) ||
        faq.tags.some(tag => tag.toLowerCase().includes(searchQuery().toLowerCase()))
      );
    }
    
    return filtered;
  };

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ() === id ? null : id);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-amber-100 text-amber-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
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
              <h1 class="text-xl font-bold text-slate-900">Pusat Bantuan</h1>
              <p class="text-sm text-slate-600">Temukan jawaban yang Anda butuhkan</p>
            </div>
          </div>
          <button class="p-2 rounded-xl bg-blue-500/10 backdrop-blur-sm border border-blue-200 shadow-lg">
            <Icon name="help-circle" class="w-5 h-5 text-blue-600" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div class="p-4">
        <div class="relative">
          <Icon name="search" class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari bantuan, FAQ, atau tutorial..."
            value={searchQuery()}
            onInput={(e) => setSearchQuery(e.currentTarget.value)}
            class="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-xl"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div class="px-4 mb-6">
        <div class="grid grid-cols-2 gap-3">
          <button class="flex items-center space-x-3 p-4 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            <Icon name="phone" class="w-6 h-6" />
            <div class="text-left">
              <div class="font-semibold">Emergency</div>
              <div class="text-red-100 text-sm">911-BIKE</div>
            </div>
          </button>
          <button class="flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            <Icon name="message-circle" class="w-6 h-6" />
            <div class="text-left">
              <div class="font-semibold">Live Chat</div>
              <div class="text-emerald-100 text-sm">Online</div>
            </div>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div class="bg-white/70 backdrop-blur-xl border-b border-white/20 px-4 py-2">
        <div class="flex space-x-1">
          <For each={tabs}>
            {(tab) => (
              <button
                onClick={() => setActiveTab(tab.id)}
                class={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all duration-300 ${
                  activeTab() === tab.id
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <Icon name={tab.icon} class="w-4 h-4" />
                <span class="text-sm font-medium">{tab.label}</span>
              </button>
            )}
          </For>
        </div>
      </div>

      <div class="p-4 space-y-6">
        {/* FAQ Section */}
        {activeTab() === 'faq' && (
          <>
            {/* Category Filter */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
              <h3 class="font-semibold text-slate-900 mb-3">Kategori</h3>
              <div class="grid grid-cols-2 gap-2">
                <For each={faqCategories}>
                  {(category) => (
                    <button
                      onClick={() => setSelectedCategory(category.value)}
                      class={`p-2 rounded-lg text-sm transition-all duration-300 ${
                        selectedCategory() === category.value
                          ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                          : 'bg-white/50 text-slate-700 hover:bg-blue-50'
                      }`}
                    >
                      {category.label}
                    </button>
                  )}
                </For>
              </div>
            </div>

            {/* FAQ List */}
            <div class="space-y-4">
              <For each={filteredFAQs()}>
                {(faq) => (
                  <div class="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl overflow-hidden">
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      class="w-full p-4 text-left hover:bg-white/50 transition-colors"
                    >
                      <div class="flex items-center justify-between">
                        <h4 class="font-medium text-slate-900 pr-4">{faq.question}</h4>
                        <Icon 
                          name="chevron-down" 
                          class={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                            expandedFAQ() === faq.id ? 'rotate-180' : ''
                          }`} 
                        />
                      </div>
                    </button>
                    
                    <Show when={expandedFAQ() === faq.id}>
                      <div class="px-4 pb-4">
                        <p class="text-slate-700 leading-relaxed mb-4">{faq.answer}</p>
                        
                        <div class="flex items-center justify-between">
                          <div class="flex flex-wrap gap-2">
                            <For each={faq.tags}>
                              {(tag) => (
                                <span class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                  #{tag}
                                </span>
                              )}
                            </For>
                          </div>
                          
                          <div class="flex items-center space-x-2">
                            <span class="text-sm text-slate-500">Membantu?</span>
                            <button class="flex items-center space-x-1 px-2 py-1 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                              <Icon name="thumbs-up" class="w-4 h-4" />
                              <span class="text-sm">{faq.helpful}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </Show>
                  </div>
                )}
              </For>
            </div>
          </>
        )}

        {/* Tutorials Section */}
        {activeTab() === 'tutorials' && (
          <>
            <div class="space-y-4">
              <For each={mockTutorials}>
                {(tutorial) => (
                  <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex-1">
                        <h3 class="font-semibold text-slate-900 mb-2">{tutorial.title}</h3>
                        <p class="text-slate-600 text-sm mb-3">{tutorial.description}</p>
                        
                        <div class="flex items-center space-x-3">
                          <span class={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                            {tutorial.difficulty === 'beginner' ? 'Pemula' : 
                             tutorial.difficulty === 'intermediate' ? 'Menengah' : 'Lanjutan'}
                          </span>
                          <span class="text-sm text-slate-500">{tutorial.duration}</span>
                        </div>
                      </div>
                      
                      <button class="p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors">
                        <Icon name="play" class="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div class="space-y-3">
                      <For each={tutorial.steps}>
                        {(step, index) => (
                          <div class="flex items-center space-x-3 p-3 bg-white/50 rounded-xl">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span class="text-blue-600 font-bold text-sm">{index() + 1}</span>
                            </div>
                            <div class="flex-1">
                              <h4 class="font-medium text-slate-900 text-sm">{step.title}</h4>
                              <p class="text-slate-600 text-xs">{step.description}</p>
                            </div>
                            <Icon name={step.icon} class="w-5 h-5 text-slate-400" />
                          </div>
                        )}
                      </For>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </>
        )}

        {/* Contact Section */}
        {activeTab() === 'contact' && (
          <>
            <div class="space-y-4">
              <For each={supportContacts}>
                {(contact) => (
                  <div class={`bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl ${
                    contact.urgent ? 'ring-2 ring-red-200' : ''
                  }`}>
                    <div class="flex items-start space-x-4">
                      <div class={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        contact.urgent 
                          ? 'bg-red-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        <Icon name={contact.icon} class="w-6 h-6" />
                      </div>
                      
                      <div class="flex-1">
                        <div class="flex items-center space-x-2 mb-1">
                          <h3 class="font-semibold text-slate-900">{contact.title}</h3>
                          {contact.urgent && (
                            <span class="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                              URGENT
                            </span>
                          )}
                        </div>
                        <p class="text-slate-600 text-sm mb-2">{contact.description}</p>
                        <div class="text-lg font-bold text-slate-900 mb-1">{contact.contact}</div>
                        <div class="text-sm text-slate-500">{contact.availability}</div>
                      </div>
                      
                      <button class={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        contact.urgent
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-blue-500 text-white hover:bg-blue-600'
                      }`}>
                        Hubungi
                      </button>
                    </div>
                  </div>
                )}
              </For>
            </div>

            {/* Feedback Form */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h3 class="font-semibold text-slate-900 mb-4">Kirim Feedback</h3>
              
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">Kategori</label>
                  <select class="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Bug Report</option>
                    <option>Feature Request</option>
                    <option>Feedback Umum</option>
                    <option>Saran Perbaikan</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-2">Pesan</label>
                  <textarea 
                    rows="4" 
                    placeholder="Ceritakan pengalaman atau masalah yang Anda hadapi..."
                    class="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  ></textarea>
                </div>
                
                <button class="w-full bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors">
                  Kirim Feedback
                </button>
              </div>
            </div>
          </>
        )}

        {/* Guides Section */}
        {activeTab() === 'guides' && (
          <>
            <div class="space-y-4">
              {/* Safety Guide */}
              <div class="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-xl">
                <div class="flex items-center space-x-3 mb-4">
                  <Icon name="shield" class="w-6 h-6" />
                  <h3 class="text-lg font-bold">Panduan Keselamatan</h3>
                </div>
                <ul class="space-y-2 text-red-100">
                  <li>• Selalu gunakan helm yang disediakan</li>
                  <li>• Patuhi rambu lalu lintas kampus</li>
                  <li>• Gunakan bell saat melewati pejalan kaki</li>
                  <li>• Hindari berkendara saat cuaca buruk</li>
                  <li>• Gunakan fitur SOS jika darurat</li>
                </ul>
              </div>

              {/* Islamic Values Guide */}
              <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
                <div class="flex items-center space-x-3 mb-4">
                  <Icon name="heart" class="w-6 h-6" />
                  <h3 class="text-lg font-bold">Nilai-Nilai Islami</h3>
                </div>
                <ul class="space-y-2 text-emerald-100">
                  <li>• Gunakan jeda sholat untuk menunaikan ibadah</li>
                  <li>• Berkendara dengan santun dan tidak berlebihan</li>
                  <li>• Jaga kebersihan sepeda untuk pengguna berikutnya</li>
                  <li>• Berbagi informasi lokasi dengan komunitas</li>
                  <li>• Berpartisipasi dalam challenge lingkungan</li>
                </ul>
              </div>

              {/* Eco Guide */}
              <div class="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-xl">
                <div class="flex items-center space-x-3 mb-4">
                  <Icon name="leaf" class="w-6 h-6" />
                  <h3 class="text-lg font-bold">Panduan Ramah Lingkungan</h3>
                </div>
                <ul class="space-y-2 text-green-100">
                  <li>• Pilih sepeda daripada kendaraan bermotor</li>
                  <li>• Ikuti challenge komunitas untuk dampak lebih besar</li>
                  <li>• Bagikan pencapaian eco points Anda</li>
                  <li>• Ajak teman bergabung untuk multiplier effect</li>
                  <li>• Gunakan aplikasi untuk track jejak karbon</li>
                </ul>
              </div>

              {/* Technical Guide */}
              <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                <div class="flex items-center space-x-3 mb-4">
                  <Icon name="settings" class="w-6 h-6 text-slate-700" />
                  <h3 class="text-lg font-bold text-slate-900">Panduan Teknis</h3>
                </div>
                <div class="space-y-3">
                  <div class="p-3 bg-white/50 rounded-xl">
                    <h4 class="font-medium text-slate-900 mb-1">QR Code Tidak Terbaca</h4>
                    <p class="text-slate-600 text-sm">Pastikan kamera bersih, cukup cahaya, dan QR code tidak rusak</p>
                  </div>
                  <div class="p-3 bg-white/50 rounded-xl">
                    <h4 class="font-medium text-slate-900 mb-1">GPS Tidak Akurat</h4>
                    <p class="text-slate-600 text-sm">Aktifkan lokasi, pastikan di area terbuka, restart aplikasi jika perlu</p>
                  </div>
                  <div class="p-3 bg-white/50 rounded-xl">
                    <h4 class="font-medium text-slate-900 mb-1">Payment Error</h4>
                    <p class="text-slate-600 text-sm">Cek saldo, koneksi internet, atau hubungi customer service</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}