import { Outlet } from '@tanstack/react-router';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Guess the Number</h1>
        <Navigation />
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          &copy; 2026 Guess the Number Game. Built with React, Vite, and
          TanStack.
        </p>
      </footer>
    </div>
  );
}

export default App;
