import { createSignal, createMemo, For } from 'solid-js';
import { Icon } from '../components/ui/Icon';

interface CommunityMember {
  id: string;
  name: string;
  avatar: string;
  faculty: string;
  rank: number;
  points: number;
  badge: string;
  rides: number;
  co2Saved: number;
  joinDate: string;
  isOnline: boolean;
  isCurrentUser?: boolean;
}

interface GroupChallenge {
  id: string;
  title: string;
  description: string;
  goal: number;
  progress: number;
  participants: number;
  reward: number;
  endDate: string;
  category: 'environmental' | 'distance' | 'social' | 'prayer';
  difficulty: 'easy' | 'medium' | 'hard';
}

interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  faculty: string;
  content: string;
  images?: string[];
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  hashtags: string[];
}

const mockCommunityMembers: CommunityMember[] = [
  {
    id: '1',
    name: 'Ahmad Zainul Arifin',
    avatar: '/avatars/user1.jpg',
    faculty: 'Sains & Teknologi',
    rank: 1,
    points: 4250,
    badge: 'Eco Champion',
    rides: 95,
    co2Saved: 6200,
    joinDate: '2023-09-15',
    isOnline: true
  },
  {
    id: '2',
    name: 'Siti Fatimah Azzahra',
    avatar: '/avatars/user2.jpg',
    faculty: 'Ekonomi & Bisnis',
    rank: 2,
    points: 3890,
    badge: 'Green Warrior',
    rides: 78,
    co2Saved: 5100,
    joinDate: '2023-10-02',
    isOnline: true
  },
  {
    id: '3',
    name: 'Muhammad Iqbal',
    avatar: '/avatars/user3.jpg',
    faculty: 'Syariah & Hukum',
    rank: 3,
    points: 3650,
    badge: 'Eco Leader',
    rides: 72,
    co2Saved: 4800,
    joinDate: '2023-09-28',
    isOnline: false
  },
  {
    id: '4',
    name: 'Anda',
    avatar: '/avatars/current-user.jpg',
    faculty: 'Dakwah & Komunikasi',
    rank: 8,
    points: 2750,
    badge: 'Eco Rider',
    rides: 62,
    co2Saved: 3850,
    joinDate: '2023-11-10',
    isOnline: true,
    isCurrentUser: true
  }
];

const mockGroupChallenges: GroupChallenge[] = [
  {
    id: 'GC001',
    title: 'Ramadhan Green Challenge',
    description: 'Hemat total 500kg CO₂ selama bulan Ramadhan sebagai komunitas',
    goal: 500000,
    progress: 342500,
    participants: 89,
    reward: 10000,
    endDate: '2024-04-10',
    category: 'environmental',
    difficulty: 'medium'
  },
  {
    id: 'GC002',
    title: 'Campus Explorer',
    description: 'Kunjungi semua fakultas di UNPAM Banten bersama-sama',
    goal: 8,
    progress: 6,
    participants: 45,
    reward: 5000,
    endDate: '2024-02-29',
    category: 'distance',
    difficulty: 'easy'
  },
  {
    id: 'GC003',
    title: 'Prayer Break Warriors',
    description: 'Kolektif 1000 jeda sholat selama berkendara',
    goal: 1000,
    progress: 789,
    participants: 67,
    reward: 15000,
    endDate: '2024-03-15',
    category: 'prayer',
    difficulty: 'hard'
  }
];

const mockCommunityPosts: CommunityPost[] = [
  {
    id: 'POST001',
    author: 'Ahmad Zainul Arifin',
    avatar: '/avatars/user1.jpg',
    faculty: 'Sains & Teknologi',
    content: 'Alhamdulillah hari ini berhasil ke masjid menggunakan UNPAM Bike untuk sholat Dzuhur berjamaah! 🕌 Sepedanya nyaman banget dan battery masih 85%. #EcoBike #SholatBerjamaah #UNPAMBanten',
    images: ['/posts/masjid-bike.jpg'],
    timestamp: '2 jam lalu',
    likes: 24,
    comments: 8,
    isLiked: false,
    hashtags: ['#EcoBike', '#SholatBerjamaah', '#UNPAMBanten']
  },
  {
    id: 'POST002',
    author: 'Siti Fatimah Azzahra',
    avatar: '/avatars/user2.jpg',
    faculty: 'Ekonomi & Bisnis',
    content: 'Tips dari saya: selalu check battery level sebelum perjalanan jauh! Tadi sempat deg-degan karena battery tinggal 20% dari Ekonomi ke Perpustakaan 😅 Untung ada charging station di perpus!',
    timestamp: '4 jam lalu',
    likes: 15,
    comments: 12,
    isLiked: true,
    hashtags: ['#TipsBerkendara', '#BatteryManagement']
  },
  {
    id: 'POST003',
    author: 'Muhammad Iqbal',
    avatar: '/avatars/user3.jpg',
    faculty: 'Syariah & Hukum',
    content: 'Subhanallah... pagi ini nemu spot baru yang bagus untuk parkir sepeda di dekat Fakultas Syariah. Teduh dan aman! Lokasi: samping kantin halal. Sharing location buat teman-teman 📍',
    timestamp: '6 jam lalu',
    likes: 31,
    comments: 18,
    isLiked: true,
    hashtags: ['#SharingLocation', '#ParkingSpot', '#FakultasSyariah']
  }
];

