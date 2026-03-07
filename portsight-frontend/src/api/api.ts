import axios from 'axios';

// Create an Axios instance that points to our backend
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach JWT token to every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('portsight_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (name: string, email: string, password: string, role?: string) => {
    const response = await apiClient.post('/auth/register', { name, email, password, role });
    return response.data;
  },

  getMe: async (token?: string) => {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const response = await apiClient.get('/auth/me', { headers });
    return response.data;
  },
};

export const projectAPI = {
  // Get all projects
  getAllProjects: async () => {
    const response = await apiClient.get('/projects');
    return response.data;
  },
  
  // Get a single project
  getProjectById: async (id: string) => {
    const response = await apiClient.get(`/projects/${id}`);
    return response.data;
  },
  
  // Create a new project
  createProject: async (projectData: any) => {
    const response = await apiClient.post('/projects', projectData);
    return response.data;
  },
  // Get all governance decisions
  getDecisionLog: async () => {
    const response = await apiClient.get('/projects/global/decisions');
    return response.data;
  },

  // Save a new decision
  logDecision: async (projectId: string, decisionData: any) => {
    const response = await apiClient.post(`/projects/${projectId}/decisions`, decisionData);
    return response.data;
  }
};