import { createSignal, createMemo, For, Show } from 'solid-js';
import { A } from '@solidjs/router';
import { 
  // Navigation & Controls
  ArrowLeft,
  Search,
  Filter,
  Download,
  
  // Stats & Metrics
  Star,
  Award,
  Trophy,
  Target,
  TrendingUp,
  BarChart3,
  
  // Islamic & Environmental
  Leaf,
  Heart,
  Gift,
  Crown,
  
  // Actions & Status
  Eye,
  Share2,
  MoreVertical,
  ChevronRight,
  Users,
  Calendar,
  Clock,
  Map,
  Zap,
  User,
  ShieldCheck,
  Info,
  Sparkles
} from 'lucide-solid';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  points: number;
  category: 'distance' | 'environmental' | 'prayer' | 'social' | 'consistency';
  progress: number;
  target: number;
  completed: boolean;
  dateCompleted?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface Reward {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: 'food' | 'voucher' | 'merchandise' | 'spiritual';
  image: string;
  available: number;
  expiryDate: string;
  halal: boolean;
}

interface LeaderboardUser {
  rank: number;
  name: string;
  points: number;
  avatar: string;
  badge: string;
  co2Saved: number;
  rides: number;
  isCurrentUser?: boolean;
}

const mockAchievements: Achievement[] = [
  {
    id: 'ACH001',
    title: 'Pejuang Hijau',
    description: 'Hemat 1kg CO₂ dengan berkendara',
    icon: Leaf,
    points: 100,
    category: 'environmental',
    progress: 850,
    target: 1000,
    completed: false,
    rarity: 'common'
  },
  {
    id: 'ACH002',
    title: 'Mukmin Konsisten',
    description: 'Berhenti untuk sholat 10 kali',
    icon: Clock,
    points: 200,
    category: 'prayer',
    progress: 10,
    target: 10,
    completed: true,
    dateCompleted: '2024-01-14',
    rarity: 'rare'
  },
  {
    id: 'ACH003',
    title: 'Penjelajah Kampus',
    description: 'Kunjungi semua fakultas',
    icon: Map,
    points: 300,
    category: 'distance',
    progress: 7,
    target: 8,
    completed: false,
    rarity: 'epic'
  },
  {
    id: 'ACH004',
    title: 'Imam Bike Sharing',
    description: 'Ajak 5 teman menggunakan UNPAM Bike',
    icon: Users,
    points: 500,
    category: 'social',
    progress: 3,
    target: 5,
    completed: false,
    rarity: 'legendary'
  },
  {
    id: 'ACH005',
    title: 'Konsisten 30 Hari',
    description: 'Gunakan bike sharing selama 30 hari berturut-turut',
    icon: Calendar,
    points: 1000,
    category: 'consistency',
    progress: 23,
    target: 30,
    completed: false,
    rarity: 'legendary'
  }
];

const mockRewards: Reward[] = [
  {
    id: 'REW001',
    title: 'Voucher Kantin Halal',
    description: 'Diskon 20% untuk makanan di kantin kampus',
    cost: 500,
    category: 'food',
    image: '/rewards/kantin-voucher.jpg',
    available: 25,
    expiryDate: '2024-02-15',
    halal: true
  },
  {
    id: 'REW002',
    title: 'Kaos UNPAM Bike Eco',
    description: 'Kaos eksklusif dari bahan daur ulang',
    cost: 1500,
    category: 'merchandise',
    image: '/rewards/eco-shirt.jpg',
    available: 10,
    expiryDate: '2024-03-01',
    halal: true
  },
  {
    id: 'REW003',
    title: 'Voucher Perpustakaan',
    description: 'Akses premium perpustakaan digital 1 bulan',
    cost: 800,
    category: 'voucher',
    image: '/rewards/library-voucher.jpg',
    available: 50,
    expiryDate: '2024-02-28',
    halal: true
  },
  {
    id: 'REW004',
    title: 'Buku Islami Pilihan',
    description: 'Koleksi buku spiritual dan motivasi',
    cost: 1200,
    category: 'spiritual',
    image: '/rewards/islamic-books.jpg',
    available: 15,
    expiryDate: '2024-04-01',
    halal: true
  }
];

