# Database Documentation

This file summarizes the logical model that matches the current application direction. The authoritative schema is the Prisma schema in the backend source, and the current implementation should be validated against that schema before making claims about the database.

## Current database reality

The project is using Prisma with PostgreSQL in the backend, and the current source includes core entities for:

- users
- roles and access
- helpers
- categories
- services
- bookings
- payments
- addresses
- notifications
- support tickets
- service requests
- uploads/media references

## Logical domain model

```text
users 1---1 helpers
users 1---many addresses
users 1---many bookings
helpers 1---many services
categories 1---many services
services 1---many bookings
bookings 1---1 payments
bookings 1---many notifications
users 1---many support_tickets
helpers 1---many service requests
```

## Important current implementation notes

- The backend is already enforcing address ownership rules and default-address logic at the service layer.
- Booking behavior is implemented with role-based status checks and validation.
- Payments include duplicate and cancelled-booking protections.
- The database layer should be treated as the source of truth for persisted state, while the documentation should reflect the current code rather than a hypothetical future schema.

## Core entity groups

### users
Stores auth identity, profile data, role information, and account state.

### helpers
Stores helper-specific onboarding and verification state.

### categories
Stores service taxonomy and category classification.

### services
Stores the marketplace service catalog offered by verified helpers.

### bookings
Stores booking creation and lifecycle status for customer/helper interactions.

### payments
Stores provider and transaction metadata for booking payments.

### addresses
Stores customer-owned address records and default-address rules.

### notifications
Stores notification records and user-facing alerts.

### support_tickets
Stores user support requests and admin handling.

### service_requests
Stores helper requests to create or publish services for approval.

## Source of truth

The current Prisma schema and backend service logic are the authoritative sources for the actual persisted model. This document is a high-level summary only, not a replacement for the schema itself.
- id
- name
- description

### permissions
Defines granular access capabilities for roles.

Suggested fields:
- id
- roleId
- resource
- action

### audit_logs
Stores system changes and compliance-relevant activity.

Suggested fields:
- id
- actorId
- action
- entityType
- entityId
- metadata
- createdAt

## Recommended Indexes

- users.email
- helpers.userId
- services.categoryId
- services.helperId
- bookings.customerId
- bookings.helperId
- bookings.status
- payments.bookingId
- reviews.revieweeId

## Data Integrity Recommendations

- Enforce unique emails for users.
- Use foreign keys for all relationships.
- Use enums for status values such as booking status and payment status.
- Store password hashes, never plain text.
- Keep audit logs immutable and append-only.
- Use soft deletes where appropriate for admin visibility and recovery.
