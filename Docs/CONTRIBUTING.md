# Contributing Guide

This repository is a documentation-heavy build with a working backend and a partially integrated frontend. Contributions should be grounded in the current source and verified behavior rather than historical assumptions.

## Current working reality

- The backend is the most complete implemented layer.
- The frontend is connected to auth, categories, and services, but not yet fully complete for booking, payment, address, helper onboarding, or admin flows.
- Any code or documentation change should be checked against the current source in the repo before claiming status or completion.

## Coding Standards

- Use TypeScript for application code.
- Follow consistent naming conventions.
- Keep functions small and focused.
- Prefer clear, descriptive variable and function names.
- Add comments only where necessary for complex logic.
- Use DTOs and validation pipes for request payloads.
- Prefer verification against the current backend/frontend implementation over stale documentation assumptions.

## Branch Naming

Use descriptive branch names:

```text
feature/auth-module
feature/helper-profile
fix/payment-verification
chore/update-docs
```

## Commit Guidelines

Use concise commit messages that explain the intent.

Examples:

```text
feat: add user registration flow
fix: resolve payment verification bug
docs: align docs with current implementation
```

## Pull Request Process

1. Create a feature branch from the latest main branch.
2. Make your changes and add related tests where possible.
3. Update documentation if behavior changes.
4. Open a pull request with a clear title and summary.
5. Wait for review and address feedback.

## Review Checklist

- Code is readable and maintainable
- APIs follow the current backend contract
- Security concerns are addressed
- Documentation reflects current implementation and not stale assumptions
- Tests or validation steps are included

## Local Development Expectations

- Keep your environment variables in a local `.env` file.
- Do not commit secrets or private credentials.
- Run linting and tests before submitting changes.
- If a status claim is being made, verify it against the current code and workspace build/test results.
