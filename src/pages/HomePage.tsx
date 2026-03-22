import { Link } from '@tanstack/react-router';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <h2>Welcome to Guess the Number!</h2>
        <p className="subtitle">
          A fun and challenging number guessing game built with modern React technologies.
        </p>
      </section>

      <section className="features">
        <h3>How to Play</h3>
        <ol className="instructions">
          <li>Click on "Play Game" to start</li>
          <li>Try to guess the secret number</li>
          <li>Get feedback on your guesses</li>
          <li>Win by guessing the correct number!</li>
        </ol>
      </section>

      <section className="cta">
        <Link to="/game" className="play-button">
          Start Playing
        </Link>
      </section>

      <section className="tech-stack">
        <h3>Built With</h3>
        <ul className="tech-list">
          <li>React 18+</li>
          <li>TypeScript 5+</li>
          <li>Vite</li>
          <li>TanStack Router</li>
          <li>TanStack Query</li>
        </ul>
      </section>
    </div>
  );
}

export default HomePage;
