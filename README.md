# Gatherer

A React Router 7 Framework mode application built with TypeScript and functional programming principles.

**Created**: November 9, 2025

## Features

- 🚀 Server-side rendering with React Router 7
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization with Vite
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 🧩 Functional programming approach
- 📖 [React Router docs](https://reactrouter.com/)

## Development Guidelines

- Follow React and TypeScript best practices
- Use React Router 7 framework conventions
- Keep components modular and reusable
- Prefer functional programming (FP) style for all code
  - Use pure functions where possible
  - Favor immutability and composition
  - Avoid side effects and mutations
  - Use functional React components with hooks

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Testing

Test structure:

- `tests/fixtures/` - Immutable test data (users, posts, etc.)
- `tests/mocks/` - MSW handlers for API mocking
- `tests/utils/` - Pure helper functions

Example usage:

```typescript
import { mockUser, mockUsers } from '@/tests/fixtures'
import { deepClone, delay } from '@/tests/utils/test-helpers'
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for commit message guidelines and development workflow.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
