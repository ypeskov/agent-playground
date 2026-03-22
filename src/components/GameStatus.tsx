interface GameStatusProps {
  status: 'playing' | 'won';
  attemptsCount: number;
  minNumber: number;
  maxNumber: number;
}

function GameStatus({ status, attemptsCount, minNumber, maxNumber }: GameStatusProps) {
  return (
    <div className="game-status">
      {status === 'won' ? (
        <div className="game-status__win-banner" role="alert">
          <h3>🎉 Congratulations!</h3>
          <p>
            You guessed the number in{' '}
            <strong>{attemptsCount}</strong>{' '}
            {attemptsCount === 1 ? 'attempt' : 'attempts'}!
          </p>
        </div>
      ) : (
        <p className="game-status__hint">
          Guess a number between <strong>{minNumber}</strong> and <strong>{maxNumber}</strong>
        </p>
      )}
      <p className="game-status__attempts">
        Attempts: <span data-testid="attempts-count">{attemptsCount}</span>
      </p>
    </div>
  );
}

export default GameStatus;
