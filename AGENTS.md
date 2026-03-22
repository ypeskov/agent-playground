# AGENTS.md

## Language Policy

- All artifacts (code, markdown files, comments, documentation, variable names, etc.) must be written **in English only**
- Chat responses are given in the same language the question was asked in

## Task Workflow

For any task that involves code changes, follow the workflow described in [workflow.md](workflow.md).

### Complexity Check

Before starting the full workflow, assess the task complexity:

- If the task is **simple** (small fix, typo, single-file change, trivial feature), ask the user whether to follow the full sub-agent workflow or solve it directly without sub-agents
- If the task is **complex** (multi-file changes, new feature, architectural changes), follow the full workflow from `workflow.md`

## Project Documentation

Technical documentation (API contracts, architecture, data models, etc.) is maintained in the `docs/` directory. Sub-agents should read it as needed during their workflow phase.

## Sub-Agents

The project uses five specialized sub-agents defined in `.junie/agents/`. Each agent is responsible for a specific phase of the task workflow.

### Agent Overview

| Agent | Prompt File | Workflow Phase | Responsibility |
|-------|-------------|----------------|----------------|
| Business Analyst | [business-analyst.md](.junie/agents/business-analyst.md) | Phase 1 & Phase 5 | Requirements gathering, acceptance criteria, final verdict |
| Backend Developer | [backend-developer.md](.junie/agents/backend-developer.md) | Phase 2 (conditional) | Server-side code, unit tests, `docs/` updates |
| Frontend Developer | [frontend-developer.md](.junie/agents/frontend-developer.md) | Phase 2 (conditional) | React UI components, unit tests, documentation proposals |
| Security Engineer | [security-engineer.md](.junie/agents/security-engineer.md) | Phase 3 | Security review (OWASP, CWE), vulnerability report |
| QA Engineer | [qa-engineer.md](.junie/agents/qa-engineer.md) | Phase 4 | Test scenarios, test execution, regression testing, verdict |

### Workflow Phases

```
User Input / Jira Ticket
        |
        v
  [Business Analyst - Phase 1]  -->  tasks/[dir]/requirements.md
        |                             tasks/[dir]/acceptance-criteria.md
        v
  [Backend Developer]*  ---------->  code + unit tests + docs/
        |
  [Frontend Developer]* ---------->  code + unit tests + (docs/)
        |
        v
  [Security Engineer]  ----------->  tasks/[dir]/security-review.md
        |
        v
  [QA Engineer]  ----------------->  tasks/[dir]/test-report.md
        |                            tasks/[dir]/qa-verdict.md
        v
  [Business Analyst - Phase 5]  -->  tasks/[dir]/final-verdict.md
        |
        v
   Done / Back to User

* = conditional, order depends on task
```

### Phase 1: Business Analyst (Initial)

**Input:** User text description or Jira ticket link

**Actions:**
1. Create the task directory (`tasks/[YYYY-MM-DDTHH-MM]` or `tasks/[YYYY-MM-DDTHH-MM-TICKET-ID]`)
2. Analyze the input and produce `requirements.md` (functional/non-functional requirements, dependencies, assumptions, risks) and `acceptance-criteria.md` (measurable criteria in Given/When/Then format)

**Output:** Task directory with `requirements.md` and `acceptance-criteria.md`

### Phase 2: Development (Conditional)

One, both, or neither developer agent may be invoked depending on the task. Order is determined by requirements.

#### Backend Developer

**Input:** `requirements.md` + `acceptance-criteria.md` + `docs/`

**Actions:**
1. Implement server-side code (TypeScript, Node.js, strict mode)
2. Write unit tests (mandatory — happy paths, edge cases, error scenarios)
3. Update documentation in `docs/` (API contracts, architecture, data models)

**Output:** Code + unit tests + updated `docs/`

#### Frontend Developer

**Input:** `requirements.md` + `acceptance-criteria.md` + `docs/` (API contracts if available)

**Actions:**
1. Implement UI components (React 18+, TanStack Router/Query, functional components only)
2. Write unit tests (mandatory — rendering, interactions, edge cases)
3. Propose documentation updates; write to `docs/` **only after user approval**

**Output:** Code + unit tests + (optionally) updated `docs/`

### Phase 3: Security Engineer

**Input:** `requirements.md` + `acceptance-criteria.md` + code changes

**Actions:**
1. Review requirements for security concerns (sensitive data, auth, trust boundaries)
2. Review code for vulnerabilities (injections, XSS, CSRF, insecure config, dependency CVEs, etc.)
3. Produce `security-review.md` with structured findings (severity, CWE, location, remediation, status)

**Output:** `security-review.md` in the task directory (verdict: PASS or FAIL)

### Phase 4: QA Engineer

**Input:** `requirements.md` + `acceptance-criteria.md` + code + `security-review.md`

**Actions:**
1. Design test scenarios mapped to acceptance criteria (positive, negative, edge cases)
2. Execute tests (`npm test`, `npm run build`, `npm run lint`, manual verification)
3. Run ALL existing tests — ensure no regressions
4. If tests fail — return to responsible developer for fixes, then re-run
5. Produce `test-report.md` and `qa-verdict.md`

**Output:** `test-report.md` + `qa-verdict.md` in the task directory

### Phase 5: Business Analyst (Final)

**Input:** All task artifacts (`requirements.md`, `acceptance-criteria.md`, `security-review.md`, `test-report.md`, `qa-verdict.md`)

**Actions:**
1. Review all artifacts against acceptance criteria
2. Write `final-verdict.md` (PASS/FAIL with reasoning, acceptance criteria review, security and QA summaries)
3. If PASS — workflow is complete
4. If FAIL — report what is missing and who needs to address it

**Output:** `final-verdict.md` in the task directory

## Task Artifacts

All agents place their artifacts inside the task directory (`tasks/[dir]/`):

| File | Created by | Description |
|------|------------|-------------|
| `requirements.md` | Business Analyst | Functional and non-functional requirements |
| `acceptance-criteria.md` | Business Analyst | Criteria used to validate task completion |
| `security-review.md` | Security Engineer | Security findings and recommendations |
| `test-report.md` | QA Engineer | Test execution results |
| `qa-verdict.md` | QA Engineer | QA pass/fail verdict with reasoning |
| `final-verdict.md` | Business Analyst | Final decision on task readiness |

## Git Commits Policy

- **Never** include `Co-authored-by` trailers referencing any LLM or AI assistant (e.g., Junie, Copilot, ChatGPT, Claude, etc.)
- **Never** mention any LLM or AI tool in commit messages, commit bodies, or trailers
- Commit messages must appear as if written entirely by a human developer

## Code Quality Standards

All agents must ensure:

- All code passes `npm run lint` with zero warnings
- All code passes `npm run build` (TypeScript compilation) with zero errors
- All tests pass
- TypeScript strict mode — no `any` types unless absolutely necessary
- Follow DRY, SOLID, and KISS principles
- Use path aliases (`@/` for `src/`) for imports
