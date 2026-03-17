# CLAUDE.md

## Project Overview

**Business Analyst AI Agent** - A TypeScript/Node.js application that uses the Anthropic Claude API to analyze natural language business requirements and generate structured development tasks (coding, testing, acceptance criteria).

## Tech Stack

- **Language:** TypeScript 5.5+
- **Runtime:** Node.js
- **AI:** Anthropic Claude API (`claude-3-5-sonnet-20241022`)
- **Build:** TypeScript compiler (`tsc`)

## Project Structure

```
src/
  index.ts                # Entry point - demo usage of BusinessAnalystAgent
  businessAnalystAgent.ts # Core agent class (to be implemented)
dist/                     # Compiled JS output (generated, not committed)
```

## Commands

```bash
npm install        # Install dependencies
npm run build      # Compile TypeScript to dist/
npm start          # Build and run
```

## Environment Variables

| Variable            | Required | Description                  |
|---------------------|----------|------------------------------|
| `ANTHROPIC_API_KEY` | Yes      | Anthropic API key            |

## Core Types

```typescript
// Input
{ description: string, context?: string }

// Output
{
  summary: string,
  estimatedComplexity: 'simple' | 'medium' | 'complex',
  dependencies: string[],
  tasks: [{
    title: string,
    description: string,
    type: 'coding' | 'testing' | 'acceptance',
    priority: 'high' | 'medium' | 'low',
    acceptanceCriteria: string[],
    technicalDetails?: string
  }]
}
```

## Key Notes

- The `BusinessAnalystAgent` class in `src/businessAnalystAgent.ts` is the main implementation target
- The agent must expose two public methods: `analyzeRequirement(req)` and `formatTasksForDisplay(result)`
- Requirements can be written in Russian or English
- API key is passed to the constructor, not read globally
