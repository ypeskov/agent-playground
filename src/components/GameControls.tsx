interface GameControlsProps {
  status: 'playing' | 'won';
  onReset: () => void;
}

function GameControls({ status, onReset }: GameControlsProps) {
  return (
    <div className="game-controls">
      <button className="game-controls__button" onClick={onReset}>
        {status === 'won' ? 'Play Again' : 'New Game'}
      </button>
    </div>
  );
}

export default GameControls;
