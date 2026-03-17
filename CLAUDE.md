# CLAUDE.md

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

