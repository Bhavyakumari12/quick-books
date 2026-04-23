// API Endpoints Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  CONNECT: `${API_BASE_URL}/auth/connect`,
  CALLBACK: `${API_BASE_URL}/auth/callback`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,

  // Customer endpoints
  GET_CUSTOMERS: `${API_BASE_URL}/customers`,
  SYNC_CUSTOMERS: `${API_BASE_URL}/customers/sync`,
  GET_CUSTOMERS_DELTA: `${API_BASE_URL}/customers/delta`,

  // Invoice endpoints
  GET_INVOICES: `${API_BASE_URL}/invoices`,
  SYNC_INVOICES: `${API_BASE_URL}/invoices/sync`,
  GET_INVOICES_DELTA: `${API_BASE_URL}/invoices/delta`,
};

export default API_ENDPOINTS;
