export type GuessFeedback = 'too-high' | 'too-low' | 'correct';

export type GameStatus = 'playing' | 'won';

export interface Guess {
  value: number;
  feedback: GuessFeedback;
}

export interface GameState {
  secretNumber: number;
  guesses: Guess[];
  status: GameStatus;
  minNumber: number;
  maxNumber: number;
}

export type GameAction =
  | { type: 'GUESS'; payload: number }
  | { type: 'RESET'; payload: { secretNumber: number } };
