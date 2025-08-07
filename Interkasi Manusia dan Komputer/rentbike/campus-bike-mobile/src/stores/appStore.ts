import { createStore } from 'solid-js/store';
import { createSignal } from 'solid-js';

// User Store
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinDate: string;
  avatar?: string;
}

export interface PassportInfo {
  number: string;
  issueDate: string;
  expiryDate: string;
  status: 'active' | 'expired' | 'pending' | 'processing';
  type: 'regular' | 'official' | 'diplomatic';
}

export interface Application {
  id: string;
  type: 'new' | 'renewal' | 'replacement';
  status: 'draft' | 'submitted' | 'processing' | 'interview' | 'approved' | 'rejected' | 'completed';
  submittedAt: string;
  updatedAt: string;
  progress: number;
  documents: Document[];
}

export interface Document {
  id: string;
  type: 'ktp' | 'kk' | 'akta_lahir' | 'foto' | 'other';
  name: string;
  url: string;
  status: 'pending' | 'verified' | 'rejected';
  uploadedAt: string;
}

export interface QueueInfo {
  id: string;
  number: number;
  office: string;
  estimatedTime: string;
  status: 'waiting' | 'called' | 'serving' | 'completed';
  qrCode: string;
}

export interface Interview {
  id: string;
  date: string;
  time: string;
  office: string;
  address: string;
  type: 'in-person' | 'virtual';
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  meetingLink?: string;
}

// Global App State
export interface AppState {
  user: User | null;
  passport: PassportInfo | null;
  applications: Application[];
  currentQueue: QueueInfo | null;
  interviews: Interview[];
  notifications: Notification[];
  isLoading: boolean;
  isOnline: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

// Initial State
const initialState: AppState = {
  user: {
    id: '1',  
    name: 'Muhammad Ariq',
    email: 'ariq@mhs.unpam.ac.id',
    phone: '+62 812-3456-7890',
    address: 'Jakarta, Indonesia',
    joinDate: '2024-01-15'
  },
  passport: {
    number: 'A1234567',
    issueDate: '2024-01-15',
    expiryDate: '2034-01-15',
    status: 'active',
    type: 'regular'
  },
  applications: [
    {
      id: '1',
      type: 'new',
      status: 'processing',
      submittedAt: '2024-05-28',
      updatedAt: '2024-05-29',
      progress: 75,
      documents: []
    }
  ],
  currentQueue: null,
  interviews: [
    {
      id: '1',
      date: '2024-06-01',
      time: '10:00',
      office: 'Kantor Imigrasi Jakarta Pusat',
      address: 'Jl. HR. Rasuna Said Kav. 8-9',
      type: 'in-person',
      status: 'scheduled'
    }
  ],
  notifications: [
    {
      id: '1',
      title: 'Aplikasi Diproses',
      message: 'Aplikasi paspor Anda sedang dalam tahap verifikasi dokumen',
      type: 'info',
      read: false,
      createdAt: '2024-05-29T10:00:00Z'
    },
    {
      id: '2',
      title: 'Interview Terjadwal',
      message: 'Interview Anda dijadwalkan pada 1 Juni 2024 pukul 10:00',
      type: 'success',
      read: false,
      createdAt: '2024-05-29T09:00:00Z'
    }
  ],
  isLoading: false,
  isOnline: true
};

// Create Store
export const [appState, setAppState] = createStore(initialState);

// Loading State
export const [isLoading, setIsLoading] = createSignal(false);

// Store Actions
export const appActions = {
  // User Actions
  updateUser: (userData: Partial<User>) => {
    setAppState('user', (prev) => prev ? { ...prev, ...userData } : null);
  },

  // Application Actions
  addApplication: (application: Application) => {
    setAppState('applications', (prev) => [...prev, application]);
  },

  updateApplication: (id: string, updates: Partial<Application>) => {
    setAppState('applications', (app) => app.id === id, updates);
  },

  // Queue Actions
  setCurrentQueue: (queue: QueueInfo | null) => {
    setAppState('currentQueue', queue);
  },

  // Interview Actions
  addInterview: (interview: Interview) => {
    setAppState('interviews', (prev) => [...prev, interview]);
  },

  updateInterview: (id: string, updates: Partial<Interview>) => {
    setAppState('interviews', (interview) => interview.id === id, updates);
  },

  // Notification Actions
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setAppState('notifications', (prev) => [newNotification, ...prev]);
  },

  markNotificationAsRead: (id: string) => {
    setAppState('notifications', (notif) => notif.id === id, 'read', true);
  },

  markAllNotificationsAsRead: () => {
    setAppState('notifications', {}, 'read', true);
  },

  // App State Actions
  setLoading: (loading: boolean) => {
    setAppState('isLoading', loading);
  },

  setOnlineStatus: (online: boolean) => {
    setAppState('isOnline', online);
  }
};

// Computed Values
export const getUnreadNotificationCount = () => {
  return appState.notifications.filter(n => !n.read).length;
};

export const getCurrentApplication = () => {
  return appState.applications.find(app => 
    app.status === 'processing' || app.status === 'interview'
  );
};

export const getUpcomingInterview = () => {
  return appState.interviews.find(interview => 
    interview.status === 'scheduled' && new Date(interview.date) >= new Date()
  );
}; 