import type { GuessFeedback } from '@/types/game';

export const DEFAULT_MIN = 1;
export const DEFAULT_MAX = 100;

export function generateSecretNumber(min: number = DEFAULT_MIN, max: number = DEFAULT_MAX): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function evaluateGuess(guess: number, secret: number): GuessFeedback {
  if (guess > secret) return 'too-high';
  if (guess < secret) return 'too-low';
  return 'correct';
}
