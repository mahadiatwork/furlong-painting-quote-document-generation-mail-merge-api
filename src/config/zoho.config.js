require('dotenv').config();

module.exports = {
  apiUrl: `https://www.zohoapis.com/crm/v3`,
  accessToken: process.env.ZOHO_ACCESS_TOKEN,
  refreshToken: process.env.ZOHO_REFRESH_TOKEN,
  clientId: process.env.ZOHO_CLIENT_ID,
  clientSecret: process.env.ZOHO_CLIENT_SECRET,
  apiDomain: process.env.ZOHO_API_DOMAIN || 'com' // com, eu, in, etc.
};

