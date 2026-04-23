const QUICKBOOKS_CONFIG = {
  authUrl: process.env.QUICKBOOKS_AUTH_URL,
  tokenUrl: process.env.QUICKBOOKS_TOKEN_URL,
  apiBaseUrl: process.env.QUICKBOOKS_API_BASE_URL,
  clientId: process.env.QUICKBOOKS_CLIENT_ID,
  clientSecret: process.env.QUICKBOOKS_CLIENT_SECRET,
  redirectUri: process.env.QUICKBOOKS_REDIRECT_URI,
  sandbox: process.env.QUICKBOOKS_SANDBOX === 'true',
};

export default QUICKBOOKS_CONFIG;