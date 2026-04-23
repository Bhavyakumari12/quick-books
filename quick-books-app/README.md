# QuickBooks Integration Frontend

A production-ready React + Vite frontend for QuickBooks OAuth integration and data synchronization.

## Features

- 🔐 QuickBooks OAuth Integration
- 📊 Customer Management
- 📄 Invoice Management
- 🔄 Full and Delta Sync
- 📱 Responsive Design
- ⚡ Fast with Vite
- 🎨 Clean UI Components
- 🛡️ Error Handling

## Project Setup

### Prerequisites

- Node.js 14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file (if not exists)
cp .env.example .env.local

# Update .env.local with your backend API URL
```

### Development

```bash
# Start development server
npm run dev

# Server will run at http://localhost:3000
```

### Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/           # Images, icons
├── components/       # Reusable UI components (Button, Table, Loader, etc.)
├── pages/           # Page-level components (Login, Dashboard)
├── services/        # API service layer
├── hooks/           # Custom React hooks
├── context/         # Global state management
├── layouts/         # Layout components (Navbar, MainLayout)
├── utils/           # Helper functions
├── constants/       # API endpoints and constants
├── App.jsx          # Main App component with routing
└── main.jsx         # Entry point
```

## Available Routes

- `/` - Login Page
- `/home` - Dashboard (Protected)

## API Integration

The frontend integrates with a Node.js backend at:
- Default: `http://localhost:5000/api`
- Configurable via `VITE_API_BASE_URL` env variable

### Backend Endpoints

- `GET /api/auth/connect` - Get QuickBooks OAuth URL
- `POST /api/auth/logout` - Logout user
- `GET /api/customers` - Fetch customers
- `GET /api/customers/delta` - Delta sync customers
- `GET /api/invoices` - Fetch invoices
- `GET /api/invoices/delta` - Delta sync invoices
- `POST /api/invoices/sync/full` - Full sync invoices
- `POST /api/invoices/sync/delta` - Delta sync invoices

## Technologies Used

- **React 18** - UI Library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP Client
- **CSS3** - Styling

## Component Documentation

### Button Component
```jsx
<Button 
  variant="primary|secondary|danger|success"
  size="sm|md|lg"
  loading={false}
  onClick={handler}
>
  Click me
</Button>
```

### Table Component
```jsx
<Table 
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email', render: (value) => value.toUpperCase() }
  ]}
  data={data}
  loading={false}
/>
```

### Loader Component
```jsx
<Loader size="sm|md|lg" text="Loading..." />
```

### ErrorMessage Component
```jsx
<ErrorMessage 
  message="Error occurred"
  onDismiss={() => setError(null)}
/>
```

## Error Handling

The application handles errors gracefully:
- Network errors are caught and displayed
- API errors show user-friendly messages
- 401 errors redirect to login
- Components show loading and error states

## State Management

- Uses React Hooks (useState, useEffect) for local state
- Auth context for global authentication state
- No external state management library (Redux) for simplicity

## Performance Optimizations

- Code splitting with React Router
- Lazy loading components
- Optimized re-renders with useCallback
- Efficient API calls with service layer

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

1. Keep components small and reusable
2. Separate business logic in services
3. Use meaningful naming conventions
4. Avoid inline complex logic in JSX
5. Handle all error cases
6. Show loading states for async operations

## Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5000/api  # Backend API URL
VITE_APP_ENV=development                     # App environment
```

## License

MIT

## Support

For issues or questions, please check the backend documentation or contact the development team.
