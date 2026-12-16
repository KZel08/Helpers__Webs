# Deployment Guide

This document is operational guidance for future deployment work. It does not describe a live production deployment already in place in the current workspace.

## Current execution reality

The current repository is verified to build locally:

- backend build succeeds
- backend tests pass
- frontend production build succeeds

The project is therefore ready for local validation and iterative deployment work, but it is not documented here as a fully live production environment.

## Environment strategy

Use separate environments for development, staging, and production.

- Development: local machine or sandbox
- Staging: pre-production mirror of production
- Production: customer-facing environment

## Recommended deploy targets

### Frontend

- Vite static build output can be served via a static host such as Netlify, Cloudflare Pages, or Firebase Hosting.

### Backend

- NestJS can be deployed via container orchestration or a Node host such as Railway, Cloud Run, or a managed VM service.

### Database

- PostgreSQL should be managed via a hosted database provider such as Supabase, Neon, or a managed PostgreSQL service.

## Required environment variables

```env
DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
RAZORPAY_KEY=
RAZORPAY_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
CLOUDINARY_URL=
FIREBASE_CONFIG=
```

## Operational checklist

- Enable HTTPS only
- Use strong JWT secrets
- Restrict database access by IP or service account
- Rotate OAuth and payment credentials regularly
- Store secrets in a secure manager, not in source control
- Configure migration automation in CI/CD
- Add monitoring and alerting for failed bookings, payments, and auth events

## Production readiness note

Email delivery, Google OAuth, Razorpay live checkout, SMS, and Firebase are not fully implemented as production integrations in the current source. These should be treated as follow-up deployment tasks, not as already complete features.

## Source of truth

The current workspace build and test results are the authoritative basis for whether the application is ready for local validation, staging, or production operations. Future deployment plans should be validated against those current checks.
