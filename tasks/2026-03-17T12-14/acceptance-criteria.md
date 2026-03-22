# Acceptance Criteria: React/Tanstack SPA Base Structure for "Guess the Number" Game

## AC-1: Project Successfully Initialized with Vite and TypeScript
**Given** Node.js v18+ is installed on the system
**When** the project initialization is complete
**Then** the following must be true:
- A `package.json` file exists with project metadata and dependencies
- A `vite.config.ts` file exists with valid Vite configuration
- A `tsconfig.json` file exists with strict TypeScript settings enabled
- A `tsconfig.node.json` file exists for Vite/Node-specific TypeScript configuration
- The project structure follows standard Vite + React conventions

## AC-2: All Required Dependencies Are Installed
**Given** the project is initialized
**When** checking the `package.json` file
**Then** the following dependencies must be present:
- `react` and `react-dom` (v18+)
- `@tanstack/react-router` (latest stable)
- `@tanstack/react-query` (latest stable)
- TypeScript as a dev dependency (v5+)
- Vite as a dev dependency (latest stable)
- ESLint and related plugins as dev dependencies
- Prettier as a dev dependency
- All dependencies must install without errors when running `npm install` or `yarn install`

## AC-3: Directory Structure Is Created
**Given** the project is initialized
**When** inspecting the `src/` directory
**Then** the following directories and files must exist:
- `src/components/` (directory for reusable components)
- `src/pages/` (directory for page components)
- `src/routes/` (directory for routing configuration)
- `src/lib/` (directory for utilities)
- `src/hooks/` (directory for custom hooks)
- `src/types/` (directory for TypeScript types)
- `src/App.tsx` (root component)
- `src/main.tsx` (entry point)
- `public/` directory for static assets
- All directories may contain placeholder files or `.gitkeep` files to ensure they are tracked by git

## AC-4: Tanstack Router Is Configured and Working
**Given** the project is initialized and dependencies are installed
**When** running the development server and navigating to the application
**Then** the following must be true:
- At least two routes are defined: `/` (home) and `/game` (game page)
- Navigation between routes works without page reload (SPA behavior)
- Each route renders a distinct component with identifiable content
- Browser back/forward buttons work correctly
- Route configuration files exist in `src/routes/`

## AC-5: Basic Layout and Navigation Are Implemented
**Given** the application is running in development mode
**When** viewing the application in a browser
**Then** the following must be visible:
- A navigation component with links to both routes (`/` and `/game`)
- Clicking navigation links changes the displayed content without full page reload
- The layout is responsive (works on mobile and desktop viewports)
- Basic semantic HTML structure is present (header, nav, main, etc.)

## AC-6: Development Server Starts and Runs Successfully
**Given** the project is initialized with all dependencies installed
**When** running `npm run dev` or `yarn dev`
**Then** the following must occur:
- The development server starts without errors
- The server starts within 3 seconds
- The application is accessible at `http://localhost:5173` (or configured port)
- Hot Module Replacement (HMR) is functional (saving a file updates the browser)
- No TypeScript compilation errors appear in the console

## AC-7: Production Build Completes Successfully
**Given** the project is initialized with all dependencies installed
**When** running `npm run build` or `yarn build`
**Then** the following must occur:
- The build completes without errors or warnings
- A `dist/` directory is created with optimized production assets
- TypeScript compilation succeeds with no type errors
- JavaScript bundles are minified and optimized
- An `index.html` file is present in the `dist/` directory

## AC-8: Build Preview Works Correctly
**Given** a production build has been created
**When** running `npm run preview` or `yarn preview`
**Then** the following must occur:
- A preview server starts without errors
- The production build is served and accessible in a browser
- All routes function correctly in the production build
- No console errors appear when navigating the application

## AC-9: Code Quality Tools Are Configured
**Given** the project is initialized
**When** checking the project configuration
**Then** the following must be true:
- An `.eslintrc.cjs` or `.eslintrc.json` file exists with React and TypeScript rules
- A `.prettierrc` or `prettier.config.js` file exists with formatting rules
- Running `npm run lint` or `yarn lint` executes ESLint without crashing
- Running `npm run format` or `yarn format` executes Prettier on the codebase
- ESLint and Prettier configurations do not conflict

## AC-10: TypeScript Strict Mode Is Enabled
**Given** the `tsconfig.json` file exists
**When** inspecting the TypeScript configuration
**Then** the following must be true:
- `strict: true` is set in `compilerOptions`
- `noImplicitAny: true` is enabled
- `strictNullChecks: true` is enabled
- All TypeScript files compile without type errors
- IDE autocomplete and type checking work correctly

## AC-11: Path Aliases Are Configured
**Given** the project is initialized
**When** checking Vite and TypeScript configuration
**Then** the following must be true:
- Path alias `@/` is configured to point to `src/` directory
- Imports using `@/` work correctly (e.g., `import { Component } from '@/components/Component'`)
- TypeScript recognizes the path alias and provides autocomplete
- The build process resolves path aliases correctly

## AC-12: Package Scripts Are Defined
**Given** the `package.json` file exists
**When** checking the `scripts` section
**Then** all of the following scripts must be present and functional:
- `dev` — starts the development server
- `build` — creates a production build
- `preview` — serves the production build
- `lint` — runs ESLint on the codebase
- `format` — runs Prettier on the codebase
- Each script executes without errors when run

## AC-13: Environment Configuration Is Present
**Given** the project is initialized
**When** checking the project root
**Then** the following must be true:
- A `.env.example` file exists with example environment variables
- Vite environment variable access is configured (using `import.meta.env`)
- TypeScript types for environment variables exist (e.g., `vite-env.d.ts` or custom types)
- Environment variables can be accessed in the application code

## AC-14: Git Repository Is Clean After Setup
**Given** the project initialization is complete
**When** running `git status`
**Then** the following must be true:
- All new files are staged or committed
- A `.gitignore` file exists and excludes `node_modules/`, `dist/`, `.env`, and other build artifacts
- No untracked files that should be ignored are present
- The repository is in a clean state ready for the next phase

## AC-15: Documentation Is Present
**Given** the project is initialized
**When** checking the project root
**Then** the following must be true:
- A `README.md` file exists with basic project information
- The README includes instructions on how to install dependencies
- The README includes instructions on how to run the development server
- The README includes instructions on how to build for production
- The README mentions the tech stack (React, Vite, TypeScript, Tanstack Router/Query)

## AC-16: Application Renders Without Errors
**Given** the development server is running
**When** opening the application in a browser (Chrome, Firefox, Safari, or Edge)
**Then** the following must be true:
- The application renders without runtime errors
- No console errors or warnings appear (except expected dev-mode warnings from React)
- The page displays meaningful content (not a blank screen)
- Browser DevTools show no network errors for loading assets
