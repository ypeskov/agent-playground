# Acceptance Criteria: Game Logic Implementation — "Guess the Number"

## AC-1: Secret Number Generation

**Given** the game is initialized or reset
**When** a new game starts
**Then** a random integer between 1 and 100 (inclusive) is generated as the secret number

## AC-2: Valid Guess Submission

**Given** the game is in "playing" state
**When** the player enters a valid integer (1–100) and submits
**Then** the guess is recorded, attempt count increments by 1, and feedback is displayed

## AC-3: Invalid Input Rejection

**Given** the game is in "playing" state
**When** the player submits empty input, non-integer, or a number outside [1, 100]
**Then** the guess is not recorded and no feedback is generated

## AC-4: Feedback — Too High

**Given** the player submits a guess greater than the secret number
**When** the feedback is evaluated
**Then** the feedback message "Too high" is displayed with orange color coding

## AC-5: Feedback — Too Low

**Given** the player submits a guess less than the secret number
**When** the feedback is evaluated
**Then** the feedback message "Too low" is displayed with blue color coding

## AC-6: Feedback — Correct

**Given** the player submits a guess equal to the secret number
**When** the feedback is evaluated
**Then** the feedback message "Correct!" is displayed with green color coding

## AC-7: Guess History Display

**Given** the player has made one or more guesses
**When** the guess list is rendered
**Then** all guesses are displayed in reverse chronological order (newest first) with their feedback

## AC-8: Win Condition

**Given** the player guesses the correct number
**When** the game state updates
**Then** the game status changes to "won", a congratulations message shows the attempt count, and the input is disabled

## AC-9: New Game Button — During Play

**Given** the game is in "playing" state
**When** the player clicks the "New Game" button
**Then** a new secret number is generated, all guesses are cleared, and status resets to "playing"

## AC-10: Play Again Button — After Win

**Given** the game is in "won" state
**When** the player clicks the "Play Again" button
**Then** a new secret number is generated, all guesses are cleared, and status resets to "playing"

## AC-11: Attempt Counter Display

**Given** the game page is rendered
**When** the player views the game status
**Then** the current number of attempts is displayed and updates after each guess

## AC-12: Range Display

**Given** the game page is rendered
**When** the player views the game status
**Then** the valid guess range (1–100) is displayed

## AC-13: Submit via Enter Key

**Given** the player has entered a valid number in the input field
**When** the player presses Enter
**Then** the guess is submitted (same behavior as clicking the Guess button)

## AC-14: Architecture — Pure Game Logic Module

**Given** the game logic is implemented
**When** the code is reviewed
**Then** `src/lib/gameLogic.ts` contains pure functions with no React dependencies

## AC-15: Architecture — State Management

**Given** the game state is managed
**When** the code is reviewed
**Then** state is managed via `useReducer` inside a custom `useGame` hook in `src/hooks/`

## AC-16: Architecture — Component Decomposition

**Given** the game UI is implemented
**When** the code is reviewed
**Then** the GamePage composes GameStatus, GuessInput, GuessList, and GameControls components

## AC-17: Test Coverage

**Given** the implementation is complete
**When** `npm test` is executed
**Then** all tests pass, covering: pure game logic, game reducer, useGame hook, and all UI components

## AC-18: Build Success

**Given** the implementation is complete
**When** `npm run build` is executed
**Then** the build succeeds with zero TypeScript errors

## AC-19: Lint Success

**Given** the implementation is complete
**When** `npm run lint` is executed
**Then** linting passes with zero warnings
