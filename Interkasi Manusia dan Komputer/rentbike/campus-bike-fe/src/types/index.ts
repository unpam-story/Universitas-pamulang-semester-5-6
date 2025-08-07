export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'company_user';
  companyId?: string;
  company?: Company;
  createdAt: Date;
  updatedAt: Date;
}

export interface Company {
  id: string;
  name: string;
  code: string;
  industry: 'education' | 'administration';
  address: string;
  phone: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Asset {
  id: string;
  name: string;
  code: string;
  type: string;
  category: string;
  status: 'active' | 'maintenance' | 'inactive' | 'retired';
  location: string;
  companyId: string;
  parentAssetId?: string;
  specifications: Record<string, any>;
  purchaseDate: Date;
  warrantyExpiry?: Date;
  purchasePrice?: number;
  currentValue?: number;
  maintenanceCost?: number;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AssetHierarchy {
  id: string;
  name: string;
  level: number;
  parentId?: string;
  children?: AssetHierarchy[];
  assets?: Asset[];
}

export interface FMEA {
  id: string;
  assetId: string;
  failureMode: string;
  effect: string;
  cause: string;
  severity: number;
  occurrence: number;
  detection: number;
  rpn: number; // Risk Priority Number
  recommendedAction: string;
  status: 'open' | 'in_progress' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

export interface FailureMode {
  id: string;
  name: string;
  description: string;
  category: string;
  assetTypes: string[];
  symptoms: string[];
  causes: string[];
  effects: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface StandardTask {
  id: string;
  name: string;
  description: string;
  type: 'preventive' | 'corrective' | 'inspection';
  frequency: string;
  duration: number; // in minutes
  skills: string[];
  tools: string[];
  spareparts: string[];
  instructions: string[];
  safetyNotes: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Indicator {
  id: string;
  name: string;
  description: string;
  type: 'performance' | 'condition' | 'reliability';
  unit: string;
  target: number;
  warning: number;
  critical: number;
  formula?: string;
  assetId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sparepart {
  id: string;
  name: string;
  code: string;
  description: string;
  category: string;
  manufacturer: string;
  model: string;
  specifications: Record<string, any>;
  unitPrice: number;
  currency: string;
  stockQuantity: number;
  minStockLevel: number;
  maxStockLevel: number;
  location: string;
  supplier: string;
  leadTime: number; // in days
  createdAt: Date;
  updatedAt: Date;
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  type: 'preventive' | 'corrective' | 'emergency';
  description: string;
  startDate: Date;
  endDate?: Date;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  technician: string;
  cost: number;
  spareparts: string[];
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  module: string;
  action: 'create' | 'read' | 'update' | 'delete';
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AppState {
  currentCompany: Company | null;
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterOptions {
  search?: string;
  status?: string;
  category?: string;
  dateFrom?: Date;
  dateTo?: Date;
  companyId?: string;
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
} 