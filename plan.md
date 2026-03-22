# Game Logic Implementation Plan — "Guess the Number"

## Overview

This document outlines the architectural decisions and step-by-step implementation plan for adding the game logic to the existing "Guess the Number" SPA. The project already has routing, layout, and build tooling in place (React 19, Vite 8, TanStack Router/Query, TypeScript strict mode). The goal is to implement a fully functional number-guessing game while keeping the architecture clean, testable, and extensible.

---

## 1. Game Rules (Functional Specification)

| Aspect | Decision |
|---|---|
| Secret number range | 1–100 (configurable via constant) |
| Player action | Enter a number and submit a guess |
| Feedback | "Too high", "Too low", or "Correct!" |
| Attempts tracking | Display number of attempts made |
| Guess history | Show ordered list of previous guesses with their feedback |
| Win condition | Player guesses the correct number |
| Post-win | Show congratulations message with attempt count; offer "Play Again" |
| Reset / New Game | Available at any time, generates a new secret number and clears state |

---

## 2. Architecture & Key Decisions

### 2.1 State Management: Custom Hook + `useReducer`

**Decision:** Keep all game state in a custom hook `useGame` backed by `useReducer`.

**Rationale:**
- The game is entirely client-side with no backend, so TanStack Query is not needed for this feature (it remains configured for potential future API integration).
- `useReducer` provides predictable state transitions and is easy to test in isolation (pure reducer function).
- A custom hook (`useGame`) encapsulates the reducer, derived state, and action dispatchers behind a clean API.

**State shape:**
```ts
interface GameState {
  secretNumber: number;
  guesses: Guess[];         // { value: number; feedback: 'too-high' | 'too-low' | 'correct' }
  status: 'playing' | 'won';
  maxNumber: number;        // upper bound (default 100)
  minNumber: number;        // lower bound (default 1)
}
```

**Actions:**
```ts
type GameAction =
  | { type: 'GUESS'; payload: number }
  | { type: 'RESET' };
```

### 2.2 Pure Game Logic Module

**Decision:** Extract the core game logic (number generation, guess evaluation) into a pure module `src/lib/gameLogic.ts` with no React dependencies.

**Rationale:**
- Pure functions are trivially unit-testable without rendering components.
- Separates domain logic from UI concerns.
- Can be reused if the project adds multiplayer, API, or other modes later.

**Module API:**
```ts
function generateSecretNumber(min: number, max: number): number;
function evaluateGuess(guess: number, secret: number): 'too-high' | 'too-low' | 'correct';
```

### 2.3 Component Decomposition

The `GamePage` will be refactored from a placeholder into a composition of focused components:

```
GamePage
├── GameStatus          — displays current game status (attempts, range, win message)
├── GuessInput          — controlled input + submit button (disabled after win)
├── GuessList           — ordered history of guesses with color-coded feedback
└── GameControls        — "New Game" / "Play Again" button
```

Each component is a functional component receiving props (no internal state). All state lives in `useGame` inside `GamePage`.

### 2.4 Type Definitions

Create `src/types/game.ts` for shared game types (`GameState`, `GameAction`, `Guess`, `GuessFeedback`). This keeps types co-located and importable from `@/types/game`.

### 2.5 Styling

Continue using plain CSS (consistent with existing `GamePage.css`, `HomePage.css`). Add classes for feedback colors (green for correct, orange for too-high, blue for too-low). Maintain responsive design via existing media queries pattern.

### 2.6 Testing Strategy

**Decision:** Add Vitest + React Testing Library as dev dependencies.

