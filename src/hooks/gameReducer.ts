import { evaluateGuess } from '@/lib/gameLogic';
import type { GameState, GameAction } from '@/types/game';

export function createInitialState(secretNumber: number, min: number = 1, max: number = 100): GameState {
  return {
    secretNumber,
    guesses: [],
    status: 'playing',
    minNumber: min,
    maxNumber: max,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'GUESS': {
      if (state.status === 'won') return state;

      const feedback = evaluateGuess(action.payload, state.secretNumber);
      const newGuesses = [...state.guesses, { value: action.payload, feedback }];

      return {
        ...state,
        guesses: newGuesses,
        status: feedback === 'correct' ? 'won' : 'playing',
      };
    }

    case 'RESET': {
      return createInitialState(action.payload.secretNumber, state.minNumber, state.maxNumber);
    }

    default:
      return state;
  }
}
