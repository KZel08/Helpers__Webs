# Testing Strategy

The current repository already includes backend Jest tests and a working local build. The project is therefore verified for a subset of current behavior, while broader end-to-end and production coverage remains follow-up work.

## Verified current state

The following checks were run in the current workspace:

```bash
cd backend && npm run build && npm test -- --runInBand
cd frontend && npm run build
```

Result:

- backend: 4/4 test suites passed
- backend: 25/25 tests passed
- frontend: Vite production build succeeded

## Current coverage areas

The current backend tests cover core service logic in the repository and currently include auth, booking, and payment validation scenarios.

## Recommended follow-up testing

### Unit and integration tests

- auth service logic
- booking validation logic
- payment status handling
- role and permission checks
- user address ownership logic

### End-to-end tests

- register -> login -> verify email
- browse services and categories
- create booking and select address
- payment creation and verification flow
- helper request and admin review flow

## Tooling guidance

- Jest for backend unit and integration tests
- Supertest for API testing
- Playwright for frontend end-to-end validation
- isolated Prisma test database or staging environment for integration checks

## Recommended testing checklist

- run backend build and tests before merge
- run frontend build before release
- cover critical auth, booking, payment, and admin flows
- test failed payment and auth edge cases explicitly
- validate access control for customer/helper/admin routes

## Source of truth

The current checked-in code and current local verification results are the benchmark for testing status. Historical or aspirational testing plans should be treated as future roadmap items unless the repo already contains the implementation and passing checks to support them.
