import type { Guess } from '@/types/game';

interface GuessListProps {
  guesses: Guess[];
}

const feedbackLabels: Record<Guess['feedback'], string> = {
  'too-high': 'Too high',
  'too-low': 'Too low',
  correct: 'Correct!',
};

function GuessList({ guesses }: GuessListProps) {
  if (guesses.length === 0) return null;

  const reversedGuesses = [...guesses].reverse();

  return (
    <div className="guess-list">
      <h3 className="guess-list__title">Guess History</h3>
      <ul className="guess-list__items">
        {reversedGuesses.map((guess, index) => (
          <li
            key={guesses.length - index}
            className={`guess-list__item guess-list__item--${guess.feedback}`}
          >
            <span className="guess-list__number">#{guesses.length - index}</span>
            <span className="guess-list__value">{guess.value}</span>
            <span className={`guess-list__feedback guess-list__feedback--${guess.feedback}`}>
              {feedbackLabels[guess.feedback]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GuessList;
