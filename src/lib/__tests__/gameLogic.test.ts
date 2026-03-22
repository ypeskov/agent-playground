import { generateSecretNumber, evaluateGuess, DEFAULT_MIN, DEFAULT_MAX } from '@/lib/gameLogic';

describe('generateSecretNumber', () => {
  it('generates a number within default range [1, 100]', () => {
    for (let i = 0; i < 100; i++) {
      const num = generateSecretNumber();
      expect(num).toBeGreaterThanOrEqual(DEFAULT_MIN);
      expect(num).toBeLessThanOrEqual(DEFAULT_MAX);
    }
  });

  it('generates a number within a custom range', () => {
    for (let i = 0; i < 100; i++) {
      const num = generateSecretNumber(10, 20);
      expect(num).toBeGreaterThanOrEqual(10);
      expect(num).toBeLessThanOrEqual(20);
    }
  });

  it('returns the only possible value when min equals max', () => {
    expect(generateSecretNumber(42, 42)).toBe(42);
  });

  it('always returns an integer', () => {
    for (let i = 0; i < 100; i++) {
      const num = generateSecretNumber();
      expect(Number.isInteger(num)).toBe(true);
    }
  });
});

describe('evaluateGuess', () => {
  it('returns "too-high" when guess is greater than secret', () => {
    expect(evaluateGuess(75, 50)).toBe('too-high');
  });

  it('returns "too-low" when guess is less than secret', () => {
    expect(evaluateGuess(25, 50)).toBe('too-low');
  });

  it('returns "correct" when guess equals secret', () => {
    expect(evaluateGuess(50, 50)).toBe('correct');
  });

  it('returns "too-high" when guess is one above secret', () => {
    expect(evaluateGuess(51, 50)).toBe('too-high');
  });

  it('returns "too-low" when guess is one below secret', () => {
    expect(evaluateGuess(49, 50)).toBe('too-low');
  });

  it('handles boundary values correctly', () => {
    expect(evaluateGuess(1, 1)).toBe('correct');
    expect(evaluateGuess(100, 100)).toBe('correct');
    expect(evaluateGuess(1, 100)).toBe('too-low');
    expect(evaluateGuess(100, 1)).toBe('too-high');
  });
});
