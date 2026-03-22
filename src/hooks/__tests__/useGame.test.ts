import { renderHook, act } from '@testing-library/react';
import { useGame } from '@/hooks/useGame';

const SECRET = 50;
const stubGenerator = () => SECRET;

describe('useGame', () => {
  it('initializes with playing status and no guesses', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    expect(result.current.state.status).toBe('playing');
    expect(result.current.state.secretNumber).toBe(SECRET);
    expect(result.current.state.guesses).toEqual([]);
    expect(result.current.attemptsCount).toBe(0);
    expect(result.current.lastFeedback).toBeNull();
  });

  it('processes a too-high guess', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    act(() => result.current.guess(75));

    expect(result.current.attemptsCount).toBe(1);
    expect(result.current.lastFeedback).toBe('too-high');
    expect(result.current.state.status).toBe('playing');
  });

  it('processes a too-low guess', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    act(() => result.current.guess(25));

    expect(result.current.attemptsCount).toBe(1);
    expect(result.current.lastFeedback).toBe('too-low');
    expect(result.current.state.status).toBe('playing');
  });

  it('processes a correct guess and wins', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    act(() => result.current.guess(50));

    expect(result.current.attemptsCount).toBe(1);
    expect(result.current.lastFeedback).toBe('correct');
    expect(result.current.state.status).toBe('won');
  });

  it('accumulates multiple guesses', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    act(() => result.current.guess(75));
    act(() => result.current.guess(25));
    act(() => result.current.guess(50));

    expect(result.current.attemptsCount).toBe(3);
    expect(result.current.state.guesses).toHaveLength(3);
    expect(result.current.state.status).toBe('won');
  });

  it('ignores guesses after win', () => {
    const { result } = renderHook(() => useGame({ numberGenerator: stubGenerator }));

    act(() => result.current.guess(50));
    act(() => result.current.guess(30));

    expect(result.current.attemptsCount).toBe(1);
  });

  it('resets the game with a new secret number', () => {
    let callCount = 0;
    const alternatingGenerator = () => {
      callCount++;
      return callCount === 1 ? 50 : 77;
    };

    const { result } = renderHook(() => useGame({ numberGenerator: alternatingGenerator }));

    act(() => result.current.guess(50));
    expect(result.current.state.status).toBe('won');

    act(() => result.current.reset());

    expect(result.current.state.status).toBe('playing');
    expect(result.current.state.secretNumber).toBe(77);
    expect(result.current.state.guesses).toEqual([]);
    expect(result.current.attemptsCount).toBe(0);
    expect(result.current.lastFeedback).toBeNull();
  });

  it('uses custom min and max', () => {
    const { result } = renderHook(() =>
      useGame({ min: 10, max: 20, numberGenerator: () => 15 }),
    );

    expect(result.current.state.minNumber).toBe(10);
    expect(result.current.state.maxNumber).toBe(20);
    expect(result.current.state.secretNumber).toBe(15);
  });
});
