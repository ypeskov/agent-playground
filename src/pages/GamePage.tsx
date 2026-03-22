import { useGame } from '@/hooks/useGame';
import GameStatus from '@/components/GameStatus';
import GuessInput from '@/components/GuessInput';
import GuessList from '@/components/GuessList';
import GameControls from '@/components/GameControls';
import './GamePage.css';

function GamePage() {
  const { state, guess, reset, attemptsCount } = useGame();

  return (
    <div className="game-page">
      <section className="game-container">
        <h2>Guess the Number</h2>
        <GameStatus
          status={state.status}
          attemptsCount={attemptsCount}
          minNumber={state.minNumber}
          maxNumber={state.maxNumber}
        />
        <GuessInput
          onGuess={guess}
          disabled={state.status === 'won'}
          minNumber={state.minNumber}
          maxNumber={state.maxNumber}
        />
        <GuessList guesses={state.guesses} />
        <GameControls status={state.status} onReset={reset} />
      </section>
    </div>
  );
}

export default GamePage;
