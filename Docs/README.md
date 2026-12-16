# Helpers Platform Documentation

This repository contains a working NestJS backend and a partially integrated Vite React frontend. The project is not a fully finished production marketplace, but the current source does implement several core backend flows and a subset of live frontend data integration.

## Current verified status

### Backend status

The current backend implements and validates:

- authentication and JWT session flow
- email verification OTP flow
- refresh/logout/session management
- address CRUD with ownership enforcement
- categories and service listing/detail APIs
- booking creation, role-based booking lifecycle, and cancellation rules
- payment order creation and verification logic
- service-request and admin review flow

### Frontend status

The current frontend is connected to:

- auth flow
- categories API
- services API and search/filter/pagination behavior

The frontend is not yet complete for:

- live customer address management UI
- live booking creation flow
- live payment checkout UI
- helper onboarding/KYC/document flow
- admin UI

## Project structure

- `backend/`: NestJS API, Prisma schema, service logic, tests
- `frontend/`: React app with auth and API client layers
- `Docs/`: project documentation used for current status, API docs, deployment, and product guidance

## Current source-of-truth documents

- [Docs/current-status.md](current-status.md)
- [Docs/status.md](status.md)
- [Docs/API.md](API.md)
- [Docs/ARCHITECTURE.md](ARCHITECTURE.md)
- [Docs/ROADMAP.md](ROADMAP.md)

## Current implementation notes

- The backend is the most complete layer at the moment.
- The frontend relies on live backend data for auth, categories, and services.
- Some product features remain demo or static UI while the backend contract is already in place.
- Email OTP delivery, Razorpay, Google OAuth, SMS, and other external integrations are still not fully production-ready from the current source.

## Verified build/test state

These checks were run in the current workspace:

```bash
cd backend && npm run build && npm test -- --runInBand
cd frontend && npm run build
```

Result:

- backend: 4/4 test suites passed, 25/25 tests passed
- frontend: Vite production build succeeded

## Recommended next development area

The current backend already supports the customer vertical more completely than the frontend does. The next priority is to complete the customer journey end-to-end:

1. address UI and selection
2. booking creation
3. booking list/detail/cancellation
4. payment UI and provider checkout
5. helper onboarding and request flow
6. admin UI

## Documentation note

This repository does not currently represent a fully finished production operation. Documentation should therefore reflect the implemented code, documented build/test results, and the remaining product gaps rather than aspirational or stale assumptions.
