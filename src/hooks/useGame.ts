import { useReducer, useCallback, useMemo } from 'react';
import { gameReducer, createInitialState } from '@/hooks/gameReducer';
import { generateSecretNumber } from '@/lib/gameLogic';
import type { GuessFeedback } from '@/types/game';

interface UseGameOptions {
  min?: number;
  max?: number;
  numberGenerator?: (min: number, max: number) => number;
}

export function useGame(options: UseGameOptions = {}) {
  const {
    min = 1,
    max = 100,
    numberGenerator = generateSecretNumber,
  } = options;

  const [state, dispatch] = useReducer(
    gameReducer,
    { min, max, numberGenerator },
    (opts) => createInitialState(opts.numberGenerator(opts.min, opts.max), opts.min, opts.max),
  );

  const guess = useCallback((value: number) => {
    dispatch({ type: 'GUESS', payload: value });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET', payload: { secretNumber: numberGenerator(min, max) } });
  }, [numberGenerator, min, max]);

  const attemptsCount = state.guesses.length;

  const lastFeedback: GuessFeedback | null = useMemo(() => {
    if (state.guesses.length === 0) return null;
    return state.guesses[state.guesses.length - 1].feedback;
  }, [state.guesses]);

  return {
    state,
    guess,
    reset,
    attemptsCount,
    lastFeedback,
  };
}
