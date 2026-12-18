/**
 * FlexiFit Form Validation Utilities
 */

export const isValidEmail = (email) => {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidPhone = (phone) => {
  if (!phone) return false;
  const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return re.test(String(phone).trim());
};

export const isValidPassword = (password) => {
  // At least 6 characters
  return typeof password === 'string' && password.trim().length >= 6;
};

export const isValidOTP = (otp) => {
  return /^[0-9]{4,6}$/.test(String(otp).trim());
};

export const validateRequired = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