export default function Community() {
  const [activeTab, setActiveTab] = createSignal('feed');
  const [selectedChallenge, setSelectedChallenge] = createSignal<string | null>(null);

  const tabs = [
    { id: 'feed', label: 'Timeline', icon: 'home' },
    { id: 'challenges', label: 'Challenge', icon: 'trophy' },
    { id: 'leaderboard', label: 'Leaderboard', icon: 'award' },
    { id: 'groups', label: 'Grup', icon: 'users' }
  ];

  const facultyColors: Record<string, string> = {
    'Sains & Teknologi': 'from-blue-500 to-blue-600',
    'Ekonomi & Bisnis': 'from-emerald-500 to-emerald-600',
    'Syariah & Hukum': 'from-amber-500 to-amber-600',
    'Dakwah & Komunikasi': 'from-purple-500 to-purple-600',
    'Adab & Humaniora': 'from-pink-500 to-pink-600',
    'Ushuluddin': 'from-indigo-500 to-indigo-600',
    'Ilmu Tarbiyah': 'from-green-500 to-green-600',
    'Kedokteran': 'from-red-500 to-red-600'
  };

  const getFacultyColor = (faculty: string) => {
    return facultyColors[faculty] || 'from-gray-500 to-gray-600';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'environmental': return 'leaf';
      case 'distance': return 'map';
      case 'prayer': return 'clock';
      case 'social': return 'users';
      default: return 'target';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    // Simple time formatting - in real app would use proper date library
    return timestamp;
  };

  const currentUser = mockCommunityMembers.find(m => m.isCurrentUser);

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
              <h1 class="text-xl font-bold text-slate-900">Komunitas UNPAM Bike</h1>
              <p class="text-sm text-slate-600">Bergerak bersama menuju hijau</p>
            </div>
          </div>
          <button class="p-2 rounded-xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-200 shadow-lg">
            <Icon name="plus" class="w-5 h-5 text-emerald-600" />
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
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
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
        {/* Community Feed */}
        {activeTab() === 'feed' && (
          <>
            {/* Post Creation */}
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
              <div class="flex items-center space-x-3 mb-4">
                <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Icon name="user" class="w-5 h-5 text-white" />
                </div>
                <div class="flex-1">
                  <input
                    type="text"
                    placeholder="Bagikan pengalaman berkendara Anda..."
                    class="w-full p-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <button class="flex items-center space-x-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    <Icon name="camera" class="w-4 h-4" />
                    <span class="text-sm font-medium">Foto</span>
                  </button>
                  <button class="flex items-center space-x-2 px-3 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors">
                    <Icon name="map-pin" class="w-4 h-4" />
                    <span class="text-sm font-medium">Lokasi</span>
                  </button>
                </div>
                <button class="px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors">
                  Posting
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            <div class="space-y-4">
              <For each={mockCommunityPosts}>
                {(post) => (
                  <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                    {/* Post Header */}
                    <div class="flex items-center space-x-3 mb-3">
                      <div class={`w-12 h-12 bg-gradient-to-br ${getFacultyColor(post.faculty)} rounded-full flex items-center justify-center`}>
                        <Icon name="user" class="w-6 h-6 text-white" />
                      </div>
                      <div class="flex-1">
                        <h4 class="font-semibold text-slate-900">{post.author}</h4>
                        <div class="flex items-center space-x-2">
                          <span class="text-sm text-slate-600">{post.faculty}</span>
                          <span class="text-slate-400">•</span>
                          <span class="text-sm text-slate-500">{post.timestamp}</span>
                        </div>
                      </div>
                      <button class="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                        <Icon name="more-horizontal" class="w-5 h-5" />
                      </button>
                    </div>

                    {/* Post Content */}
                    <div class="mb-4">
                      <p class="text-slate-700 leading-relaxed mb-3">{post.content}</p>
                      
                      {/* Post Images */}
                      {post.images && (
                        <div class="rounded-xl overflow-hidden bg-slate-100 h-48 flex items-center justify-center">
                          <Icon name="image" class="w-12 h-12 text-slate-400" />
                        </div>
                      )}

                      {/* Hashtags */}
                      <div class="flex flex-wrap gap-2 mt-3">
                        <For each={post.hashtags}>
                          {(tag) => (
                            <span class="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                              {tag}
                            </span>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Post Actions */}
                    <div class="flex items-center justify-between pt-3 border-t border-gray-200">
                      <div class="flex items-center space-x-6">
                        <button class={`flex items-center space-x-2 ${post.isLiked ? 'text-red-500' : 'text-slate-600'} hover:text-red-500 transition-colors`}>
                          <Icon name="heart" class={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                          <span class="text-sm font-medium">{post.likes}</span>
                        </button>
                        <button class="flex items-center space-x-2 text-slate-600 hover:text-blue-500 transition-colors">
                          <Icon name="message-circle" class="w-5 h-5" />
                          <span class="text-sm font-medium">{post.comments}</span>
                        </button>
                        <button class="flex items-center space-x-2 text-slate-600 hover:text-emerald-500 transition-colors">
                          <Icon name="share" class="w-5 h-5" />
                          <span class="text-sm font-medium">Bagikan</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </>
        )}

        {/* Group Challenges */}
        {activeTab() === 'challenges' && (
          <>
            <div class="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h2 class="text-lg font-bold">Challenge Aktif</h2>
                  <p class="text-emerald-100">Bergabung dan raih reward bersama!</p>
                </div>
                <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Icon name="trophy" class="w-6 h-6" />
                </div>
              </div>
              
              <div class="grid grid-cols-3 gap-4">
                <div class="text-center">
                  <div class="text-xl font-bold">{mockGroupChallenges.length}</div>
                  <div class="text-emerald-100 text-sm">Challenge</div>
                </div>
                <div class="text-center">
                  <div class="text-xl font-bold">
                    {mockGroupChallenges.reduce((acc, c) => acc + c.participants, 0)}
                  </div>
                  <div class="text-emerald-100 text-sm">Peserta</div>
                </div>
                <div class="text-center">
                  <div class="text-xl font-bold">
                    {mockGroupChallenges.reduce((acc, c) => acc + c.reward, 0).toLocaleString()}
                  </div>
                  <div class="text-emerald-100 text-sm">Total Poin</div>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <For each={mockGroupChallenges}>
                {(challenge) => (
                  <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex items-start space-x-3">
                        <div class="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl">
                          <Icon name={getCategoryIcon(challenge.category)} class="w-5 h-5 text-white" />
                        </div>
                        <div class="flex-1">
                          <h3 class="font-semibold text-slate-900 mb-1">{challenge.title}</h3>
                          <p class="text-sm text-slate-600 mb-2">{challenge.description}</p>
                          
                          <div class="flex items-center space-x-2 mb-3">
                            <span class={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                              {challenge.difficulty === 'easy' ? 'Mudah' : 
                               challenge.difficulty === 'medium' ? 'Sedang' : 'Sulit'}
                            </span>
                            <span class="text-xs text-slate-500">
                              Berakhir {new Date(challenge.endDate).toLocaleDateString('id-ID')}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div class="text-right">
                        <div class="text-lg font-bold text-amber-600">+{challenge.reward}</div>
                        <div class="text-sm text-slate-500">poin</div>
                      </div>
                    </div>

                    {/* Progress */}
                    <div class="mb-4">
                      <div class="flex justify-between text-sm mb-2">
                        <span class="text-slate-600">
                          Progress: {challenge.category === 'environmental' 
                            ? `${(challenge.progress / 1000).toFixed(1)}kg / ${(challenge.goal / 1000).toFixed(0)}kg CO₂`
                            : `${challenge.progress} / ${challenge.goal}`}
                        </span>
                        <span class="text-slate-600">
                          {Math.round((challenge.progress / challenge.goal) * 100)}%
                        </span>
                      </div>
                      <div class="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          class="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-500"
                          style={`width: ${Math.min((challenge.progress / challenge.goal) * 100, 100)}%`}
                        ></div>
                      </div>
                    </div>

                    {/* Participants & Action */}
                    <div class="flex items-center justify-between">
                      <div class="flex items-center space-x-2">
                        <Icon name="users" class="w-4 h-4 text-slate-500" />
                        <span class="text-sm text-slate-600">{challenge.participants} peserta</span>
                      </div>
                      <button class="px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors">
                        Ikut Challenge
                      </button>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </>
        )}

        {/* Leaderboard */}
        {activeTab() === 'leaderboard' && (
          <>
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h2 class="text-lg font-semibold text-slate-900 mb-4">Top Eco Warriors UNPAM Banten</h2>
              
              <div class="space-y-3">
                <For each={mockCommunityMembers}>
                  {(member) => (
                    <div class={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                      member.isCurrentUser 
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg' 
                        : 'bg-white/50 hover:bg-white/70'
                    }`}>
                      <div class={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        member.rank === 1 ? 'bg-amber-500 text-white' :
                        member.rank === 2 ? 'bg-gray-300 text-gray-700' :
                        member.rank === 3 ? 'bg-amber-600 text-white' :
                        member.isCurrentUser ? 'bg-white/20 text-white' :
                        'bg-slate-200 text-slate-700'
                      }`}>
                        {member.rank}
                      </div>
                      
                      <div class={`w-12 h-12 bg-gradient-to-br ${getFacultyColor(member.faculty)} rounded-full flex items-center justify-center relative`}>
                        <Icon name="user" class="w-6 h-6 text-white" />
                        {member.isOnline && (
                          <div class="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      
                      <div class="flex-1">
                        <div class="flex items-center space-x-2">
                          <h4 class={`font-semibold ${member.isCurrentUser ? 'text-white' : 'text-slate-900'}`}>
                            {member.name}
                          </h4>
                          {member.rank <= 3 && (
                            <Icon name="crown" class={`w-4 h-4 ${
                              member.rank === 1 ? 'text-amber-400' : 'text-amber-300'
                            }`} />
                          )}
                        </div>
                        <div class={`text-sm ${member.isCurrentUser ? 'text-white/80' : 'text-slate-600'}`}>
                          {member.faculty} • {member.badge}
                        </div>
                        <div class={`text-xs ${member.isCurrentUser ? 'text-white/70' : 'text-slate-500'}`}>
                          {member.rides} perjalanan • {(member.co2Saved / 1000).toFixed(1)}kg CO₂
                        </div>
                      </div>
                      
                      <div class="text-right">
                        <div class={`text-lg font-bold ${member.isCurrentUser ? 'text-white' : 'text-slate-900'}`}>
                          {member.points.toLocaleString()}
                        </div>
                        <div class={`text-sm ${member.isCurrentUser ? 'text-white/80' : 'text-emerald-600'}`}>
                          Eco Points
                        </div>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* User Stats */}
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
              <h3 class="text-lg font-bold mb-4">Statistik Anda</h3>
              <div class="grid grid-cols-2 gap-4">
                <div class="text-center">
                  <div class="text-2xl font-bold">#{currentUser?.rank}</div>
                  <div class="text-blue-100 text-sm">Peringkat</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold">{currentUser?.points.toLocaleString()}</div>
                  <div class="text-blue-100 text-sm">Total Poin</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold">{currentUser?.rides}</div>
                  <div class="text-blue-100 text-sm">Perjalanan</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl font-bold">{currentUser ? (currentUser.co2Saved / 1000).toFixed(1) : 0}</div>
                  <div class="text-blue-100 text-sm">kg CO₂</div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Groups */}
        {activeTab() === 'groups' && (
          <>
            <div class="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
              <h2 class="text-lg font-semibold text-slate-900 mb-4">Grup Fakultas</h2>
              
              <div class="space-y-3">
                <For each={Object.keys(facultyColors)}>
                  {(faculty) => (
                    <div class="flex items-center space-x-4 p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer">
                      <div class={`w-12 h-12 bg-gradient-to-br ${getFacultyColor(faculty)} rounded-xl flex items-center justify-center`}>
                        <Icon name="users" class="w-6 h-6 text-white" />
                      </div>
                      <div class="flex-1">
                        <h4 class="font-semibold text-slate-900">{faculty}</h4>
                        <p class="text-sm text-slate-600">
                          {Math.floor(Math.random() * 50) + 20} anggota aktif
                        </p>
                      </div>
                      <button class="px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors">
                        Gabung
                      </button>
                    </div>
                  )}
                </For>
              </div>
            </div>

            {/* Create Group */}
            <div class="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
              <div class="text-center">
                <Icon name="plus-circle" class="w-12 h-12 mx-auto mb-4 text-purple-100" />
                <h3 class="text-lg font-bold mb-2">Buat Grup Baru</h3>
                <p class="text-purple-100 mb-4">
                  Ajak teman-teman untuk berkendara bersama dan raih achievement grup
                </p>
                <button class="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
                  Buat Grup
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}