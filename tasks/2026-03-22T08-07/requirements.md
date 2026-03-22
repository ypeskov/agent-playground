# Requirements: Game Logic Implementation — "Guess the Number"

## Summary

Implement the core game logic for the "Guess the Number" SPA. The project already has routing, layout, and build tooling in place (React 19, Vite 8, TanStack Router/Query, TypeScript strict mode). This task adds a fully functional number-guessing game with state management, user feedback, guess history, and the ability to start a new game.

## Functional Requirements

### FR-1: Secret Number Generation
- Generate a random integer between 1 and 100 (inclusive) when a new game starts.
- The range boundaries (min=1, max=100) must be defined as configurable constants.

### FR-2: Player Guess Submission
- The player can enter an integer guess via a number input field.
- The guess is submitted by clicking a "Guess" button or pressing Enter.
- Input must be validated: only integers within the valid range [1, 100] are accepted.
- Empty or invalid input must not be submitted.

### FR-3: Guess Feedback
- After each guess, the game provides feedback:
  - **"Too high"** — if the guess is greater than the secret number.
  - **"Too low"** — if the guess is less than the secret number.
  - **"Correct!"** — if the guess matches the secret number.

### FR-4: Guess History
- Display an ordered list of all previous guesses with their corresponding feedback.
- Most recent guess should appear first (reverse chronological order).
- Each entry shows the guessed number and its feedback (color-coded).

### FR-5: Attempts Tracking
- Display the total number of attempts (guesses) made so far.
- The counter increments with each valid guess submission.

### FR-6: Win Condition
- The game enters "won" state when the player guesses the correct number.
- A congratulations message is displayed, including the number of attempts.
- The guess input is disabled after winning.

### FR-7: New Game / Reset
- A "New Game" button is available at all times.
- When in "won" state, the button text changes to "Play Again".
- Clicking it generates a new secret number and clears all game state (guesses, status).

### FR-8: Game Status Display
- Show the valid range (e.g., "Guess a number between 1 and 100").
- Show current attempt count.
- Show win message when applicable.

## Non-Functional Requirements

### NFR-1: Architecture
- Pure game logic (number generation, guess evaluation) must be in a separate module (`src/lib/gameLogic.ts`) with no React dependencies.
- State management must use `useReducer` wrapped in a custom `useGame` hook.
- UI must be decomposed into focused functional components (GameStatus, GuessInput, GuessList, GameControls).
- Shared types must be in `src/types/game.ts`.

### NFR-2: Testing
- Vitest + React Testing Library must be set up as the test framework.
- Unit tests are mandatory for: pure game logic, game reducer, custom hook, and all UI components.
- Tests must cover happy paths, edge cases, and error scenarios.

### NFR-3: Code Quality
- All code must pass `npm run build` (TypeScript strict mode, zero errors).
- All code must pass `npm run lint` with zero warnings.
- All tests must pass via `npm test`.
- No `any` types unless absolutely necessary.
- Use path aliases (`@/` for `src/`) for imports.

### NFR-4: Styling
- Use plain CSS consistent with existing project style (GamePage.css pattern).
- Feedback must be color-coded (green for correct, orange for too-high, blue for too-low).
- Maintain responsive design.

## Dependencies

### Internal Dependencies
- Existing project structure (React 19, Vite 8, TanStack Router, TypeScript)
- Existing GamePage placeholder (to be replaced)

### External Dependencies (new)
- `vitest` — test runner
- `jsdom` — DOM environment for tests
- `@testing-library/react` — React component testing
- `@testing-library/jest-dom` — DOM assertion matchers
- `@testing-library/user-event` — user interaction simulation

## Assumptions

1. The game is entirely client-side; no backend API is involved.
2. TanStack Query remains configured but is not used for game state.
3. No persistent storage (localStorage) is needed for this implementation.
4. The secret number range is fixed at 1–100 for this iteration.
5. Duplicate guesses are allowed (the game does not prevent re-guessing the same number).

## Risks

### Risk-1: Vitest Configuration Conflicts
**Risk:** Adding Vitest may conflict with existing Vite config.
**Mitigation:** Extend existing vite.config.ts; verify build still works after setup.

### Risk-2: Random Number Testability
**Risk:** Random number generation makes tests non-deterministic.
**Mitigation:** Use dependency injection — the hook accepts a number generator function, allowing tests to provide a deterministic stub.

## Out of Scope

- Difficulty levels (variable ranges, limited attempts)
- Persistent high scores (localStorage)
- Sound effects or complex animations
- Multiplayer or competitive modes
- Backend API integration
- Comprehensive accessibility (a11y) audit