**Rationale:**
- No test framework exists in the project yet (noted in the previous task's "Out of Scope").
- Vitest integrates natively with Vite (same config, same transform pipeline, fast).
- React Testing Library encourages testing user behavior, not implementation details.

**Test coverage plan:**
| Layer | What to test | Tool |
|---|---|---|
| `gameLogic.ts` | `generateSecretNumber` range, `evaluateGuess` correctness | Vitest (unit) |
| `gameReducer` | All action types, edge cases (duplicate guess, post-win guess) | Vitest (unit) |
| `useGame` hook | Integration of reducer + logic, reset behavior | Vitest + renderHook |
| UI components | Rendering, user interactions, feedback display, win flow | Vitest + React Testing Library |

---

## 3. Implementation Steps

### Step 1 — Testing Infrastructure
- Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`.
- Add `vitest.config.ts` (or extend `vite.config.ts`).
- Add `"test"` script to `package.json`.
- Verify with a trivial test.

### Step 2 — Type Definitions
- Create `src/types/game.ts` with `Guess`, `GuessFeedback`, `GameState`, `GameAction`.

### Step 3 — Pure Game Logic
- Create `src/lib/gameLogic.ts` with `generateSecretNumber` and `evaluateGuess`.
- Write unit tests in `src/lib/__tests__/gameLogic.test.ts`.

### Step 4 — Game Reducer
- Create `src/hooks/gameReducer.ts` with the reducer function and initial state factory.
- Write unit tests in `src/hooks/__tests__/gameReducer.test.ts`.

### Step 5 — Custom Hook `useGame`
- Create `src/hooks/useGame.ts` that wraps `useReducer` + game logic.
- Expose: `state`, `guess(n)`, `reset()`, derived values (`attemptsCount`, `lastFeedback`).
- Write tests with `renderHook`.

### Step 6 — UI Components
- Create `src/components/GameStatus.tsx` — shows attempt counter, range hint, win banner.
- Create `src/components/GuessInput.tsx` — number input with validation (min/max, integer), submit on Enter or button click.
- Create `src/components/GuessList.tsx` — scrollable list of past guesses with feedback badges.
- Create `src/components/GameControls.tsx` — "New Game" button.
- Write unit tests for each component.

### Step 7 — Integrate into `GamePage`
- Rewrite `GamePage.tsx` to use `useGame` hook and compose the new components.
- Update `GamePage.css` with new styles (feedback colors, input styling, animations).
- Remove placeholder content.

### Step 8 — Polish & Validation
- Verify `npm run build` passes (TypeScript strict mode, no errors).
- Verify `npm run lint` passes with zero warnings.
- Run full test suite (`npm test`).
- Manual smoke test via `npm run dev`.

---

## 4. File Structure After Implementation

```
src/
├── components/
│   ├── GameControls.tsx        (new)
│   ├── GameStatus.tsx          (new)
│   ├── GuessInput.tsx          (new)
│   ├── GuessList.tsx           (new)
│   ├── Navigation.tsx          (existing)
│   └── Navigation.css          (existing)
├── hooks/
│   ├── useGame.ts              (new)
│   ├── gameReducer.ts          (new)
│   └── __tests__/
│       └── gameReducer.test.ts (new)
├── lib/
│   ├── gameLogic.ts            (new)
│   ├── queryClient.ts          (existing)
│   └── __tests__/
│       └── gameLogic.test.ts   (new)
├── pages/
│   ├── GamePage.tsx            (rewritten)
│   ├── GamePage.css            (updated)
│   ├── HomePage.tsx            (existing)
│   └── HomePage.css            (existing)
├── types/
│   └── game.ts                 (new)
├── routes/
│   └── index.tsx               (existing, unchanged)
├── App.tsx                     (existing, unchanged)
├── App.css                     (existing)
├── index.css                   (existing)
└── main.tsx                    (existing, unchanged)
```

---

## 5. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Adding Vitest may conflict with existing Vite config | Build breakage | Extend existing `vite.config.ts`; test build after setup |
| Overcomplicating state for a simple game | Maintenance overhead | Stick to `useReducer`; avoid external state libraries |
| CSS class name collisions | Visual bugs | Use descriptive prefixes (`game-`, `guess-`); consider CSS Modules in future |
| Random number generation not testable | Flaky tests | Accept `generateSecretNumber` as a parameter or use dependency injection in the hook |

---

## 6. Out of Scope (for now)

- Difficulty levels (variable ranges, limited attempts)
- Persistent high scores (localStorage)
- Sound effects or animations beyond basic transitions
- Multiplayer or competitive modes
- Backend API integration
- Accessibility (a11y) audit (basic semantic HTML will be used)
