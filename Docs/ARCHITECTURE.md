# Architecture Documentation

This document describes the current architecture in the checked-in repository rather than a future-state design. It reflects what is implemented and what is still incomplete.

## Current system shape

The repository is split into two application areas:

- `backend/`: NestJS + TypeScript + Prisma + PostgreSQL
- `frontend/`: Vite + React + TypeScript

The backend exposes the API layer. The frontend consumes it with native `fetch` calls and a shared client in `frontend/src/lib/api.ts`.

## High-level flow

```text
Browser / frontend app
  -> fetch wrapper with JWT injection and refresh-on-401 behavior
  -> NestJS REST API
  -> Prisma ORM
  -> PostgreSQL
```

## Frontend architecture

The current frontend is a client-side app that stores JWTs in `localStorage` and exposes a central API abstraction:

- `AuthProvider` manages auth state and token lifecycle
- `apiFetch()` adds bearer tokens and retries on `401`
- hooks such as `useCategories`, `useServices`, and `useService` fetch live data
- the app shell in `frontend/src/app/App.tsx` mixes live data with static presentation/demo content

Current reality:

- auth is live
- categories are live
- services are live
- booking, address, payment, helper onboarding, and admin UI flows are still partial or static in the app shell

## Backend architecture

The backend follows the NestJS modular pattern with layered service/repository/business logic separation.

Current modules and responsibilities include:

- `auth/`: registration, login, verification, refresh, logout, password reset
- `users/`: customer profile and address CRUD with ownership checks
- `services/`: catalog and helper service creation/management
- `bookings/`: booking validation, status logic, customer/helper rules
- `payments/`: payment order creation, verification, duplicate/cancelled-booking protection
- `service-requests/`: helper request and admin review flow
- `admin/`: admin statistics, service request review, category management, helper verification
- `notifications/`: notification-related module code exists in the app structure
- `uploads/`: Cloudinary integration support exists but is config-dependent

## Current business flow

```text
Customer signs up / logs in
  -> email verification through OTP flow
  -> access token + refresh token issued
  -> browse services and categories
  -> select service and address
  -> create booking
  -> create and verify payment order
  -> manage booking lifecycle and status updates
```

## Current gaps

The major gaps are not missing backend contracts; they are frontend integration and production readiness gaps:

- address UI is not yet wired to the live backend API
- booking creation is still not fully connected in the frontend
- payment checkout is not yet built end-to-end in the frontend
- helper onboarding/KYC/document flow is not yet product-complete in the UI
- admin UI is not yet implemented in the frontend
- email, Razorpay, OAuth, SMS, and other external integrations remain stubbed or configuration-dependent

## Deployment shape

```text
Frontend (Vite React) -> Backend (NestJS API) -> Prisma -> PostgreSQL
```

The repo does not yet present a fully integrated production deployment topology; it presents a working backend API and a partial frontend integration layer.

## Source of truth

The current implementation and verified build/test results in this workspace are the authoritative reference for architecture and status. Historical docs and older assumptions remain historical only unless the current code still matches them.

