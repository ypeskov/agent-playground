# Guess the Number - React SPA

A modern Single Page Application (SPA) for a number guessing game, built with React, TypeScript, Vite, and the TanStack ecosystem.

## Tech Stack

- **React** 18+ - UI library
- **TypeScript** 5+ - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **TanStack Router** - Type-safe routing
- **TanStack Query** - Data fetching and state management
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Prerequisites

- Node.js v18 or later
- npm or yarn package manager

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### 3. Build for Production

```bash
npm run build
```

This will:
- Type-check the code with TypeScript
- Build optimized production assets to the `dist/` directory

### 4. Preview Production Build

```bash
npm run preview
```

This serves the production build locally for testing.

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint on the codebase
- `npm run format` - Format code with Prettier

## Project Structure

```
.
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/           # Page-level components
│   ├── routes/          # TanStack Router configuration
│   ├── lib/             # Utility functions and helpers
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Root application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies and scripts
```

## Routes

- `/` - Home page with game instructions
- `/game` - Game page (placeholder for future implementation)

## Features

- Fast development with Vite HMR
- Type-safe routing with TanStack Router
- Strict TypeScript configuration
- Modern React patterns (functional components, hooks)
- Responsive design
- Code quality tools (ESLint, Prettier)
- Path aliases (`@/` for `src/`)

## Environment Variables

Create a `.env` file in the project root (use `.env.example` as template):

```bash
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_TITLE=Guess the Number Game
```

All environment variables must be prefixed with `VITE_` to be accessible in the application.

## Development Guidelines

- All code must be written in TypeScript with strict mode enabled
- Use functional components and React hooks
- Follow the established directory structure
- Run `npm run lint` before committing code
- Format code with `npm run format`

## Browser Support

Supports the latest 2 versions of:
- Chrome
- Firefox
- Safari
- Edge

## License

Private project

## Notes

This is the base project structure. Game logic and additional features will be implemented in subsequent tasks.
