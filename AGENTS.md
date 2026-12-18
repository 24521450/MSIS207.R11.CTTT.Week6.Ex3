# Repository instructions

Apply these instructions to the entire repository. For files within a directory covered by a nested AGENTS.md, apply the closest rules to that directory.

## Setup and verification

- Use Node 24, install with npm ci, and prepare Chromium with npx playwright install chromium.
- Run npm run typecheck, npm run lint, npm run test:unit and npm run test:e2e before opening a pull request.
- In the pull request, describe the behavior, list the checks run and link to any changed market sources.

## Code and scope

- Keep TypeScript strict and validate roadmap data with the Zod schema.
- Keep keyboard navigation and accessible names when editing the interface.
- Cite the publisher and edition for market claims. Describe the population behind reported numbers.
- Keep dependency changes in sync with package-lock.json. Keep generated outputs and local environment files out of Git.
