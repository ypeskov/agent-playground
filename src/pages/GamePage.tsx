import './GamePage.css';

function GamePage() {
  return (
    <div className="game-page">
      <section className="game-container">
        <h2>Game Page</h2>
        <p className="placeholder-text">
          This is a placeholder for the game implementation.
        </p>
        <p className="info-text">
          The game logic will be implemented in a future task. This page demonstrates
          that routing is working correctly and the application structure is in place.
        </p>
        <div className="placeholder-box">
          <h3>Coming Soon:</h3>
          <ul>
            <li>Number guessing game logic</li>
            <li>Input field for guesses</li>
            <li>Feedback on guesses (higher/lower)</li>
            <li>Score tracking</li>
            <li>Reset game functionality</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default GamePage;
