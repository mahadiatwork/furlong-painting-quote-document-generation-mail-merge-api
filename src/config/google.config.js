require('dotenv').config();

module.exports = {
  credentials: {
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET,
    redirect_uris: process.env.GOOGLE_REDIRECT_URIS?.split(',') || [],
    // For service account:
    // type: 'service_account',
    // project_id: process.env.GOOGLE_PROJECT_ID,
    // private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
    // private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    // client_email: process.env.GOOGLE_CLIENT_EMAIL,
  },
  scopes: [
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/documents'
  ],
  templatesFolderId: process.env.GOOGLE_TEMPLATES_FOLDER_ID,
  outputFolderId: process.env.GOOGLE_OUTPUT_FOLDER_ID
};

