// HTTP Status Messages
export const HTTP_STATUS = {
  SUCCESS: 'Success',
  ERROR: 'Error',
  LOADING: 'Loading',
  NOT_FOUND: 'Not Found',
  UNAUTHORIZED: 'Unauthorized',
  FORBIDDEN: 'Forbidden',
  SERVER_ERROR: 'Server Error',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Unauthorized. Please log in again.',
  FETCH_CUSTOMERS_ERROR: 'Failed to fetch customers.',
  FETCH_INVOICES_ERROR: 'Failed to fetch invoices.',
  SYNC_CUSTOMERS_ERROR: 'Failed to sync customers.',
  SYNC_INVOICES_ERROR: 'Failed to sync invoices.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CUSTOMERS_FETCHED: 'Customers fetched successfully.',
  INVOICES_FETCHED: 'Invoices fetched successfully.',
  SYNC_CUSTOMERS_SUCCESS: 'Customers synchronized successfully.',
  SYNC_INVOICES_SUCCESS: 'Invoices synchronized successfully.',
};

export default {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