const mockLeaderboard: LeaderboardUser[] = [
  {
    rank: 1,
    name: 'Ahmad Zainul',
    points: 3450,
    avatar: '/avatars/user1.jpg',
    badge: 'Imam Bike Sharing',
    co2Saved: 5200,
    rides: 89
  },
  {
    rank: 2,
    name: 'Siti Fatimah',
    points: 3200,
    avatar: '/avatars/user2.jpg',
    badge: 'Pejuang Hijau',
    co2Saved: 4800,
    rides: 76
  },
  {
    rank: 3,
    name: 'Muhammad Iqbal',
    points: 2950,
    avatar: '/avatars/user3.jpg',
    badge: 'Konsisten 30 Hari',
    co2Saved: 4200,
    rides: 68
  },
  {
    rank: 4,
    name: 'Anda',
    points: 2750,
    avatar: '/avatars/current-user.jpg',
    badge: 'Mukmin Konsisten',
    co2Saved: 3850,
    rides: 62,
    isCurrentUser: true
  },
  {
    rank: 5,
    name: 'Khadijah Nur',
    points: 2580,
    avatar: '/avatars/user5.jpg',
    badge: 'Penjelajah Kampus',
    co2Saved: 3600,
    rides: 55
  }
];

export default function Rewards() {
  const [activeTab, setActiveTab] = createSignal('points');
  const [selectedCategory, setSelectedCategory] = createSignal('all');

  const currentUserStats = {
    totalPoints: 2750,
    rank: 4,
    totalBadges: 12,
    completedAchievements: 8,
    co2Saved: 3850,
    weeklyPoints: 340
  };

  const tabs = [
    { id: 'points', label: 'Poin', icon: Star },
    { id: 'achievements', label: 'Achievement', icon: Award },
    { id: 'rewards', label: 'Hadiah', icon: Gift },
    { id: 'leaderboard', label: 'Ranking', icon: Trophy }
  ];

  const achievementCategories = [
    { value: 'all', label: 'Semua', icon: BarChart3 },
    { value: 'environmental', label: 'Lingkungan', icon: Leaf },
    { value: 'prayer', label: 'Ibadah', icon: Clock },
    { value: 'distance', label: 'Jarak', icon: Map },
    { value: 'social', label: 'Sosial', icon: Users }
  ];

  const filteredAchievements = createMemo(() => {
    if (selectedCategory() === 'all') return mockAchievements;
    return mockAchievements.filter(achievement => 
      achievement.category === selectedCategory()
    );
  });

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-500';
      case 'rare': return 'from-blue-400 to-blue-500';
      case 'epic': return 'from-purple-400 to-purple-500';
      case 'legendary': return 'from-amber-400 to-amber-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300/30';
      case 'rare': return 'border-blue-300/30';
      case 'epic': return 'border-purple-300/30';
      case 'legendary': return 'border-amber-300/30';
      default: return 'border-gray-300/30';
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
              <h1 class="font-bold text-white text-lg font-display">Eco Rewards</h1>
              <p class="text-white/80 text-xs">Berkah dari kebermanfaatan</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3">
            <div class="text-right">
              <div class="text-white font-bold text-sm">{currentUserStats.totalPoints.toLocaleString()}</div>
              <div class="text-emerald-300 text-xs">Eco Points</div>
            </div>
            <div class="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl">
              <Star size={16} class="text-white" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div class="px-4 mb-4">
          <div class="bg-white/10 backdrop-blur-2xl rounded-xl p-1 border border-white/30 shadow-lg">
            <div class="grid grid-cols-4 gap-1">
              <For each={tabs}>
                {(tab) => (
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    class={`flex items-center justify-center space-x-1 py-2 px-2 rounded-lg transition-all duration-300 ${
                      activeTab() === tab.id
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                        : 'text-white/70 hover:bg-white/20'
                    }`}
                  >
                    <tab.icon size={12} />
                    <span class="text-xs font-medium">{tab.label}</span>
                  </button>
                )}
              </For>
            </div>
          </div>
        </div>

        <div class="px-4 space-y-4">
          {/* Points Overview */}
          {activeTab() === 'points' && (
            <>
              {/* Current Stats */}
              <div class="bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <h2 class="text-xl font-bold text-white">{currentUserStats.totalPoints.toLocaleString()}</h2>
                    <p class="text-emerald-300 text-sm">Total Eco Points</p>
                  </div>
                  <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Star size={20} class="text-white" />
                  </div>
                </div>
                
                <div class="grid grid-cols-3 gap-3">
                  <div class="text-center">
                    <div class="text-lg font-bold text-white">#{currentUserStats.rank}</div>
                    <div class="text-white/80 text-xs">Peringkat</div>
                  </div>
                  <div class="text-center">
                    <div class="text-lg font-bold text-white">{currentUserStats.totalBadges}</div>
                    <div class="text-white/80 text-xs">Badge</div>
                  </div>
                  <div class="text-center">
                    <div class="text-lg font-bold text-white">+{currentUserStats.weeklyPoints}</div>
                    <div class="text-white/80 text-xs">Minggu Ini</div>
                  </div>
                </div>
              </div>

              {/* How to Earn Points */}
              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.1s">
                <h3 class="text-sm font-semibold text-white mb-3">Cara Mendapat Poin</h3>
                <div class="space-y-3">
                  <div class="flex items-center space-x-3 p-3 bg-blue-500/20 rounded-xl border border-blue-400/30">
                    <div class="p-2 bg-blue-500 rounded-lg">
                      <Zap size={12} class="text-white" />
                    </div>
                    <div class="flex-1">
                      <div class="font-medium text-white text-sm">Setiap Perjalanan</div>
                      <div class="text-xs text-white/70">10-50 poin per km</div>
                    </div>
                    <div class="text-blue-300 font-bold text-sm">10-50</div>
                  </div>

                  <div class="flex items-center space-x-3 p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
                    <div class="p-2 bg-emerald-500 rounded-lg">
                      <Clock size={12} class="text-white" />
                    </div>
                    <div class="flex-1">
                      <div class="font-medium text-white text-sm">Jeda Sholat</div>
                      <div class="text-xs text-white/70">Bonus ibadah</div>
                    </div>
                    <div class="text-emerald-300 font-bold text-sm">+25</div>
                  </div>

                  <div class="flex items-center space-x-3 p-3 bg-purple-500/20 rounded-xl border border-purple-400/30">
                    <div class="p-2 bg-purple-500 rounded-lg">
                      <Users size={12} class="text-white" />
                    </div>
                    <div class="flex-1">
                      <div class="font-medium text-white text-sm">Referral Teman</div>
                      <div class="text-xs text-white/70">Per teman yang join</div>
                    </div>
                    <div class="text-purple-300 font-bold text-sm">+100</div>
                  </div>

                  <div class="flex items-center space-x-3 p-3 bg-amber-500/20 rounded-xl border border-amber-400/30">
                    <div class="p-2 bg-amber-500 rounded-lg">
                      <Award size={12} class="text-white" />
                    </div>
                    <div class="flex-1">
                      <div class="font-medium text-white text-sm">Achievement</div>
                      <div class="text-xs text-white/70">Selesaikan pencapaian</div>
                    </div>
                    <div class="text-amber-300 font-bold text-sm">100-1000</div>
                  </div>
                </div>
              </div>

              {/* Monthly Challenge */}
              <div class="bg-gradient-to-r from-purple-500/20 to-amber-500/20 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up" style="animation-delay: 0.2s">
                <div class="flex items-center justify-between mb-3">
                  <div>
                    <h3 class="text-sm font-bold text-white">Challenge Januari</h3>
                    <p class="text-white/80 text-xs">Hemat 5kg CO₂ bulan ini</p>
                  </div>
                  <div class="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Target size={16} class="text-white" />
                  </div>
                </div>
                
                <div class="mb-3">
                  <div class="flex justify-between text-xs mb-2">
                    <span class="text-white/80">Progress: 3.8kg / 5kg</span>
                    <span class="text-white/80">76%</span>
                  </div>
                  <div class="w-full bg-purple-400/30 rounded-full h-2">
                    <div class="bg-white h-2 rounded-full transition-all duration-500" style="width: 76%"></div>
                  </div>
                </div>
                
                <div class="text-center">
                  <div class="text-lg font-bold text-white">+500</div>
                  <div class="text-white/80 text-xs">Bonus Points</div>
                </div>
              </div>
            </>
          )}

          {/* Achievements */}
          {activeTab() === 'achievements' && (
            <>
              {/* Category Filter */}
              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-3 border border-white/30 shadow-2xl animate-slide-up">
                <div class="grid grid-cols-3 gap-2 mb-2">
                  <For each={achievementCategories.slice(0, 3)}>
                    {(category) => (
                      <button
                        onClick={() => setSelectedCategory(category.value)}
                        class={`flex items-center justify-center space-x-1 p-2 rounded-lg transition-all duration-300 ${
                          selectedCategory() === category.value
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                            : 'bg-white/20 text-white/70 hover:bg-blue-500/30'
                        }`}
                      >
                        <category.icon size={12} />
                        <span class="text-xs font-medium">{category.label}</span>
                      </button>
                    )}
                  </For>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <For each={achievementCategories.slice(3)}>
                    {(category) => (
                      <button
                        onClick={() => setSelectedCategory(category.value)}
                        class={`flex items-center justify-center space-x-1 p-2 rounded-lg transition-all duration-300 ${
                          selectedCategory() === category.value
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                            : 'bg-white/20 text-white/70 hover:bg-blue-500/30'
                        }`}
                      >
                        <category.icon size={12} />
                        <span class="text-xs font-medium">{category.label}</span>
                      </button>
                    )}
                  </For>
                </div>
              </div>

              {/* Achievements List */}
              <div class="space-y-3 animate-slide-up" style="animation-delay: 0.1s">
                <For each={filteredAchievements()}>
                  {(achievement, index) => (
                    <div 
                      class={`bg-white/10 backdrop-blur-2xl rounded-xl p-3 border-2 ${getRarityBorder(achievement.rarity)} shadow-lg ${
                        achievement.completed ? 'ring-1 ring-emerald-400/50' : ''
                      }`}
                      style={`animation-delay: ${0.2 + index() * 0.05}s`}
                    >
                      <div class="flex items-start space-x-3">
                        <div class={`p-2 bg-gradient-to-r ${getRarityColor(achievement.rarity)} rounded-lg shadow-lg ${
                          achievement.completed ? 'animate-pulse' : ''
                        }`}>
                          <achievement.icon size={16} class="text-white" />
                        </div>
                        
                        <div class="flex-1">
                          <div class="flex items-center space-x-2 mb-1">
                            <h4 class="font-semibold text-white text-sm">{achievement.title}</h4>
                            {achievement.completed && (
                              <div class="bg-emerald-500/30 text-emerald-300 px-2 py-1 rounded-full text-xs font-medium border border-emerald-400/30">
                                ✓ Selesai
                              </div>
                            )}
                          </div>
                          
                          <p class="text-xs text-white/70 mb-2">{achievement.description}</p>
                          
                          {!achievement.completed && (
                            <div>
                              <div class="flex justify-between text-xs mb-1">
                                <span class="text-white/70">
                                  {achievement.progress} / {achievement.target}
                                </span>
                                <span class="text-white/70">
                                  {Math.round((achievement.progress / achievement.target) * 100)}%
                                </span>
                              </div>
                              <div class="w-full bg-white/20 rounded-full h-1.5">
                                <div 
                                  class="bg-blue-400 h-1.5 rounded-full transition-all duration-500"
                                  style={`width: ${Math.min((achievement.progress / achievement.target) * 100, 100)}%`}
                                ></div>
                              </div>
                            </div>
                          )}
                          
                          {achievement.completed && achievement.dateCompleted && (
                            <div class="text-xs text-emerald-300 font-medium">
                              Diselesaikan pada {new Date(achievement.dateCompleted).toLocaleDateString('id-ID')}
                            </div>
                          )}
                        </div>
                        
                        <div class="text-right">
                          <div class="text-sm font-bold text-amber-300">+{achievement.points}</div>
                          <div class="text-xs text-white/60">poin</div>
                        </div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </>
          )}

          {/* Rewards Marketplace */}
          {activeTab() === 'rewards' && (
            <>
              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up">
                <div class="flex items-center justify-between mb-3">
                  <div>
                    <h3 class="text-sm font-semibold text-white">Marketplace Halal</h3>
                    <p class="text-xs text-white/70">Tukar poin dengan hadiah berkah</p>
                  </div>
                  <div class="flex items-center space-x-1 text-emerald-300">
                    <ShieldCheck size={12} />
                    <span class="text-xs font-medium">100% Halal</span>
                  </div>
                </div>
                
                <div class="space-y-3">
                  <For each={mockRewards}>
                    {(reward, index) => (
                      <div 
                        class="bg-white/10 rounded-xl p-3 border border-white/20 hover:bg-white/15 transition-all duration-300"
                        style={`animation-delay: ${0.1 + index() * 0.05}s`}
                      >
                        <div class="flex items-start space-x-3">
                          <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                            <Gift size={16} class="text-white" />
                          </div>
                          
                          <div class="flex-1">
                            <div class="flex items-center space-x-2 mb-1">
                              <h4 class="font-semibold text-white text-sm">{reward.title}</h4>
                              {reward.halal && (
                                <div class="bg-emerald-500/30 text-emerald-300 px-2 py-1 rounded-full text-xs font-medium border border-emerald-400/30">
                                  Halal ✓
                                </div>
                              )}
                            </div>
                            
                            <p class="text-xs text-white/70 mb-2">{reward.description}</p>
                            
                            <div class="flex items-center justify-between">
                              <div class="flex items-center space-x-3">
                                <div class="text-sm font-bold text-blue-300">{reward.cost} poin</div>
                                <div class="text-xs text-white/60">
                                  Tersisa: {reward.available}
                                </div>
                              </div>
                              
                              <button 
                                class={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all duration-200 ${
                                  currentUserStats.totalPoints >= reward.cost
                                    ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/25'
                                    : 'bg-white/20 text-white/60 cursor-not-allowed'
                                }`}
                                disabled={currentUserStats.totalPoints < reward.cost}
                              >
                                {currentUserStats.totalPoints >= reward.cost ? 'Tukar' : 'Poin Kurang'}
                              </button>
                            </div>
                            
                            <div class="text-xs text-white/50 mt-1">
                              Berlaku hingga {new Date(reward.expiryDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </For>
                </div>
              </div>
            </>
          )}

          {/* Leaderboard */}
          {activeTab() === 'leaderboard' && (
            <>
              <div class="bg-white/10 backdrop-blur-2xl rounded-2xl p-4 border border-white/30 shadow-2xl animate-slide-up">
                <h3 class="text-sm font-semibold text-white mb-3">Peringkat Eco Warriors</h3>
                
                <div class="space-y-2">
                  <For each={mockLeaderboard}>
                    {(user, index) => (
                      <div 
                        class={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${
                          user.isCurrentUser 
                            ? 'bg-gradient-to-r from-blue-500/30 to-emerald-500/30 border border-white/30 shadow-lg' 
                            : 'bg-white/10 hover:bg-white/15'
                        }`}
                        style={`animation-delay: ${0.1 + index() * 0.05}s`}
                      >
                        <div class={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                          user.rank === 1 ? 'bg-amber-500 text-white' :
                          user.rank === 2 ? 'bg-gray-400 text-white' :
                          user.rank === 3 ? 'bg-amber-600 text-white' :
                          user.isCurrentUser ? 'bg-white/30 text-white' :
                          'bg-white/20 text-white/80'
                        }`}>
                          {user.rank}
                        </div>
                        
                        <div class="w-8 h-8 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center">
                          <User size={12} class="text-white" />
                        </div>
                        
                        <div class="flex-1">
                          <div class="flex items-center space-x-1">
                            <h4 class="font-semibold text-white text-sm">
                              {user.name}
                            </h4>
                            {user.rank <= 3 && (
                              <Crown size={10} class={`${
                                user.rank === 1 ? 'text-amber-400' : 'text-amber-300'
                              }`} />
                            )}
                          </div>
                          <div class="text-xs text-white/70">
                            {user.badge} • {user.rides} trip
                          </div>
                        </div>
                        
                        <div class="text-right">
                          <div class="text-sm font-bold text-white">
                            {user.points.toLocaleString()}
                          </div>
                          <div class="text-xs text-emerald-300">
                            {(user.co2Saved / 1000).toFixed(1)}kg CO₂
                          </div>
                        </div>
                      </div>
                    )}
                  </For>
                </div>
                
                <div class="mt-4 p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
                  <div class="text-center">
                    <Info size={12} class="text-emerald-300 mx-auto mb-1" />
                    <p class="text-xs text-emerald-300">
                      Peringkat diperbarui setiap hari pada pukul 00:00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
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
        
        .animate-slide-up {
          animation: uin-slide-up 0.6s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: uin-slide-down 0.6s ease-out forwards;
        }
        
        .font-display {
          font-family: 'Poppins', sans-serif;
        }
        
        /* Enhanced glassmorphism effect */
        .backdrop-blur-2xl {
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
}