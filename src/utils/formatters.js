/**
 * FlexiFit Formatting Utilities
 */

// Currency Formatting (Indian Rupee)
export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;

  return `₹${new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num)}`;
};

// Date Formatting
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';

  try {
    const date = new Date(dateString);

    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

// Time Formatting
export const formatTime = (timeString) => {
  if (!timeString) return '';
  return timeString;
};

// Number Formatting
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN').format(num || 0);
};

// Get Initials
export const getInitials = (name) => {
  if (!name) return 'FF';

  const parts = name.trim().split(' ');

  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};