// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.mpaspor.kemenkumham.go.id';
const API_VERSION = 'v1';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  REGISTER: '/auth/register',
  
  // User
  USER_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
  
  // Applications
  APPLICATIONS: '/applications',
  APPLICATION_DETAIL: (id: string) => `/applications/${id}`,
  SUBMIT_APPLICATION: '/applications/submit',
  
  // Documents
  UPLOAD_DOCUMENT: '/documents/upload',
  DOCUMENT_DETAIL: (id: string) => `/documents/${id}`,
  
  // Queue
  OFFICES: '/offices',
  QUEUE_STATUS: (officeId: string) => `/offices/${officeId}/queue`,
  TAKE_QUEUE: '/queue/take',
  QUEUE_DETAIL: (queueId: string) => `/queue/${queueId}`,
  
  // Interviews
  INTERVIEWS: '/interviews',
  SCHEDULE_INTERVIEW: '/interviews/schedule',
  INTERVIEW_DETAIL: (id: string) => `/interviews/${id}`,
  
  // Notifications
  NOTIFICATIONS: '/notifications',
  MARK_READ: (id: string) => `/notifications/${id}/read`,
  
  // Tracking
  TRACK_APPLICATION: (id: string) => `/tracking/${id}`,
  
  // Passport
  PASSPORT_INFO: '/passport',
  PASSPORT_RENEWAL: '/passport/renewal'
};

// HTTP Client
class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = `${baseURL}/api/${API_VERSION}`;
    this.token = localStorage.getItem('auth_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  // HTTP Methods
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // File upload
  async uploadFile<T>(endpoint: string, file: File, additionalData?: any): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);
    
    if (additionalData) {
      Object.keys(additionalData).forEach(key => {
        formData.append(key, additionalData[key]);
      });
    }

    return this.request<T>(endpoint, {
      method: 'POST',
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      body: formData,
    });
  }
}

// Create API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// API Service Functions
export const authService = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post(API_ENDPOINTS.LOGIN, { email, password });
    return response;
  },

  logout: async () => {
    await apiClient.post(API_ENDPOINTS.LOGOUT);
    apiClient.clearToken();
  },

  register: async (userData: any) => {
    return apiClient.post(API_ENDPOINTS.REGISTER, userData);
  }
};

export const userService = {
  getProfile: async () => {
    return apiClient.get(API_ENDPOINTS.USER_PROFILE);
  },

  updateProfile: async (userData: any) => {
    return apiClient.put(API_ENDPOINTS.UPDATE_PROFILE, userData);
  }
};

export const applicationService = {
  getApplications: async () => {
    return apiClient.get(API_ENDPOINTS.APPLICATIONS);
  },

  getApplication: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.APPLICATION_DETAIL(id));
  },

  submitApplication: async (applicationData: any) => {
    return apiClient.post(API_ENDPOINTS.SUBMIT_APPLICATION, applicationData);
  },

  updateApplication: async (id: string, updates: any) => {
    return apiClient.patch(API_ENDPOINTS.APPLICATION_DETAIL(id), updates);
  }
};

export const documentService = {
  uploadDocument: async (file: File, documentType: string, applicationId?: string) => {
    return apiClient.uploadFile(API_ENDPOINTS.UPLOAD_DOCUMENT, file, {
      type: documentType,
      applicationId
    });
  },

  getDocument: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.DOCUMENT_DETAIL(id));
  }
};

export const queueService = {
  getOffices: async () => {
    return apiClient.get(API_ENDPOINTS.OFFICES);
  },

  getQueueStatus: async (officeId: string) => {
    return apiClient.get(API_ENDPOINTS.QUEUE_STATUS(officeId));
  },

  takeQueue: async (officeId: string, serviceType: string) => {
    return apiClient.post(API_ENDPOINTS.TAKE_QUEUE, { officeId, serviceType });
  },

  getQueueDetail: async (queueId: string) => {
    return apiClient.get(API_ENDPOINTS.QUEUE_DETAIL(queueId));
  }
};

export const interviewService = {
  getInterviews: async () => {
    return apiClient.get(API_ENDPOINTS.INTERVIEWS);
  },

  scheduleInterview: async (interviewData: any) => {
    return apiClient.post(API_ENDPOINTS.SCHEDULE_INTERVIEW, interviewData);
  },

  getInterview: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.INTERVIEW_DETAIL(id));
  },

  updateInterview: async (id: string, updates: any) => {
    return apiClient.patch(API_ENDPOINTS.INTERVIEW_DETAIL(id), updates);
  }
};

export const notificationService = {
  getNotifications: async () => {
    return apiClient.get(API_ENDPOINTS.NOTIFICATIONS);
  },

  markAsRead: async (id: string) => {
    return apiClient.patch(API_ENDPOINTS.MARK_READ(id));
  }
};

export const trackingService = {
  trackApplication: async (id: string) => {
    return apiClient.get(API_ENDPOINTS.TRACK_APPLICATION(id));
  }
};

export const passportService = {
  getPassportInfo: async () => {
    return apiClient.get(API_ENDPOINTS.PASSPORT_INFO);
  },

  requestRenewal: async (renewalData: any) => {
    return apiClient.post(API_ENDPOINTS.PASSPORT_RENEWAL, renewalData);
  }
};

// Mock API for development
export const mockApi = {
  // Simulate network delay
  delay: (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms)),

  // Mock responses
  login: async (email: string, password: string) => {
    await mockApi.delay(1000);
    if (email === 'ahmad@gmail.com' && password === '123') {
      return {
        success: true,
        token: 'mock-jwt-token',
        user: {
          id: '1',
          name: 'Ahmad Fathullah',
          email: 'ahmad@gmail.com'
        }
      };
    }
    throw new Error('Invalid credentials');
  },

  getApplications: async () => {
    await mockApi.delay(800);
    return {
      success: true,
      data: [
        {
          id: '1',
          type: 'new',
          status: 'processing',
          submittedAt: '2024-05-28',
          progress: 75
        }
      ]
    };
  },

  takeQueue: async (officeId: string) => {
    await mockApi.delay(1500);
    return {
      success: true,
      data: {
        id: Date.now().toString(),
        number: Math.floor(Math.random() * 100) + 1,
        estimatedTime: '12:00',
        qrCode: 'mock-qr-code-data'
      }
    };
  }
};

// Environment check for using mock API
export const isDevelopment = import.meta.env.DEV;
export const useMockApi = isDevelopment && !import.meta.env.VITE_USE_REAL_API; 