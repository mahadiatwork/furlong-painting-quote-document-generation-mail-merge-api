# Mail Merge API

A REST API for mail merge functionality with Google Services (Drive & Docs) and Zoho CRM integration.

## Features

- Generate mail merge documents using Google Docs templates
- Fetch contact data from Zoho CRM
- Manage templates in Google Drive
- Process bulk mail merges

## Tech Stack

- **Express.js** - Web framework
- **Google APIs** - Drive and Docs integration
- **Zoho CRM API** - Contact data retrieval
- **Axios** - HTTP client

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Configure your environment variables in `.env`:
   - Google API credentials
   - Zoho CRM API credentials

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Mail Merge
- `POST /api/mail-merge/generate` - Generate mail merge documents
- `GET /api/mail-merge/templates` - Get available templates from Google Drive
- `GET /api/mail-merge/contacts` - Get contacts from Zoho CRM
- `POST /api/mail-merge/process` - Process mail merge for specific contacts

## Project Structure

```
src/
├── server.js                 # Express server entry point
├── routes/                   # API routes
│   ├── health.routes.js
│   └── mailMerge.routes.js
├── controllers/              # Request handlers
│   └── mailMerge.controller.js
├── services/                 # Business logic
│   ├── mailMerge.service.js
│   ├── googleDrive.service.js
│   ├── googleDocs.service.js
│   └── zohoCrm.service.js
└── config/                   # Configuration files
    ├── google.config.js
    └── zoho.config.js
```

## Environment Variables

See `.env.example` for all required environment variables.

## Development

This is a skeleton structure. The following services need to be implemented:

1. **Google Drive Service** - Template management
2. **Google Docs Service** - Document manipulation
3. **Zoho CRM Service** - Contact data retrieval
4. **Mail Merge Service** - Core mail merge logic

## License

ISC

