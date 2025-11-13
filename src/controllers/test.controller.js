const googleDriveService = require('../services/googleDrive.service');
const zohoCrmService = require('../services/zohoCrm.service');

/**
 * Test Google Drive and Zoho CRM connections
 */
const testConnections = async (req, res, next) => {
  const results = {
    google: { connected: false, error: null, details: null },
    zoho: { connected: false, error: null, details: null },
    timestamp: new Date().toISOString()
  };

  // Test Google Drive connection
  try {
    await googleDriveService.initializeDrive();
    const templates = await googleDriveService.getTemplates();
    results.google = {
      connected: true,
      error: null,
      details: {
        message: 'Google Drive connection successful',
        templatesFound: Array.isArray(templates) ? templates.length : 0
      }
    };
  } catch (error) {
    results.google = {
      connected: false,
      error: error.message,
      details: null
    };
  }

  // Test Zoho CRM connection
  try {
    const accessToken = await zohoCrmService.getAccessToken();
    const contacts = await zohoCrmService.getContacts({ limit: 1 });
    results.zoho = {
      connected: true,
      error: null,
      details: {
        message: 'Zoho CRM connection successful',
        accessTokenReceived: !!accessToken,
        contactsAvailable: contacts?.data?.length || contacts?.length || 0
      }
    };
  } catch (error) {
    results.zoho = {
      connected: false,
      error: error.message,
      details: null
    };
  }

  const allConnected = results.google.connected && results.zoho.connected;
  
  res.status(allConnected ? 200 : 207).json({
    success: allConnected,
    message: allConnected 
      ? 'All connections successful' 
      : 'Some connections failed',
    results
  });
};

module.exports = {
  testConnections
};

