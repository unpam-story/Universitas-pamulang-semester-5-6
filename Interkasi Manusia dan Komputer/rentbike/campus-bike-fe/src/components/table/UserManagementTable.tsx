import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './UserManagementTable.css';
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
  Trash2,
  MoreHorizontal,
  Users,
  GraduationCap,
  UserCheck,
  UserPlus,
  Shield,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  School,
  BookOpen,
  Building,
  Mail,
  Phone,
  Calendar,
  Activity
} from 'lucide-solid';

interface UserData {
  id: string;
  name: string;
  email: string;
  userType: 'student' | 'faculty' | 'staff' | 'guest';
  identifier: string; // NIM/NIP/ID
  faculty?: string;
  department?: string;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  lastLogin: Date;
  totalTrips: number;
  registrationDate: Date;
  phoneNumber?: string;
  academicYear?: string;
  position?: string;
  accessLevel: 'basic' | 'premium' | 'vip';
}

interface Props {
  userType?: string;
  searchText?: string;
}

interface SortConfig {
  key: keyof UserData | null;
  direction: 'asc' | 'desc';
}

interface ColumnFilter {
  [key: string]: string;
}

export default function UserManagementTable(props: Props) {
  const [searchText, setSearchText] = createSignal(props.searchText || '');
  const [sortConfig, setSortConfig] = createSignal<SortConfig>({ key: null, direction: 'asc' });
  const [columnFilters, setColumnFilters] = createSignal<ColumnFilter>({});
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [showFilters, setShowFilters] = createSignal(false);
  const [showExportMenu, setShowExportMenu] = createSignal(false);
  const [selectedRows, setSelectedRows] = createSignal<string[]>([]);
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);

  // Update search text when props change
  createEffect(() => {
    setSearchText(props.searchText || '');
  });

  // Mock data - in real app, this would come from API
  const [users] = createSignal<UserData[]>([
    {
    id: '1',
    name: 'Arif Suwadji',
    email: 'arif.suwadji@mhs.unpam.ac.id',
    userType: 'student',
    identifier: 'user-1',
    faculty: 'Fakultas Ilmu Komputer',
    department: 'Sistem Informatika',
    status: 'active',
    lastLogin: new Date(),
    totalTrips: 0,
    registrationDate: new Date(),
    phoneNumber: '',
    academicYear: '',
    accessLevel: 'basic'
  },
  {
    id: '2',
    name: 'Della Atika',
    email: 'della.atika@mhs.unpam.ac.id',
    userType: 'student',
    identifier: 'user-2',
    faculty: 'Fakultas Ekonomi dan Bisnis',
    department: '',
    status: 'active',
    lastLogin: new Date(),
    totalTrips: 0,
    registrationDate: new Date(),
    phoneNumber: '',
    academicYear: '',
    accessLevel: 'basic'
  },
  {
    id: '3',
    name: 'Putri Hamidah',
    email: 'putri.hamidah@mhs.unpam.ac.id',
    userType: 'student',
    identifier: 'user-3',
    faculty: 'Fakultas Ilmu Sosial dan Ilmu Politik',
    department: '',
    status: 'active',
    lastLogin: new Date(),
    totalTrips: 0,
    registrationDate: new Date(),
    phoneNumber: '',
    academicYear: '',
    accessLevel: 'basic'
  },
  {
    id: '4',
    name: 'Rahmadanty Miliana',
    email: 'rahmadanty.miliana@mhs.unpam.ac.id',
    userType: 'student',
    identifier: 'user-4',
    faculty: 'Fakultas Kedokteran dan Ilmu Kesehatan',
    department: '',
    status: 'active',
    lastLogin: new Date(),
    totalTrips: 0,
    registrationDate: new Date(),
    phoneNumber: '',
    academicYear: '',
    accessLevel: 'basic'
  },
  {
    id: '5',
    name: 'Muhammad Ariq',
    email: 'muhammad.ariq@mhs.unpam.ac.id',
    userType: 'student',
    identifier: 'user-5',
    faculty: 'Fakultas Ilmu Tarbiyah dan Keguruan',
    department: '',
    status: 'active',
    lastLogin: new Date(),
    totalTrips: 0,
    registrationDate: new Date(),
    phoneNumber: '',
    academicYear: '',
    accessLevel: 'basic'
  },
    {
      id: '6',
      name: 'Ahmad Fadhil Rahman',
      email: 'ahmad.fadhil@student.unpam.ac.id',
      userType: 'student',
      identifier: '11220110000001',
      faculty: 'Fakultas Ilmu Komputer',
      department: 'Sistem Informatika',
      status: 'active',
      lastLogin: new Date('2024-01-15T08:30:00'),
      totalTrips: 47,
      registrationDate: new Date('2022-08-15'),
      phoneNumber: '08123456789',
      academicYear: '2022',
      accessLevel: 'basic'
    },
    {
      id: '7',
      name: 'Dr. Siti Nurhaliza, M.Kom',
      email: 'siti.nurhaliza@unpam.ac.id',
      userType: 'faculty',
      identifier: '197805152006042001',
      faculty: 'Fakultas Ilmu Komputer',
      department: 'Sistem Informatika',
      status: 'active',
      lastLogin: new Date('2024-01-14T14:20:00'),
      totalTrips: 23,
      registrationDate: new Date('2020-03-10'),
      phoneNumber: '08198765432',
      position: 'Dosen Tetap',
      accessLevel: 'premium'
    },
    {
      id: '8',
      name: 'Muhammad Yusuf',
      email: 'muhammad.yusuf@unpam.ac.id',
      userType: 'staff',
      identifier: '198203152010121002',
      faculty: 'Fakultas Ilmu Komputer',
      department: 'Administrasi Akademik',
      status: 'active',
      lastLogin: new Date('2024-01-14T09:15:00'),
      totalTrips: 15,
      registrationDate: new Date('2021-01-20'),
      phoneNumber: '08156789012',
      position: 'Staff Administrasi',
      accessLevel: 'basic'
    },
    {
      id: '9',
      name: 'Fatimah Zahra',
      email: 'fatimah.zahra@student.unpam.ac.id',
      userType: 'student',
      identifier: '11220110000045',
      faculty: 'Fakultas Ilmu Tarbiyah dan Keguruan',
      department: 'Pendidikan Guru Madrasah Ibtidaiyah',
      status: 'active',
      lastLogin: new Date('2024-01-15T07:45:00'),
      totalTrips: 62,
      registrationDate: new Date('2022-08-15'),
      phoneNumber: '08134567890',
      academicYear: '2022',
      accessLevel: 'basic'
    },
    {
      id: '10',
      name: 'Budi Santoso (Tamu)',
      email: 'budi.santoso@guest.unpam.ac.id',
      userType: 'guest',
      identifier: 'GUEST20240115001',
      status: 'active',
      lastLogin: new Date('2024-01-15T10:00:00'),
      totalTrips: 3,
      registrationDate: new Date('2024-01-15'),
      phoneNumber: '08167890123',
      accessLevel: 'basic'
    }
  ]);

  onMount(() => {
    // Resize listener
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });

  // Filter and sort data
  const filteredAndSortedData = () => {
    let data = [...users()];

    // Apply user type filter from props
    if (props.userType && props.userType !== 'all' && props.userType !== 'overview') {
      if (props.userType === 'students') {
        data = data.filter(user => user.userType === 'student');
      } else if (props.userType === 'faculty') {
        data = data.filter(user => user.userType === 'faculty' || user.userType === 'staff');
      } else {
        data = data.filter(user => user.userType === props.userType);
      }
    }

    // Apply search filter
    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter(user => 
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.identifier.toLowerCase().includes(search) ||
        (user.faculty && user.faculty.toLowerCase().includes(search)) ||
        (user.department && user.department.toLowerCase().includes(search))
      );
    }

    // Apply column filters
    const filters = columnFilters();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        const filterValue = filters[key].toLowerCase();
        data = data.filter(user => {
          const value = user[key as keyof UserData];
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

  // Get user type info
  const getUserTypeInfo = (userType: string) => {
    switch (userType) {
      case 'student':
        return { 
          text: 'Mahasiswa', 
          color: 'bg-blue-100 text-blue-800 border-blue-200', 
          icon: GraduationCap 
        };
      case 'faculty':
        return { 
          text: 'Dosen', 
          color: 'bg-emerald-100 text-emerald-800 border-emerald-200', 
          icon: UserCheck 
        };
      case 'staff':
        return { 
          text: 'Staff', 
          color: 'bg-indigo-100 text-indigo-800 border-indigo-200', 
          icon: Building 
        };
      case 'guest':
        return { 
          text: 'Tamu', 
          color: 'bg-amber-100 text-amber-800 border-amber-200', 
          icon: UserPlus 
        };
      default:
        return { 
          text: 'Unknown', 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: Users 
        };
    }
  };

  // Get status info
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'active':
        return { 
          text: 'Aktif', 
          color: 'bg-green-100 text-green-800 border-green-200', 
          icon: CheckCircle 
        };
      case 'inactive':
        return { 
          text: 'Tidak Aktif', 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: Clock 
        };
      case 'suspended':
        return { 
          text: 'Dibekukan', 
          color: 'bg-red-100 text-red-800 border-red-200', 
          icon: AlertTriangle 
        };
      case 'pending':
        return { 
          text: 'Menunggu', 
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
          icon: Clock 
        };
      default:
        return { 
          text: 'Unknown', 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: AlertTriangle 
        };
    }
  };

  // Get access level color
  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case 'vip':
        return 'text-amber-600 bg-amber-100';
      case 'premium':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;
    return `${Math.floor(hours / 24)} hari lalu`;
  };

  // Handle sorting
  const handleSort = (key: keyof UserData) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Mobile card component
  const MobileCard = (props: { user: UserData }) => {
    const userTypeInfo = getUserTypeInfo(props.user.userType);
    const statusInfo = getStatusInfo(props.user.status);
    
    return (
      <div class="mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center space-x-2">
              <userTypeInfo.icon class="w-5 h-5 text-blue-600" />
              <span>{props.user.name}</span>
            </h3>
            <div class="flex items-center space-x-2 mb-3">
              <span class={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium border ${userTypeInfo.color}`}>
                <userTypeInfo.icon class="w-3 h-3" />
                <span>{userTypeInfo.text}</span>
              </span>
              <span class={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${statusInfo.color}`}>
                {statusInfo.text}
              </span>
              <span class={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getAccessLevelColor(props.user.accessLevel)}`}>
                {props.user.accessLevel.toUpperCase()}
              </span>
            </div>
            <div class="space-y-2 text-sm text-gray-600">
              <div class="flex items-center space-x-2">
                <Mail class="w-4 h-4" />
                <span>{props.user.email}</span>
              </div>
              <div class="flex items-center space-x-2">
                <School class="w-4 h-4" />
                <span>{props.user.identifier}</span>
              </div>
              {props.user.faculty && (
                <div class="flex items-center space-x-2">
                  <Building class="w-4 h-4" />
                  <span>{props.user.faculty}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Total Perjalanan</span>
              <div class="text-lg font-bold text-gray-900">{props.user.totalTrips}</div>
            </div>
            
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Login Terakhir</span>
              <div class="text-sm text-gray-600">{formatTimeAgo(props.user.lastLogin)}</div>
            </div>
          </div>
          
          <div class="space-y-3">
            <div>
              <span class="text-xs text-gray-500 uppercase tracking-wide">Terdaftar</span>
              <div class="text-sm text-gray-600">{props.user.registrationDate.toLocaleDateString('id-ID')}</div>
            </div>
            
            {props.user.phoneNumber && (
              <div>
                <span class="text-xs text-gray-500 uppercase tracking-wide">Telepon</span>
                <div class="text-sm text-gray-600">{props.user.phoneNumber}</div>
              </div>
            )}
          </div>
        </div>
        
        <div class="mt-4 flex items-center space-x-2">
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600 transition-colors">
            <Eye class="w-3 h-3" />
            <span>Detail</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-xs hover:bg-emerald-600 transition-colors">
            <Edit class="w-3 h-3" />
            <span>Edit</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-gray-500 text-white rounded-lg text-xs hover:bg-gray-600 transition-colors">
            <MoreHorizontal class="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div class="w-full user-management-table">
      {/* Table Controls */}
      <div class="mb-4 space-y-3">
        {/* Search and Actions Row */}
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-4">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari pengguna..."
              value={searchText()}
              onInput={(e) => setSearchText(e.target.value)}
              class="search-input pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full bg-white text-sm transition-all duration-200"
            />
          </div>
          
          <div class="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters())}
              class={`filter-button flex items-center space-x-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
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
                class="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-all duration-200"
              >
                <Download class="w-4 h-4" />
                <span>Export</span>
                <ChevronDown class="w-3 h-3" />
              </button>
              
              <Show when={showExportMenu()}>
                <div class="export-dropdown absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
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
          <div class="filter-panel bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-medium text-gray-700">Filter Kolom</h3>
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
                <label class="block text-xs font-medium text-gray-700 mb-1">Tipe Pengguna</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().userType || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, userType: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().status || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, status: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Fakultas</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().faculty || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, faculty: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1">Level Akses</label>
                <input
                  type="text"
                  placeholder="Filter..."
                  value={columnFilters().accessLevel || ''}
                  onInput={(e) => setColumnFilters(prev => ({ ...prev, accessLevel: e.target.value }))}
                  class="filter-input w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </Show>

        {/* Results Info */}
        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} pengguna
          </div>
          <div class="flex items-center space-x-2">
            <span class="text-xs">Tampilkan:</span>
            <select
              value={itemsPerPage()}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              class="border border-gray-300 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span class="text-xs">per halaman</span>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <Show when={isMobileView()}>
        <div class="space-y-4">
          <For each={paginatedData()}>
            {(user) => <MobileCard user={user} />}
          </For>
        </div>
      </Show>

      {/* Desktop Table View */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">Data Pengguna Civitas Akademika</h3>
            <p class="text-sm text-gray-500">
              Total {filteredAndSortedData().length} pengguna
              {props.userType && props.userType !== 'all' && props.userType !== 'overview' && 
                ` - Filter: ${
                  props.userType === 'students' ? 'Mahasiswa' :
                  props.userType === 'faculty' ? 'Dosen & Staff' :
                  props.userType === 'student' ? 'Mahasiswa' :
                  props.userType === 'faculty' ? 'Dosen' :
                  props.userType === 'staff' ? 'Staff' :
                  props.userType === 'guest' ? 'Tamu' : props.userType
                }`
              }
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
                      <span>Nama</span>
                      <Show when={sortConfig().key === 'name'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipe</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fakultas/Unit</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    <button
                      onClick={() => handleSort('totalTrips')}
                      class="flex items-center space-x-1 hover:text-gray-700"
                    >
                      <span>Perjalanan</span>
                      <Show when={sortConfig().key === 'totalTrips'}>
                        {sortConfig().direction === 'asc' ? 
                          <SortAsc class="w-3 h-3" /> : 
                          <SortDesc class="w-3 h-3" />
                        }
                      </Show>
                    </button>
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Login Terakhir</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <For each={paginatedData()}>
                  {(user) => {
                    const userTypeInfo = getUserTypeInfo(user.userType);
                    const statusInfo = getStatusInfo(user.status);
                    
                    return (
                      <tr class="hover:bg-gray-50">
                        <td class="px-4 py-3">
                          <div>
                            <div class="flex items-center">
                              <userTypeInfo.icon class="w-5 h-5 text-blue-600 mr-2" />
                              <div>
                                <div class="font-medium text-gray-900">{user.name}</div>
                                <div class="text-sm text-gray-500">{user.email}</div>
                                <div class="text-xs text-gray-400">{user.identifier}</div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <span class={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-md border ${userTypeInfo.color}`}>
                            <userTypeInfo.icon class="w-3 h-3 mr-1" />
                            {userTypeInfo.text}
                          </span>
                          <div class="mt-1">
                            <span class={`inline-flex px-2 py-1 text-xs font-medium rounded ${getAccessLevelColor(user.accessLevel)}`}>
                              {user.accessLevel.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <span class={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-md border ${statusInfo.color}`}>
                            <statusInfo.icon class="w-3 h-3 mr-1" />
                            {statusInfo.text}
                          </span>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{user.faculty || '-'}</div>
                          <div class="text-xs text-gray-500">{user.department || ''}</div>
                          {user.position && (
                            <div class="text-xs text-gray-400">{user.position}</div>
                          )}
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center">
                            <Activity class="w-4 h-4 text-gray-400 mr-1" />
                            <span class="text-sm font-medium text-gray-900">{user.totalTrips}</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{formatTimeAgo(user.lastLogin)}</div>
                          <div class="text-xs text-gray-500">{user.lastLogin.toLocaleDateString('id-ID')}</div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                              <Eye class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                              <Edit class="w-4 h-4" />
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
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronsLeft class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage() - 1))}
              disabled={currentPage() === 1}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            
            <div class="flex items-center space-x-1">
              <For each={(() => {
                const totalPages = paginationInfo().totalPages;
                const current = currentPage();
                const pages: (number | string)[] = [];
                
                // Show first page
                if (current > 3) {
                  pages.push(1);
                  if (current > 4) pages.push('...');
                }
                
                // Show pages around current
                for (let i = Math.max(1, current - 2); i <= Math.min(totalPages, current + 2); i++) {
                  pages.push(i);
                }
                
                // Show last page
                if (current < totalPages - 2) {
                  if (current < totalPages - 3) pages.push('...');
                  pages.push(totalPages);
                }
                
                return pages;
              })()}>
                {(page, index) => (
                  page === '...' ? (
                    <span class="px-2 py-1 text-gray-500 text-sm">...</span>
                  ) : (
                    <button
                      onClick={() => setCurrentPage(page as number)}
                      class={`pagination-button px-2.5 py-1.5 rounded text-sm font-medium transition-colors duration-200 ${
                        page === currentPage()
                          ? 'active bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </For>
            </div>
            
            <button
              onClick={() => setCurrentPage(Math.min(paginationInfo().totalPages, currentPage() + 1))}
              disabled={currentPage() === paginationInfo().totalPages}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setCurrentPage(paginationInfo().totalPages)}
              disabled={currentPage() === paginationInfo().totalPages}
              class="pagination-button p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronsRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </Show>

      {/* No Data State */}
      <Show when={filteredAndSortedData().length === 0}>
        <div class="no-data-state text-center py-12">
          <div class="no-data-icon w-16 h-16 mx-auto mb-4 text-gray-300">
            <Users class="w-full h-full" />
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada pengguna ditemukan</h3>
          <p class="text-gray-500 mb-4">Coba sesuaikan kriteria pencarian atau filter Anda</p>
          <button
            onClick={() => {
              setColumnFilters({});
              setSearchText('');
              setCurrentPage(1);
            }}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Hapus Filter
          </button>
        </div>
      </Show>
    </div>
  );
} 