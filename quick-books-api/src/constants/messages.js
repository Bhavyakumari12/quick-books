const ERROR_MESSAGES = {
  COMPANY_ID_REQUIRED: 'Company ID is required',
  FAILED_SYNC_CUSTOMERS: 'Failed to sync customers',
  FAILED_SYNC_INVOICES: 'Failed to sync invoices',
  AUTHORIZATION_CODE_REQUIRED: 'Authorization code not provided',
  FAILED_INITIATE_OAUTH: 'Failed to initiate OAuth',
  FAILED_COMPLETE_OAUTH: 'Failed to complete OAuth',
  NO_TOKEN_PROVIDED: 'No token provided',
  ROUTE_NOT_FOUND: 'Route not found',
};

const SUCCESS_MESSAGES = {
  FULL_CUSTOMER_SYNC_COMPLETED: 'Full customer sync completed',
  DELTA_CUSTOMER_SYNC_COMPLETED: 'Delta customer sync completed',
  FULL_INVOICE_SYNC_COMPLETED: 'Full invoice sync completed',
  DELTA_INVOICE_SYNC_COMPLETED: 'Delta invoice sync completed',
  API_IS_HEALTHY: 'API is healthy',
};

const LOG_MESSAGES = {
  REDIRECTING_TO_QB_AUTH: 'Redirecting to QuickBooks auth URL',
  ERROR_IN_CONNECT: 'Error in connect',
  OAUTH_ERROR_FROM_QB: 'OAuth error from QuickBooks',
  OAUTH_CALLBACK_SUCCESSFUL: 'OAuth callback successful',
  ERROR_IN_OAUTH_CALLBACK: 'Error in OAuth callback',
  FETCHING_CUSTOMERS: 'Fetching customers',
  FETCHING_INVOICES: 'Fetching invoices',
  STARTING_FULL_CUSTOMER_SYNC: 'Starting full customer sync',
  FULL_CUSTOMER_SYNC_COMPLETED_LOG: 'Full customer sync completed',
  ERROR_IN_FULL_CUSTOMER_SYNC: 'Error in full customer sync',
  STARTING_DELTA_CUSTOMER_SYNC: 'Starting delta customer sync',
  DELTA_CUSTOMER_SYNC_COMPLETED_LOG: 'Delta customer sync completed',
  ERROR_IN_DELTA_CUSTOMER_SYNC: 'Error in delta customer sync',
  STARTING_FULL_INVOICE_SYNC: 'Starting full invoice sync',
  FULL_INVOICE_SYNC_COMPLETED_LOG: 'Full invoice sync completed',
  ERROR_IN_FULL_INVOICE_SYNC: 'Error in full invoice sync',
  STARTING_DELTA_INVOICE_SYNC: 'Starting delta invoice sync',
  DELTA_INVOICE_SYNC_COMPLETED_LOG: 'Delta invoice sync completed',
  ERROR_IN_DELTA_INVOICE_SYNC: 'Error in delta invoice sync',
  TOKENS_STORED_SUCCESSFULLY: 'Tokens stored successfully',
  ERROR_STORING_TOKENS: 'Error storing tokens',
  ERROR_RETRIEVING_TOKENS: 'Error retrieving tokens',
  TOKEN_REFRESHED_SUCCESSFULLY: 'Token refreshed successfully',
  ERROR_REFRESHING_TOKEN: 'Error refreshing token',
  QB_API_GET_ERROR: 'QuickBooks API GET error',
  QB_API_POST_ERROR: 'QuickBooks API POST error',
  ERROR_OCCURRED: 'Error occurred',
};

export { ERROR_MESSAGES, SUCCESS_MESSAGES, LOG_MESSAGES };
