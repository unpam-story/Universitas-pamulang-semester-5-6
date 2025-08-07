import { createStore } from 'solid-js/store';
import { createSignal } from 'solid-js';
import type { Company, AppState } from '../types';

// Mock fakultas dan unit kerja Unpam
const mockCompanies: Company[] = [
  {
    id: 'fik',
    name: 'Fakultas Ilmu Komputer',
    code: 'FIT',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fik@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'feb',
    name: 'Fakultas Ekonomi dan Bisnis',
    code: 'FEB',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'feb@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fisip',
    name: 'Fakultas Ilmu Sosial dan Politik',
    code: 'FISIP',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fisip@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fkik',
    name: 'Fakultas Kedokteran dan Ilmu Kesehatan',
    code: 'FKIK',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fkik@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fitk',
    name: 'Fakultas Ilmu Tarbiyah dan Keguruan',
    code: 'FITK',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fitk@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fah',
    name: 'Fakultas Adab dan Humaniora',
    code: 'FAH',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fah@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fup',
    name: 'Fakultas Ushuluddin dan Filsafat',
    code: 'FUF',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fuf@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fsh',
    name: 'Fakultas Syariah dan Hukum',
    code: 'FSH',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fsh@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fd',
    name: 'Fakultas Dakwah dan Komunikasi',
    code: 'FDK',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'fdk@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'ps',
    name: 'Program Pascasarjana',
    code: 'PPS',
    industry: 'education',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'pps@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'rektorat',
    name: 'Rektorat',
    code: 'REKT',
    industry: 'administration',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'rektorat@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'baak',
    name: 'Biro Administrasi Akademik dan Kemahasiswaan',
    code: 'BAAK',
    industry: 'administration',
    address: 'Universitas Pamulang',
    phone: '+62-21-7401925',
    email: 'baak@unpam.ac.id',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Create app state
const [appState, setAppState] = createStore<AppState>({
  currentCompany: null,
  sidebarOpen: true,
  theme: 'light',
});

// Companies signal
const [companies] = createSignal(mockCompanies);

// App actions
export const appStore = {
  // Getters
  get currentCompany() { return appState.currentCompany; },
  get sidebarOpen() { return appState.sidebarOpen; },
  get theme() { return appState.theme; },
  get companies() { return companies(); },

  // Actions
  setCurrentCompany: (company: Company | null) => {
    setAppState('currentCompany', company);
  },

  toggleSidebar: () => {
    setAppState('sidebarOpen', !appState.sidebarOpen);
  },

  setSidebarOpen: (open: boolean) => {
    setAppState('sidebarOpen', open);
  },

  setTheme: (theme: 'light' | 'dark') => {
    setAppState('theme', theme);
  },

  getCompanyById: (id: string): Company | undefined => {
    return companies().find(company => company.id === id);
  },

  getCompaniesByIndustry: (industry: Company['industry']): Company[] => {
    return companies().filter(company => company.industry === industry);
  },
}; 