import { createSignal, createEffect, For, Show, onMount } from 'solid-js';
import './EmergencyTable.css';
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
  MoreHorizontal,
  AlertTriangle,
  Heart,
  Shield,
  Zap,
  Clock,
  MapPin,
  Phone,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  Activity,
  Bell,
  Navigation,
  Camera,
  MessageSquare
} from 'lucide-solid';

interface EmergencyIncident {
  id: string;
  type: 'medical' | 'technical' | 'security' | 'weather' | 'traffic' | 'maintenance';
  title: string;
  description: string;
  location: string;
  coordinates: [number, number];
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'responding' | 'resolved' | 'escalated';
  reportedAt: Date;
  reportedBy: string;
  assignedTo?: string;
  responseTime?: number;
  resolutionTime?: number;
  priority: number;
  affectedUsers: number;
}

interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  available: boolean;
  specialization: string[];
  responseTime: number;
  lastActive: Date;
  totalResponses: number;
}

interface Props {
  tableType: 'incidents' | 'contacts' | 'analytics';
  searchText?: string;
}

interface SortConfig {
  key: string | null;
  direction: 'asc' | 'desc';
}

export default function EmergencyTable(props: Props) {
  const [searchText, setSearchText] = createSignal(props.searchText || '');
  const [sortConfig, setSortConfig] = createSignal<SortConfig>({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = createSignal(1);
  const [itemsPerPage, setItemsPerPage] = createSignal(10);
  const [selectedSeverity, setSelectedSeverity] = createSignal('all');
  const [selectedStatus, setSelectedStatus] = createSignal('all');
  const [isMobileView, setIsMobileView] = createSignal(window.innerWidth < 768);

  // Mock data for incidents
  const [incidents] = createSignal<EmergencyIncident[]>([
    {
      id: '1',
      type: 'medical',
      title: 'Mahasiswa Terjatuh dari Sepeda',
      description: 'Mahasiswa mengalami luka ringan di lutut setelah terjatuh saat berkendara di depan Fakultas Syariah',
      location: 'Depan Fakultas Syariah',
      coordinates: [-6.2394, 106.8267],
      severity: 'medium',
      status: 'responding',
      reportedAt: new Date(Date.now() - 15 * 60 * 1000),
      reportedBy: 'Ahmad Rizki (Mahasiswa)',
      assignedTo: 'Tim Medis Kampus',
      responseTime: 3.5,
      priority: 7,
      affectedUsers: 1
    },
    {
      id: '2',
      type: 'technical',
      title: 'Kerusakan Stasiun Charging',
      description: 'Stasiun charging mengalami korsleting listrik, membutuhkan perbaikan segera',
      location: 'Stasiun Unpam 03 - Perpustakaan',
      coordinates: [-6.2389, 106.8272],
      severity: 'high',
      status: 'active',
      reportedAt: new Date(Date.now() - 25 * 60 * 1000),
      reportedBy: 'Sistem Monitoring Otomatis',
      priority: 8,
      affectedUsers: 45
    },
    {
      id: '3',
      type: 'security',
      title: 'Sepeda Hilang dari Stasiun',
      description: 'Laporan kehilangan sepeda dari stasiun Unpam 05, diduga pencurian',
      location: 'Stasiun Unpam 05 - Asrama',
      coordinates: [-6.2401, 106.8255],
      severity: 'medium',
      status: 'active',
      reportedAt: new Date(Date.now() - 45 * 60 * 1000),
      reportedBy: 'Petugas Keamanan Kampus',
      priority: 6,
      affectedUsers: 1
    },
    {
      id: '4',
      type: 'weather',
      title: 'Peringatan Hujan Lebat',
      description: 'Cuaca buruk dengan angin kencang dan hujan lebat, berbahaya untuk berkendara',
      location: 'Seluruh Area Kampus',
      coordinates: [-6.2400, 106.8260],
      severity: 'high',
      status: 'active',
      reportedAt: new Date(Date.now() - 10 * 60 * 1000),
      reportedBy: 'Sistem Weather Monitoring',
      priority: 9,
      affectedUsers: 200
    }
  ]);

  // Mock data for contacts
  const [contacts] = createSignal<EmergencyContact[]>([
    {
      id: '1',
      name: 'Dr. Siti Aminah',
      role: 'Kepala UKS',
      department: 'Unit Kesehatan Siswa',
      phone: '+62-21-1234-5678',
      email: 'siti.aminah@unpam.ac.id',
      available: true,
      specialization: ['Medical Emergency', 'First Aid', 'Trauma Care'],
      responseTime: 2.5,
      lastActive: new Date(Date.now() - 5 * 60 * 1000),
      totalResponses: 45
    },
    {
      id: '2',
      name: 'Budi Santoso',
      role: 'Kepala Keamanan',
      department: 'Keamanan Kampus',
      phone: '+62-21-1234-5679',
      email: 'budi.santoso@unpam.ac.id',
      available: true,
      specialization: ['Security', 'Theft Prevention', 'Campus Safety'],
      responseTime: 1.8,
      lastActive: new Date(Date.now() - 2 * 60 * 1000),
      totalResponses: 78
    },
    {
      id: '3',
      name: 'Ir. Ahmad Yusuf',
      role: 'Teknisi Senior',
      department: 'Teknik & Maintenance',
      phone: '+62-21-1234-5680',
      email: 'ahmad.yusuf@unpam.ac.id',
      available: false,
      specialization: ['Technical Repair', 'Electrical Systems', 'Equipment Maintenance'],
      responseTime: 4.2,
      lastActive: new Date(Date.now() - 120 * 60 * 1000),
      totalResponses: 34
    }
  ]);

  onMount(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });

  // Helper functions
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-700 bg-green-100 border-green-200';
      case 'medium': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'high': return 'text-red-700 bg-red-100 border-red-200';
      case 'critical': return 'text-red-800 bg-red-200 border-red-300';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-700 bg-red-100 border-red-200';
      case 'responding': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'resolved': return 'text-green-700 bg-green-100 border-green-200';
      case 'escalated': return 'text-purple-700 bg-purple-100 border-purple-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'medical': return Heart;
      case 'technical': return Zap;
      case 'security': return Shield;
      case 'weather': return AlertTriangle;
      case 'traffic': return Navigation;
      case 'maintenance': return Activity;
      default: return AlertCircle;
    }
  };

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

  // Filter and sort data
  const filteredData = () => {
    let data : any = props.tableType === 'incidents' ? incidents() : contacts();

    // Apply search filter
    if (searchText()) {
      const search = searchText().toLowerCase();
      data = data.filter((item: any) => 
        item.title?.toLowerCase().includes(search) ||
        item.name?.toLowerCase().includes(search) ||
        item.description?.toLowerCase().includes(search) ||
        item.location?.toLowerCase().includes(search) ||
        item.department?.toLowerCase().includes(search) ||
        item.role?.toLowerCase().includes(search)
      );
    }

    // Apply status/severity filters
    if (props.tableType === 'incidents') {
      if (selectedSeverity() !== 'all') {
        data = data.filter((item: any) => item.severity === selectedSeverity());
      }
      if (selectedStatus() !== 'all') {
        data = data.filter((item: any) => item.status === selectedStatus());
      }
    }

    return data;
  };

  const paginatedData = () => {
    const data = filteredData();
    const start = (currentPage() - 1) * itemsPerPage();
    const end = start + itemsPerPage();
    return data.slice(start, end);
  };

  const paginationInfo = () => {
    const total = filteredData().length;
    const start = (currentPage() - 1) * itemsPerPage() + 1;
    const end = Math.min(currentPage() * itemsPerPage(), total);
    const totalPages = Math.ceil(total / itemsPerPage());
    return { total, start, end, totalPages };
  };

  // Mobile card for incidents
  const IncidentMobileCard = (props: { incident: EmergencyIncident }) => {
    const TypeIcon = getTypeIcon(props.incident.type);
    return (
      <div class="emergency-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200">
        <div class="flex justify-between items-start mb-4">
          <div class="flex items-center space-x-3">
            <div class={`w-12 h-12 rounded-xl flex items-center justify-center ${
              props.incident.severity === 'critical' ? 'bg-gradient-to-br from-red-600 to-red-700' :
              props.incident.severity === 'high' ? 'bg-gradient-to-br from-red-500 to-red-600' :
              props.incident.severity === 'medium' ? 'bg-gradient-to-br from-amber-500 to-amber-600' :
              'bg-gradient-to-br from-green-500 to-green-600'
            }`}>
              <TypeIcon class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">{props.incident.title}</h3>
              <div class="flex items-center space-x-2 mt-1">
                <span class={`px-2 py-1 rounded-md text-xs font-medium border ${getSeverityColor(props.incident.severity)}`}>
                  {props.incident.severity === 'critical' ? 'Kritis' : 
                   props.incident.severity === 'high' ? 'Tinggi' : 
                   props.incident.severity === 'medium' ? 'Sedang' : 'Ringan'}
                </span>
                <span class={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(props.incident.status)}`}>
                  {props.incident.status === 'active' ? 'Aktif' : 
                   props.incident.status === 'responding' ? 'Ditangani' : 
                   props.incident.status === 'resolved' ? 'Selesai' : 'Eskalasi'}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <p class="text-gray-600 text-sm mb-4">{props.incident.description}</p>
        
        <div class="grid grid-cols-1 gap-3 text-sm">
          <div class="flex items-center space-x-2 text-gray-600">
            <MapPin class="w-4 h-4" />
            <span>{props.incident.location}</span>
          </div>
          <div class="flex items-center space-x-2 text-gray-600">
            <Clock class="w-4 h-4" />
            <span>{formatTimeAgo(props.incident.reportedAt)}</span>
          </div>
          <div class="flex items-center space-x-2 text-gray-600">
            <Users class="w-4 h-4" />
            <span>Dilaporkan: {props.incident.reportedBy}</span>
          </div>
        </div>
        
        <div class="mt-4 flex items-center space-x-2">
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600">
            <Eye class="w-3 h-3" />
            <span>Detail</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-xs hover:bg-emerald-600">
            <MessageSquare class="w-3 h-3" />
            <span>Respons</span>
          </button>
        </div>
      </div>
    );
  };

  // Mobile card for contacts
  const ContactMobileCard = (props: { contact: EmergencyContact }) => {
    return (
      <div class="emergency-mobile-card bg-white rounded-xl shadow-sm mb-4 p-6 border border-gray-200">
        <div class="flex justify-between items-start mb-4">
          <div class="flex items-center space-x-3">
            <div class={`w-12 h-12 rounded-xl flex items-center justify-center ${
              props.contact.available ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-gray-400 to-gray-500'
            }`}>
              <Users class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">{props.contact.name}</h3>
              <p class="text-sm text-gray-600">{props.contact.role}</p>
              <p class="text-xs text-gray-500">{props.contact.department}</p>
            </div>
          </div>
          <div class={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            props.contact.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <div class={`w-2 h-2 rounded-full ${props.contact.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>{props.contact.available ? 'Tersedia' : 'Tidak Tersedia'}</span>
          </div>
        </div>
        
        <div class="space-y-2 text-sm">
          <div class="flex items-center space-x-2 text-gray-600">
            <Phone class="w-4 h-4" />
            <span>{props.contact.phone}</span>
          </div>
          <div class="flex items-center space-x-2 text-gray-600">
            <Clock class="w-4 h-4" />
            <span>Respons rata-rata: {props.contact.responseTime} menit</span>
          </div>
          <div class="text-gray-600">
            <span class="font-medium">Spesialisasi:</span> {props.contact.specialization.join(', ')}
          </div>
        </div>
        
        <div class="mt-4 flex items-center space-x-2">
          <button 
            disabled={!props.contact.available}
            class={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium ${
              props.contact.available 
                ? 'bg-green-500 text-white hover:bg-green-600' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Phone class="w-3 h-3" />
            <span>Hubungi</span>
          </button>
          <button class="flex items-center space-x-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs hover:bg-blue-600">
            <MessageSquare class="w-3 h-3" />
            <span>Pesan</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div class="w-full emergency-table">
      {/* Controls */}
      <div class="mb-4 space-y-3">
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div class="relative flex-1 max-w-sm">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={`Cari ${props.tableType === 'incidents' ? 'insiden' : 'kontak'}...`}
              value={searchText()}
              onInput={(e) => setSearchText(e.target.value)}
              class="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent w-full bg-white text-sm"
            />
          </div>
          
          <div class="flex items-center gap-2">
            <Show when={props.tableType === 'incidents'}>
              <select
                value={selectedSeverity()}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500"
              >
                <option value="all">Semua Tingkat</option>
                <option value="low">Ringan</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
                <option value="critical">Kritis</option>
              </select>
              
              <select
                value={selectedStatus()}
                onChange={(e) => setSelectedStatus(e.target.value)}
                class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500"
              >
                <option value="all">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="responding">Ditangani</option>
                <option value="resolved">Selesai</option>
                <option value="escalated">Eskalasi</option>
              </select>
            </Show>
            
            <button class="flex items-center space-x-1.5 px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
              <Download class="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between text-sm text-gray-600">
          <div>
            Menampilkan {paginationInfo().start} hingga {paginationInfo().end} dari {paginationInfo().total} {props.tableType === 'incidents' ? 'insiden' : 'kontak'}
          </div>
          <div class="flex items-center space-x-2">
            <span class="text-xs">Tampilkan:</span>
            <select
              value={itemsPerPage()}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              class="border border-gray-300 rounded px-2 py-1 text-xs"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <Show when={isMobileView()}>
        <div class="space-y-4">
          <For each={paginatedData()}>
            {(item) => 
              props.tableType === 'incidents' ? 
                <IncidentMobileCard incident={item as EmergencyIncident} /> :
                <ContactMobileCard contact={item as EmergencyContact} />
            }
          </For>
        </div>
      </Show>

      {/* Desktop Table */}
      <Show when={!isMobileView()}>
        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div class="p-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900">
              {props.tableType === 'incidents' ? 'Data Insiden Darurat' : 'Data Kontak Darurat'}
            </h3>
          </div>
          
          <div class="overflow-x-auto">
            <Show when={props.tableType === 'incidents'}>
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Insiden</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tingkat</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lokasi</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <For each={paginatedData() as EmergencyIncident[]}>
                    {(incident) => {
                      const TypeIcon = getTypeIcon(incident.type);
                      return (
                        <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3">
                            <div class="flex items-center space-x-3">
                              <div class={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                incident.severity === 'critical' ? 'bg-red-100 text-red-600' :
                                incident.severity === 'high' ? 'bg-red-100 text-red-600' :
                                incident.severity === 'medium' ? 'bg-amber-100 text-amber-600' :
                                'bg-green-100 text-green-600'
                              }`}>
                                <TypeIcon class="w-5 h-5" />
                              </div>
                              <div>
                                <div class="font-medium text-gray-900">{incident.title}</div>
                                <div class="text-sm text-gray-500">{incident.description.substring(0, 60)}...</div>
                              </div>
                            </div>
                          </td>
                          <td class="px-4 py-3">
                            <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-md border ${getSeverityColor(incident.severity)}`}>
                              {incident.severity === 'critical' ? 'Kritis' : 
                               incident.severity === 'high' ? 'Tinggi' : 
                               incident.severity === 'medium' ? 'Sedang' : 'Ringan'}
                            </span>
                          </td>
                          <td class="px-4 py-3">
                            <span class={`inline-flex px-2 py-1 text-xs font-semibold rounded-md border ${getStatusColor(incident.status)}`}>
                              {incident.status === 'active' ? 'Aktif' : 
                               incident.status === 'responding' ? 'Ditangani' : 
                               incident.status === 'resolved' ? 'Selesai' : 'Eskalasi'}
                            </span>
                          </td>
                          <td class="px-4 py-3">
                            <div class="flex items-center space-x-1">
                              <MapPin class="w-4 h-4 text-gray-400" />
                              <span class="text-sm text-gray-900">{incident.location}</span>
                            </div>
                          </td>
                          <td class="px-4 py-3">
                            <div class="text-sm text-gray-900">{formatTimeAgo(incident.reportedAt)}</div>
                            <div class="text-xs text-gray-500">{incident.reportedBy}</div>
                          </td>
                          <td class="px-4 py-3">
                            <div class="flex items-center space-x-2">
                              <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                                <Eye class="w-4 h-4" />
                              </button>
                              <button class="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded">
                                <MessageSquare class="w-4 h-4" />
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
            </Show>

            <Show when={props.tableType === 'contacts'}>
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kontak</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spesialisasi</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Respons</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aktif Terakhir</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <For each={paginatedData() as EmergencyContact[]}>
                    {(contact) => (
                      <tr class="hover:bg-gray-50">
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-3">
                            <div class={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              contact.available ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                            }`}>
                              <Users class="w-5 h-5" />
                            </div>
                            <div>
                              <div class="font-medium text-gray-900">{contact.name}</div>
                              <div class="text-sm text-gray-500">{contact.role}</div>
                              <div class="text-xs text-gray-400">{contact.department}</div>
                            </div>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class={`flex items-center space-x-2 px-2 py-1 rounded-full text-xs font-medium ${
                            contact.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            <div class={`w-2 h-2 rounded-full ${contact.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            <span>{contact.available ? 'Tersedia' : 'Tidak Tersedia'}</span>
                          </div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{contact.specialization.slice(0, 2).join(', ')}</div>
                          {contact.specialization.length > 2 && (
                            <div class="text-xs text-gray-500">+{contact.specialization.length - 2} lainnya</div>
                          )}
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{contact.responseTime} menit</div>
                          <div class="text-xs text-gray-500">{contact.totalResponses} total respons</div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="text-sm text-gray-900">{formatTimeAgo(contact.lastActive)}</div>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center space-x-2">
                            <button 
                              disabled={!contact.available}
                              class={`p-1 rounded ${
                                contact.available 
                                  ? 'text-green-600 hover:text-green-800 hover:bg-green-50' 
                                  : 'text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              <Phone class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                              <MessageSquare class="w-4 h-4" />
                            </button>
                            <button class="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded">
                              <MoreHorizontal class="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </Show>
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
              onClick={() => setCurrentPage(Math.max(1, currentPage() - 1))}
              disabled={currentPage() === 1}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            
            <For each={Array.from({ length: Math.min(5, paginationInfo().totalPages) }, (_, i) => i + 1)}>
              {(page) => (
                <button
                  onClick={() => setCurrentPage(page)}
                  class={`px-2.5 py-1.5 rounded text-sm font-medium ${
                    page === currentPage()
                      ? 'bg-red-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {page}
                </button>
              )}
            </For>
            
            <button
              onClick={() => setCurrentPage(Math.min(paginationInfo().totalPages, currentPage() + 1))}
              disabled={currentPage() === paginationInfo().totalPages}
              class="p-1.5 rounded border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </Show>
    </div>
  );
} 