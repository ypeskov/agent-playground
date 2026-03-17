# Task Workflow

This document describes the full workflow for completing tasks using sub-agents.

## Task Directory Structure

Every task gets its own directory under `tasks/`:

- From user input: `tasks/YYYY-MM-DDTHH-MM`
- From Jira ticket: `tasks/YYYY-MM-DDTHH-MM-TICKET-ID`

Example:
```
tasks/2026-03-17T14-30/
tasks/2026-03-17T14-30-PROJ-123/
```

### Task Artifacts

All agents place their artifacts inside the task directory:

| File                    | Created by        | Description                                      |
|-------------------------|-------------------|--------------------------------------------------|
| `requirements.md`      | Business Analyst  | Functional and non-functional requirements       |
| `acceptance-criteria.md`| Business Analyst  | Criteria used to validate task completion         |
| `security-review.md`   | Security Engineer | Security findings and recommendations            |
| `test-report.md`       | QA Engineer       | Test execution results                           |
| `qa-verdict.md`        | QA Engineer       | QA pass/fail verdict with reasoning              |
| `final-verdict.md`     | Business Analyst  | Final decision on task readiness                 |

## Workflow Phases

### Phase 1: Business Analyst (initial)

**Input:** User text description OR Jira ticket link (fetched via MCP `mcp-atlassian`)

**Actions:**
1. Create the task directory (`tasks/[timestamp]` or `tasks/[timestamp-ticket-id]`)
2. Analyze the input and produce:
   - `requirements.md` — clear, structured requirements
   - `acceptance-criteria.md` — measurable acceptance criteria

**Output:** Task directory with `requirements.md` and `acceptance-criteria.md`

### Phase 2: Development (conditional, order depends on task)

Development agents are invoked based on the nature of the task. One, both, or neither may be needed. Order is determined by task requirements.

#### Backend Developer (if backend work is needed)

**Input:** `requirements.md` + `acceptance-criteria.md`

**Actions:**
1. Implement server-side code (TypeScript/JavaScript, Node.js)
2. Write unit tests (mandatory)
3. Create/update documentation in `docs/` (API contracts, architecture, etc.)

**Output:** Code + unit tests + updated `docs/`

#### Frontend Developer (if frontend work is needed)

**Input:** `requirements.md` + `acceptance-criteria.md` + `docs/` (API contracts from backend if available)

**Actions:**
1. Implement UI components (React + TanStack)
2. Write unit tests (mandatory)
3. Propose documentation updates to the user; write to `docs/` only after user approval

**Output:** Code + unit tests + (optionally) updated `docs/`

### Phase 3: Security Engineer

**Input:** `requirements.md` + `acceptance-criteria.md` + code changes (both frontend and backend)

**Actions:**
1. Review requirements for security concerns
2. Review code changes for vulnerabilities (OWASP Top 10, injections, XSS, CSRF, etc.)
3. Produce findings with severity, CWE, location, description, and remediation

**Output:** `security-review.md` in the task directory

### Phase 4: QA Engineer

**Input:** `requirements.md` + `acceptance-criteria.md` + code + `security-review.md`

**Actions:**
1. Design test scenarios based on requirements and acceptance criteria
2. Execute test scenarios
3. Run ALL existing tests in the project
4. If any tests fail — return to the responsible developer (backend or frontend) for fixes, then re-run
5. Produce test report and verdict

**Output:** `test-report.md` + `qa-verdict.md` in the task directory

### Phase 5: Business Analyst (final)

**Input:** All artifacts in the task directory: `requirements.md`, `acceptance-criteria.md`, `security-review.md`, `test-report.md`, `qa-verdict.md`

**Actions:**
1. Review all artifacts against acceptance criteria
2. Write `final-verdict.md` with the decision and reasoning
3. If the task is **done** — workflow is complete
4. If the task is **not done** — report to the user what is missing and who needs to address it. The user decides the next steps

**Output:** `final-verdict.md` in the task directory

## Workflow Diagram

```
User Input / Jira Ticket
        |
        v
  [BA - Phase 1]  -->  tasks/[dir]/requirements.md
        |                tasks/[dir]/acceptance-criteria.md
        v
  [Backend Dev]* -----> code + unit tests + docs/
        |
  [Frontend Dev]* ----> code + unit tests + (docs/)
        |
        v
  [Security Engineer] -> tasks/[dir]/security-review.md
        |
        v
  [QA Engineer] -------> tasks/[dir]/test-report.md
        |                 tasks/[dir]/qa-verdict.md
        v
  [BA - Phase 5] ------> tasks/[dir]/final-verdict.md
        |
        v
   Done / Back to User

* = conditional, order depends on task
```
