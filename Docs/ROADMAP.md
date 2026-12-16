# Product Roadmap

This roadmap reflects the current implementation reality in the checked-in codebase and the verified backend/frontend status, rather than a generic future-state plan.

## Current priority order

1. Customer address UI
2. Address selection during booking
3. Booking creation
4. Booking list/detail/cancellation
5. Payment UI / Razorpay
6. Helper onboarding / KYC / document flow
7. Helper service request flow
8. Admin UI
9. Secondary features
10. External integrations

## Phase 1 — Customer vertical

- Complete the customer address flow against `GET /api/users/addresses` and related CRUD endpoints
- Wire address selection into booking creation and validation
- Replace static booking screens with live backend-backed booking creation and status flows
- Complete booking list, detail, and cancellation UX using the real booking API
- Implement payment checkout UI and verify backend payment flow against the current service contract

## Phase 2 — Helper and operations flow

- Complete helper onboarding, verification, and document submission experience
- Build helper service request creation and admin review flow around the current backend endpoints
- Add admin UI for categories, service requests, helper verification, and booking oversight
- Connect profile and support workflows once the customer flow is stable

## Phase 3 — Secondary features

- Extend notifications and profile data into the app shell
- Add stronger user experience polish for onboarding and retention
- Improve account management and customer support flows once core booking and payment paths are live

## Phase 4 — Production hardening

- Replace stubbed email, OAuth, and Razorpay flows with production integrations
- Add proper environment validation, monitoring, and release controls
- Harden security, analytics, and operational workflows for deployment readiness

## Source-of-truth note

The roadmap is intentionally ordered around what the current repo already supports in the backend and what is still missing from the frontend or external integrations. It is not a generic product dream list; it is a practical sequence guided by the current codebase and verified build/test results.

