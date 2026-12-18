import axios from 'axios';

/**
 * FlexiFit Central Axios API Client
 * Configured with baseURL from environment variable VITE_API_BASE_URL
 */

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1').replace(/\/$/, '');

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor: inject auth token if stored
apiClient.interceptors.request.use(
  (config) => {
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('flexifit_token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: process response and intercept 401/auth expiration
apiClient.interceptors.response.use(
  (response) => {
    const payload = response.data;
    return payload?.success === true && Object.prototype.hasOwnProperty.call(payload, 'data')
      ? payload.data
      : payload;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Auto-logout or token renewal logic
      console.warn('[FlexiFit API] Unauthorized - session expired or invalid');
    }
    return Promise.reject(error);
  }
);

export default apiClient;

