const { HttpsProxyAgent } = require('https-proxy-agent');
const { HttpProxyAgent } = require('http-proxy-agent');

/**
 * Get proxy agent for HTTPS requests
 * @param {string} proxyUrl - Proxy URL (e.g., https://proxy.example.com:8080)
 * @returns {HttpsProxyAgent|null} Proxy agent or null if no proxy configured
 */
const getHttpsProxyAgent = (proxyUrl) => {
  if (!proxyUrl) {
    return null;
  }

  try {
    return new HttpsProxyAgent(proxyUrl);
  } catch (error) {
    console.error('Error creating HTTPS proxy agent:', error.message);
    return null;
  }
};

/**
 * Get proxy agent for HTTP requests
 * @param {string} proxyUrl - Proxy URL (e.g., http://proxy.example.com:8080)
 * @returns {HttpProxyAgent|null} Proxy agent or null if no proxy configured
 */
const getHttpProxyAgent = (proxyUrl) => {
  if (!proxyUrl) {
    return null;
  }

  try {
    return new HttpProxyAgent(proxyUrl);
  } catch (error) {
    console.error('Error creating HTTP proxy agent:', error.message);
    return null;
  }
};

/**
 * Get proxy agent based on URL protocol
 * @param {string} proxyUrl - Proxy URL
 * @returns {HttpsProxyAgent|HttpProxyAgent|null} Proxy agent or null
 */
const getProxyAgent = (proxyUrl) => {
  if (!proxyUrl) {
    return null;
  }

  if (proxyUrl.startsWith('https://')) {
    return getHttpsProxyAgent(proxyUrl);
  } else if (proxyUrl.startsWith('http://')) {
    return getHttpProxyAgent(proxyUrl);
  } else {
    // Default to HTTPS if no protocol specified
    return getHttpsProxyAgent(`https://${proxyUrl}`);
  }
};

module.exports = {
  getHttpsProxyAgent,
  getHttpProxyAgent,
  getProxyAgent
};

