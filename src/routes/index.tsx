import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import App from '../App';
import HomePage from '../pages/HomePage';
import GamePage from '../pages/GamePage';

// Root route
const rootRoute = createRootRoute({
  component: App,
});

// Home route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

// Game route
const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game',
  component: GamePage,
});

// Create the route tree
const routeTree = rootRoute.addChildren([indexRoute, gameRoute]);

// Create the router
export const router = createRouter({ routeTree });

// Register the router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
