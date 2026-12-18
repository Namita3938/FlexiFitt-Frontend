import apiClient from './api';

const STORAGE_KEY_USER = 'flexifit_user';
const STORAGE_KEY_TOKEN = 'flexifit_token';
const RESET_TOKEN_KEY = 'flexifit_password_reset_token';
const ADMIN_ROLES = ['Super Admin', 'Owner', 'Branch Manager'];

function persistSession(response) {
  if (!response?.token || !response?.user) {
    throw new Error('The API returned an incomplete authentication response.');
  }
  localStorage.setItem(STORAGE_KEY_TOKEN, response.token);
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(response.user));
  return response;
}

export const authService = {
  async login(email, password) {
    return persistSession(await apiClient.post('/auth/login', { email, password }));
  },

  async adminLogin(email, password) {
    const response = await apiClient.post('/auth/login', { email, password });
    if (!ADMIN_ROLES.includes(response?.user?.role)) {
      throw new Error('This account does not have administrator access.');
    }
    return persistSession(response);
  },

  async register(userData) {
    const name = userData.name || [userData.firstName, userData.lastName].filter(Boolean).join(' ').trim();
    const response = await apiClient.post('/auth/register', {
      name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      branchId: userData.branchId
    });
    return persistSession(response);
  },

  forgotPassword(email) {
    return apiClient.post('/auth/forgot-password', { email });
  },

  async verifyOTP(email, otpCode) {
    const response = await apiClient.post('/auth/verify-otp', { email, otpCode });
    if (!response?.resetToken) throw new Error('The API did not return a password reset token.');
    sessionStorage.setItem(RESET_TOKEN_KEY, response.resetToken);
    return response;
  },

  async resetPassword(_email, _otp, newPassword) {
    const resetToken = sessionStorage.getItem(RESET_TOKEN_KEY);
    if (!resetToken) throw new Error('Password reset verification has expired. Request a new code.');
    const response = await apiClient.post('/auth/reset-password', { resetToken, newPassword });
    sessionStorage.removeItem(RESET_TOKEN_KEY);
    return response;
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
  },

  getCurrentUser() {
    try {
      const user = localStorage.getItem(STORAGE_KEY_USER);
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  isAuthenticated() {
    return Boolean(localStorage.getItem(STORAGE_KEY_TOKEN));
  }
};

export default authService;
