# Repository Custom Instructions

## Project Overview & Stack
- This is a **React** and **TypeScript** application bundled with **Vite** (`vite.config.ts`).
- Keep changes modular, readable, and strictly scoped to the task or pull request.

## TypeScript & Code Conventions
- Enforce strict TypeScript typing (`tsconfig.app.json`). Do **not** introduce `any` types or suppress type errors with `@ts-ignore` or `@ts-expect-error` without an explicit explanation.
- Author modular functional React components with co-located CSS files rather than dumping unrelated logic or styles into existing components.
- Prefer small, focused edits over broad refactors unless explicitly requested.

## Verification & Quality Gates
Before finishing any code change or opening/updating a pull request, run the repository's checks and confirm they pass:
- **Lint:** `npm run lint`
- **Build:** `npm run build`
- **Tests:** `npm test` (if configured in `package.json`)

Do not claim a task is complete if linting, type-checking, building, or tests fail.

## Security, Secrets & Git Hygiene
- Never hardcode API keys, tokens, or credentials (such as `GOOGLE_API_KEY` or `GEMINI_API_KEY`) in source files or commit `.env` files. Use environment variables / `.env` locally as configured.
- Keep pull requests focused on a single concern and ensure required GitHub Actions status checks pass before merging into `main`.

## Agent Execution & Guardrails (GH-600 Practice)
- **Plan before acting:** Inspect relevant files first, state a brief plan for non-trivial changes, and ask or flag ambiguity before making destructive or wide-ranging edits.
- **Least privilege & boundaries:** Modify only files needed for the task; avoid touching unrelated workflows, config files, or secrets unless requested.
- **Self-audit:** Summarize what changed, what checks were run, and any remaining risks or edge cases.