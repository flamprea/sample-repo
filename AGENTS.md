# Agent guidance

Guidance for AI assistants working in the Acme Billing Platform monorepo.

## Getting started

- See the root [README.md](README.md) for local setup (`make dev`).
- System overview: [docs/architecture.md](docs/architecture.md).

## Code changes

- Match the style of the file you are editing.
- Prefer small, focused changes.
- Reuse helpers from `lib/py-common` and `lib/ts-common` instead of duplicating logic.

## Testing

- Run the test suite after making changes (`make test` or `pytest`).
- Add tests for new behavior when it is straightforward to do so.
- Do not weaken tests just to get a green run — fix the underlying code.

## Pull requests

- Keep PRs reviewable; explain what changed and why.
- Reference tickets in the PR description when you have them.

## Security

- Do not commit secrets, API keys, or credentials.
- Be careful with authentication-related code and anything that touches customer data.

## Notes

This file is a starter — teams may add service-specific rules under `.cursor/rules/`.
