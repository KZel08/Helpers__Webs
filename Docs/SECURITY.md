# Security Documentation

This project already has core auth and authorization mechanics in the backend, and those are the current basis for security posture. Production-hardening items below are still guidance for follow-up work rather than claims that the project is fully secured for production use.

## Current implementation status

The current backend includes:

- JWT access/refresh token flow
- login and logout behavior
- role-based guards for admin and helper access
- password hashing and validation
- protected routes using NestJS guards

## Security principles in current code

- Require authentication for protected routes.
- Enforce role checks through backend guards.
- Keep sensitive credentials in environment config rather than source files.
- Validate payloads and permissions before processing business logic.
- Treat OTPs and passwords as sensitive data.

## Known current gaps

The current source still has production-security follow-ups, including:

- SMTP/email delivery is not yet a production mail integration
- Google OAuth is not fully implemented as a live verified flow
- Razorpay live signature verification and checkout are not yet fully productionized
- Firebase, push notifications, and SMS integrations are not implemented as production services
- deployment secrets and production environment management must still be hardened before live customer use

## Recommended security checklist

- Enable rate limiting and audit logging
- Enforce HTTPS in all non-local environments
- Store database and provider credentials in a managed secret manager
- Validate uploaded document types and sizes
- Review payment webhook and signature validation before live launches
- Monitor suspicious authentication and payment events

## Source of truth

The current security posture should be evaluated against the actual backend code and deployment configuration, not against older design docs or aspirational target-state statements.
