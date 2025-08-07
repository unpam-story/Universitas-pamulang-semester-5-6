import { createSignal, createEffect } from 'solid-js';
import { createStore } from 'solid-js/store';
import type { User, Company, AuthState } from '../types';

// Mock users data Unpam
const mockUsers: User[] = [
  // Admin user
  {
    id: 'admin-1',
    email: 'admin@unpam.ac.id',
    name: 'Administrator Unpam Bike',
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // Mahasiswa dan Staff
  {
    id: 'user-1',
    email: 'arif.suwadji@mhs.unpam.ac.id',
    name: 'Arif Suwadji',
    role: 'company_user',
    companyId: 'fik',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'user-2',
    email: 'della.atika@mhs.unpam.ac.id',
    name: 'Della Atika',
    role: 'company_user',
    companyId: 'feb',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'user-3',
    email: 'putri.hamidah@mhs.unpam.ac.id',
    name: 'Putri Hamidah',
    role: 'company_user',
    companyId: 'fisip',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'user-4',
    email: 'rahmadanty.miliana@mhs.unpam.ac.id',
    name: 'Rahmadanty Miliana',
    role: 'company_user',
    companyId: 'fkik',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'user-5',
    email: 'muhammad.ariq@mhs.unpam.ac.id',
    name: 'Muhammad Ariq',
    role: 'company_user',
    companyId: 'fitk',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'staff-1',
    email: 'dr.nurhayati@unpam.ac.id',
    name: 'Dr. Nurhayati, M.Pd',
    role: 'company_user',
    companyId: 'rektorat',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'staff-2',
    email: 'drs.abdullah@unpam.ac.id',
    name: 'Drs. Abdullah, M.A',
    role: 'company_user',
    companyId: 'baak',
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];

// Mock credentials (for demo purposes - email:password)
const mockCredentials: Record<string, string> = {
  'admin@unpam.ac.id': 'admin123',
  'arif.suwadji@mhs.unpam.ac.id': 'arif123',
  'della.atika@mhs.unpam.ac.id': 'dey123',
  'putri.hamidah@mhs.unpam.ac.id': 'putri123',
  'rahmadanty.miliana@mhs.unpam.ac.id': 'rahma123',
  'muhammad.ariq@mhs.unpam.ac.id': 'ariq123',
  'dr.nurhayati@unpam.ac.id': 'nurhayati123',
  'drs.abdullah@unpam.ac.id': 'abdullah123'
};

// Helper functions for localStorage
const getStoredUser = (): User | null => {
  try {
    const stored = localStorage.getItem('uinbike-auth-user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const getStoredToken = (): string | null => {
  return localStorage.getItem('uinbike-auth-token');
};

// Create auth state
const [authState, setAuthState] = createStore<AuthState>({
  user: getStoredUser(),
  token: getStoredToken(),
  isAuthenticated: !!getStoredToken(),
  isLoading: false,
});

// Persist auth state changes
createEffect(() => {
  if (authState.user) {
    localStorage.setItem('uinbike-auth-user', JSON.stringify(authState.user));
  } else {
    localStorage.removeItem('uinbike-auth-user');
  }
});

createEffect(() => {
  if (authState.token) {
    localStorage.setItem('uinbike-auth-token', authState.token);
  } else {
    localStorage.removeItem('uinbike-auth-token');
  }
});

// Auth actions
export const authStore = {
  // Getters
  get user() { return authState.user; },
  get token() { return authState.token; },
  get isAuthenticated() { return authState.isAuthenticated; },
  get isLoading() { return authState.isLoading; },

  // Actions
  login: async (email: string, password: string, companyId?: string) => {
    setAuthState('isLoading', true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check credentials
      if (!mockCredentials[email] || mockCredentials[email] !== password) {
        setAuthState('isLoading', false);
        return { success: false, error: 'Email atau kata sandi tidak valid' };
      }

      // Find user
      const user = mockUsers.find(u => u.email === email);
      if (!user) {
        setAuthState('isLoading', false);
        return { success: false, error: 'User tidak ditemukan' };
      }

      // Validate company selection for company users
      if (user.role === 'company_user') {
        if (!companyId) {
          setAuthState('isLoading', false);
          return { success: false, error: 'Silakan pilih fakultas/unit kerja' };
        }
        if (user.companyId !== companyId) {
          setAuthState('isLoading', false);
          return { success: false, error: 'Anda tidak memiliki akses ke fakultas/unit kerja ini' };
        }
      }

      // Admin should not have company selection
      if (user.role === 'admin' && companyId) {
        setAuthState('isLoading', false);
        return { success: false, error: 'Login admin tidak memerlukan pilihan fakultas/unit kerja' };
      }

      const mockToken = `mock-jwt-token-${user.id}`;

      setAuthState({
        user,
        token: mockToken,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true, user };
    } catch (error) {
      setAuthState('isLoading', false);
      return { success: false, error: 'Login gagal' };
    }
  },

  register: async (userData: {
    name: string;
    email: string;
    password: string;
    companyId: string;
  }) => {
    setAuthState('isLoading', true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if email already exists
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        setAuthState('isLoading', false);
        return { success: false, error: 'Email sudah terdaftar' };
      }

      const mockUser: User = {
        id: `user-${Date.now()}`,
        email: userData.email,
        name: userData.name,
        role: 'company_user',
        companyId: userData.companyId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Add to mock users (in real app, this would be saved to database)
      mockUsers.push(mockUser);
      mockCredentials[userData.email] = userData.password;

      const mockToken = `mock-jwt-token-${mockUser.id}`;

      setAuthState({
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true, user: mockUser };
    } catch (error) {
      setAuthState('isLoading', false);
      return { success: false, error: 'Pendaftaran gagal' };
    }
  },

  logout: () => {
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  updateUser: (userData: Partial<User>) => {
    if (authState.user) {
      setAuthState('user', { ...authState.user, ...userData });
    }
  },

  checkAuth: async () => {
    if (authState.token) {
      setAuthState('isLoading', true);
      try {
        // Simulate token validation
        await new Promise(resolve => setTimeout(resolve, 500));
        setAuthState('isLoading', false);
        return true;
      } catch (error) {
        authStore.logout();
        return false;
      }
    }
    return false;
  },

  // Helper to get predefined users (for demo purposes)
  getMockUsers: () => mockUsers,
  getMockCredentials: () => mockCredentials,
};

// Initialize auth check on app start
createEffect(() => {
  if (authState.token && !authState.isAuthenticated) {
    authStore.checkAuth();
  }
}); 