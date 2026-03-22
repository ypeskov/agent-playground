import { gameReducer, createInitialState } from '@/hooks/gameReducer';
import type { GameState } from '@/types/game';

describe('createInitialState', () => {
  it('creates state with the given secret number', () => {
    const state = createInitialState(42);
    expect(state.secretNumber).toBe(42);
    expect(state.guesses).toEqual([]);
    expect(state.status).toBe('playing');
    expect(state.minNumber).toBe(1);
    expect(state.maxNumber).toBe(100);
  });

  it('accepts custom min and max', () => {
    const state = createInitialState(15, 10, 20);
    expect(state.minNumber).toBe(10);
    expect(state.maxNumber).toBe(20);
  });
});

describe('gameReducer', () => {
  let initialState: GameState;

  beforeEach(() => {
    initialState = createInitialState(50);
  });

  describe('GUESS action', () => {
    it('adds a "too-high" guess when guess is above secret', () => {
      const state = gameReducer(initialState, { type: 'GUESS', payload: 75 });
      expect(state.guesses).toHaveLength(1);
      expect(state.guesses[0]).toEqual({ value: 75, feedback: 'too-high' });
      expect(state.status).toBe('playing');
    });

    it('adds a "too-low" guess when guess is below secret', () => {
      const state = gameReducer(initialState, { type: 'GUESS', payload: 25 });
      expect(state.guesses).toHaveLength(1);
      expect(state.guesses[0]).toEqual({ value: 25, feedback: 'too-low' });
      expect(state.status).toBe('playing');
    });

    it('adds a "correct" guess and sets status to "won"', () => {
      const state = gameReducer(initialState, { type: 'GUESS', payload: 50 });
      expect(state.guesses).toHaveLength(1);
      expect(state.guesses[0]).toEqual({ value: 50, feedback: 'correct' });
      expect(state.status).toBe('won');
    });

    it('accumulates multiple guesses in order', () => {
      let state = gameReducer(initialState, { type: 'GUESS', payload: 75 });
      state = gameReducer(state, { type: 'GUESS', payload: 25 });
      state = gameReducer(state, { type: 'GUESS', payload: 50 });

      expect(state.guesses).toHaveLength(3);
      expect(state.guesses[0].value).toBe(75);
      expect(state.guesses[1].value).toBe(25);
      expect(state.guesses[2].value).toBe(50);
    });

    it('ignores guesses after game is won', () => {
      const state = gameReducer(initialState, { type: 'GUESS', payload: 50 });
      expect(state.status).toBe('won');

      const stateAfter = gameReducer(state, { type: 'GUESS', payload: 30 });
      expect(stateAfter).toBe(state);
      expect(stateAfter.guesses).toHaveLength(1);
    });

    it('does not mutate the previous state', () => {
      const stateBefore = { ...initialState, guesses: [...initialState.guesses] };
      gameReducer(initialState, { type: 'GUESS', payload: 75 });
      expect(initialState).toEqual(stateBefore);
    });
  });

  describe('RESET action', () => {
    it('resets to a new game with the provided secret number', () => {
      let state = gameReducer(initialState, { type: 'GUESS', payload: 75 });
      state = gameReducer(state, { type: 'GUESS', payload: 25 });

      const resetState = gameReducer(state, { type: 'RESET', payload: { secretNumber: 99 } });
      expect(resetState.secretNumber).toBe(99);
      expect(resetState.guesses).toEqual([]);
      expect(resetState.status).toBe('playing');
    });

    it('preserves min and max from previous state', () => {
      const customState = createInitialState(50, 10, 200);
      const resetState = gameReducer(customState, { type: 'RESET', payload: { secretNumber: 77 } });
      expect(resetState.minNumber).toBe(10);
      expect(resetState.maxNumber).toBe(200);
    });

    it('resets from won state', () => {
      const state = gameReducer(initialState, { type: 'GUESS', payload: 50 });
      expect(state.status).toBe('won');

      const resetState = gameReducer(state, { type: 'RESET', payload: { secretNumber: 33 } });
      expect(resetState.status).toBe('playing');
      expect(resetState.secretNumber).toBe(33);
      expect(resetState.guesses).toEqual([]);
    });
  });
});
