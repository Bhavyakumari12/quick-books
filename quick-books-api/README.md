# QuickBooks Backend Integration

A production-ready Node.js backend for MERN applications that integrates with QuickBooks using OAuth 2.0 via REST APIs (no SDK usage).

## Features

- OAuth 2.0 authentication with QuickBooks
- Automatic token refresh
- Customer and invoice synchronization (full and delta sync)
- Clean, scalable architecture with separation of concerns
- MongoDB with Mongoose for data persistence
- Structured logging and error handling

## Project Structure

```
src/
├── config/          # Environment and database configuration
├── models/          # Mongoose schemas
├── controllers/     # Request handling and response formatting
├── services/        # Business logic and external API interactions
├── routes/          # API route definitions
├── middleware/      # Authentication, error handling, async wrapper
├── utils/           # Helper functions (logger, errors, dates)
├── constants/       # Static values and enums
├── app.js           # Express app setup
└── server.js        # Server bootstrap
```

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` file with your QuickBooks credentials
4. Start MongoDB
5. Run the server: `npm run dev`

## API Endpoints

### Authentication
- `GET /api/auth/connect` - Initiate OAuth flow
- `GET /api/auth/callback` - OAuth callback

### Customers
- `POST /api/customers/sync/full` - Full customer sync
- `POST /api/customers/sync/delta` - Delta customer sync

### Invoices
- `POST /api/invoices/sync/full` - Full invoice sync
- `POST /api/invoices/sync/delta` - Delta invoice sync

## Environment Variables

See `.env` file for required variables.