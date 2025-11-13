const axios = require('axios');
const config = require('../config/zoho.config');
const { getProxyAgent } = require('../utils/proxy');

// Create axios instance with proxy support
const createAxiosInstance = () => {
  const axiosConfig = {};
  
  if (config.proxyUrl) {
    const proxyAgent = getProxyAgent(config.proxyUrl);
    if (proxyAgent) {
      axiosConfig.httpsAgent = proxyAgent;
      axiosConfig.httpAgent = proxyAgent;
    }
  }
  
  return axios.create(axiosConfig);
};

// Use a single axios instance with proxy configuration
const axiosInstance = createAxiosInstance();

/**
 * Get access token from ACCESSTOKEN_URL
 * Fetches a fresh token before each request as per integration guide
 */
const getAccessToken = async () => {
  if (!config.accessTokenUrl) {
    throw new Error('ACCESSTOKEN_URL is not configured in environment variables');
  }

  try {
    const response = await axiosInstance.get(config.accessTokenUrl);
    
    if (!response.data.access_token) {
      throw new Error('Access token not found in response');
    }
    
    return response.data.access_token;
  } catch (error) {
    console.error('Error fetching access token:', error.message);
    throw new Error(`Failed to get access token: ${error.message}`);
  }
};

/**
 * Get contacts from Zoho CRM
 * @param {Object} options - Query options
 * @param {number} options.limit - Number of records to fetch
 * @param {number} options.offset - Offset for pagination
 */
const getContacts = async ({ limit = 50, offset = 0 } = {}) => {
  try {
    const accessToken = await getAccessToken();
    
    const response = await axiosInstance.get(
      `${config.apiUrl}/v2/Contacts`,
      {
        headers: {
          Authorization: accessToken,
          'Content-Type': 'application/json'
        },
        params: {
          per_page: limit,
          page: Math.floor(offset / limit) + 1
        }
      }
    );
    
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(`Zoho CRM API error: ${errorMessage}`);
  }
};

/**
 * Get a specific contact by ID
 * @param {string} contactId - Zoho CRM contact ID
 */
const getContactById = async (contactId) => {
  try {
    const accessToken = await getAccessToken();
    
    const response = await axiosInstance.get(
      `${config.apiUrl}/v2/Contacts/${contactId}`,
      {
        headers: {
          Authorization: accessToken,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.data.data?.[0] || response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(`Zoho CRM API error: ${errorMessage}`);
  }
};

/**
 * Search contacts in Zoho CRM
 * @param {string} criteria - Search criteria (e.g., "(Email:equals:user@example.com)")
 */
const searchContacts = async (criteria) => {
  try {
    const accessToken = await getAccessToken();
    
    const response = await axiosInstance.get(
      `${config.apiUrl}/v2/Contacts/search`,
      {
        headers: {
          Authorization: accessToken,
          'Content-Type': 'application/json'
        },
        params: {
          criteria: criteria
        }
      }
    );
    
    return response.data.data || [];
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(`Zoho CRM API error: ${errorMessage}`);
  }
};

/**
 * Get multiple contacts by IDs
 * @param {Array<string>} contactIds - Array of Zoho CRM contact IDs
 */
const getContactsByIds = async (contactIds) => {
  try {
    const accessToken = await getAccessToken();
    
    // Zoho allows fetching multiple records by IDs
    const ids = contactIds.join(',');
    const response = await axiosInstance.get(
      `${config.apiUrl}/v2/Contacts`,
      {
        headers: {
          Authorization: accessToken,
          'Content-Type': 'application/json'
        },
        params: {
          ids: ids
        }
      }
    );
    
    return response.data.data || [];
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(`Zoho CRM API error: ${errorMessage}`);
  }
};

module.exports = {
  getAccessToken,
  getContacts,
  getContactById,
  getContactsByIds,
  searchContacts
};

