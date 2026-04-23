const QUICKBOOKS_ENDPOINTS = {
  CUSTOMERS: '/company/{companyId}/customer',
  INVOICES: '/company/{companyId}/invoices',
};

const SYNC_TYPES = {
  FULL: 'full',
  DELTA: 'delta',
};

export { QUICKBOOKS_ENDPOINTS, SYNC_TYPES };
