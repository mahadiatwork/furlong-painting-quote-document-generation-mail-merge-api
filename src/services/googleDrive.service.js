const { google } = require('googleapis');
const config = require('../config/google.config');
const { getProxyAgent } = require('../utils/proxy');

let driveClient = null;

/**
 * Initialize Google Drive client
 */
const initializeDrive = async () => {
  if (!driveClient) {
    // Validate credentials
    if (!config.credentials.project_id || !config.credentials.private_key) {
      throw new Error('Google service account credentials are not properly configured. Please check your .env file.');
    }
    
    const auth = new google.auth.GoogleAuth({
      credentials: config.credentials,
      scopes: config.scopes
    });
    
    // Configure proxy if available
    const requestOptions = {};
    if (config.proxyUrl) {
      const proxyAgent = getProxyAgent(config.proxyUrl);
      if (proxyAgent) {
        requestOptions.httpsAgent = proxyAgent;
        requestOptions.httpAgent = proxyAgent;
      }
    }
    
    driveClient = google.drive({ 
      version: 'v3', 
      auth,
      requestOptions
    });
  }
  
  return driveClient;
};

/**
 * Get templates from Google Drive
 * @param {Object} options - Query options
 */
const getTemplates = async (options = {}) => {
  await initializeDrive();
  
  try {
    const folderId = config.templatesFolderId;
    
    if (!folderId) {
      // If no folder ID specified, try to list files (limited test)
      const response = await driveClient.files.list({
        pageSize: 10,
        fields: 'files(id, name, mimeType, createdTime)',
        q: "mimeType='application/vnd.google-apps.document'"
      });
      
      return response.data.files || [];
    }
    
    // List files in the templates folder
    const response = await driveClient.files.list({
      q: `'${folderId}' in parents and trashed=false`,
      fields: 'files(id, name, mimeType, createdTime, modifiedTime)',
      pageSize: 100
    });
    
    return response.data.files || [];
  } catch (error) {
    console.error('Error fetching templates from Google Drive:', error.message);
    throw new Error(`Failed to fetch templates: ${error.message}`);
  }
};

/**
 * Get file from Google Drive by ID
 * @param {string} fileId - Google Drive file ID
 */
const getFile = async (fileId) => {
  // TODO: Implement file fetching
  await initializeDrive();
  
  // Placeholder implementation
  throw new Error('Not implemented');
};

/**
 * Create a copy of a file in Google Drive
 * @param {string} fileId - Source file ID
 * @param {string} name - New file name
 * @param {string} folderId - Destination folder ID
 */
const copyFile = async (fileId, name, folderId = null) => {
  // TODO: Implement file copying
  await initializeDrive();
  
  // Placeholder implementation
  throw new Error('Not implemented');
};

module.exports = {
  initializeDrive,
  getTemplates,
  getFile,
  copyFile
};

