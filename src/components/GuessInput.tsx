import { useState, type FormEvent } from 'react';

interface GuessInputProps {
  onGuess: (value: number) => void;
  disabled: boolean;
  minNumber: number;
  maxNumber: number;
}

function GuessInput({ onGuess, disabled, minNumber, maxNumber }: GuessInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const parsed = Number(inputValue);
    if (inputValue === '' || !Number.isInteger(parsed) || parsed < minNumber || parsed > maxNumber) {
      return;
    }

    onGuess(parsed);
    setInputValue('');
  };

  return (
    <form className="guess-input" onSubmit={handleSubmit}>
      <input
        type="number"
        className="guess-input__field"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={`Enter ${minNumber}–${maxNumber}`}
        min={minNumber}
        max={maxNumber}
        disabled={disabled}
        aria-label="Your guess"
      />
      <button
        type="submit"
        className="guess-input__button"
        disabled={disabled}
      >
        Guess
      </button>
    </form>
  );
}

export default GuessInput;
