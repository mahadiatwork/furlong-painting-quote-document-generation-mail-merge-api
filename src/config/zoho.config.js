require('dotenv').config();

module.exports = {
  apiUrl: 'https://www.zohoapis.com/crm',
  accessTokenUrl: process.env.ACCESSTOKEN_URL,
  // Legacy support (optional)
  accessToken: process.env.ZOHO_ACCESS_TOKEN,
  refreshToken: process.env.ZOHO_REFRESH_TOKEN,
  clientId: process.env.ZOHO_CLIENT_ID,
  clientSecret: process.env.ZOHO_CLIENT_SECRET,
  apiDomain: process.env.ZOHO_API_DOMAIN || 'com', // com, eu, in, etc.
  // Proxy configuration (for CN network restrictions)
  proxyUrl: process.env.PROXY_URL || null // e.g., https://proxy.example.com:8080
};

