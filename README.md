# Javamifi x Garuda Frontend

A Vue 3 application with multiple environment support for local, development, and production.

## Environment Setup

This project supports multiple environments:

- **Local** (`local`) - For local development
- **Development** (`development`) - For development server
- **Production** (`production`) - For production builds

### Environment Files

Copy the example files and configure them for your environment:

```bash
# For local development
cp env.local.example .env.local

# For development server
cp env.development.example .env.development

# For production
cp env.production.example .env.production
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_NODE_ENV` | Environment name | `local` |
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:3000` |
| `VITE_APP_TITLE` | Application title | `Javamifi x Garuda` |
| `VITE_APP_VERSION` | Application version | `1.0.0` |
| `VITE_DEBUG_MODE` | Enable debug logging | `true` |

## Development

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
# Default (development mode)
npm run dev

# Local environment
npm run dev:local

# Development environment
npm run dev:development
```

### Build for Production

```bash
# Production build
npm run build:production

# Development build
npm run build:development

# Local build
npm run build:local
```

### Preview Build

```bash
# Preview production build
npm run preview:production

# Preview development build
npm run preview:development

# Preview local build
npm run preview:local
```

## Project Structure

```
src/
├── components/          # Vue components
├── composables/         # Vue composables
│   └── useEnvironment.ts # Environment utilities
├── pages/              # Page components
├── router/             # Vue Router configuration
├── store/              # Pinia stores
├── assets/             # Static assets
├── api.ts              # API configuration
└── main.ts             # Application entry point
```

## Environment-Specific Features

### Debug Mode
When `VITE_DEBUG_MODE=true`, the application will:
- Show environment badge in the top-right corner
- Display environment information in the footer
- Log API requests and responses
- Show detailed error messages

### Environment Badge
In non-production environments, a yellow badge shows the current environment in the top-right corner.

### API Configuration
The API base URL is automatically configured based on the environment:
- **Local**: `http://localhost:3000`
- **Development**: `https://dev-api.javamifi.com`
- **Production**: `https://api.javamifi.com`

## Using Environment Variables in Components

```vue
<script setup lang="ts">
import { useEnvironment } from '@/composables/useEnvironment'

const { config, isLocal, isDevelopment, isProduction, log } = useEnvironment()

// Access environment variables
console.log(config.value.apiBaseUrl)

// Conditional rendering based on environment
if (isLocal.value) {
  log('Running in local mode')
}
</script>
```

## Build Optimization

The build process includes:
- **Code splitting**: Vendor and utility libraries are split into separate chunks
- **Source maps**: Enabled in debug mode for better debugging
- **PWA support**: Progressive Web App configuration
- **Environment-specific builds**: Different configurations for each environment

## Troubleshooting

### Environment Variables Not Loading
1. Make sure the `.env` file exists in the project root
2. Verify the file name matches the mode (e.g., `.env.local` for local mode)
3. Check that variables are prefixed with `VITE_`

### API Connection Issues
1. Verify the `VITE_API_BASE_URL` is correct for your environment
2. Check that the backend server is running
3. Review browser console for CORS errors

### Build Errors
1. Run `npm run install` to ensure all dependencies are installed
2. Check TypeScript errors with `npm run build`
3. Verify environment files are properly configured