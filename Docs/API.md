# API Documentation

This document reflects the current API surface present in the checked-in backend source and the current frontend client. It is intentionally limited to what is verified in the codebase today.

## Base URL

```text
Development: http://localhost:3000/api
Production: configured by the deployment environment
```

## Authentication and session flow

The backend uses JWT-based access tokens plus refresh tokens stored on the client. The frontend client in `frontend/src/lib/api.ts` injects the access token into the `Authorization` header and attempts an automatic refresh flow on `401` responses.

## Current verified endpoints

### Auth

#### Register

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "firstName": "Aisha",
  "lastName": "Khan",
  "email": "aisha@example.com",
  "password": "StrongPass123!",
  "phone": "+919999999999"
}
```

The backend creates the user, generates an email verification OTP, and logs it in development mode.

#### Login

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "aisha@example.com",
  "password": "StrongPass123!"
}
```

Returns user data plus access and refresh tokens.

#### Verify email

```http
POST /api/auth/verify-email
Content-Type: application/json
```

```json
{
  "email": "aisha@example.com",
  "otp": "123456"
}
```

#### Refresh token

```http
POST /api/auth/refresh
Content-Type: application/json
```

```json
{
  "refreshToken": "PASTE_REFRESH_TOKEN_HERE"
}
```

#### Logout

```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

#### Get current user

```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

#### Forgot password

```http
POST /api/auth/forgot-password
Content-Type: application/json
```

```json
{
  "email": "aisha@example.com"
}
```

#### Reset password

```http
POST /api/auth/reset-password
Content-Type: application/json
```

```json
{
  "token": "PASTE_RESET_TOKEN_HERE",
  "password": "NewStrongPass123!"
}
```

### Categories

```http
GET /api/categories
```

The current frontend `useCategories` hook reads this list and supports loading, empty, and retry states.

### Services

```http
GET /api/services?page=1&limit=10&categoryId=...&search=...
GET /api/services/:id
```

These are the current backend service-list and service-detail routes. The frontend `useServices` and `useService` hooks are wired to them.

### Users and addresses

```http
POST /api/users/addresses
GET /api/users/addresses
GET /api/users/addresses/:id
PUT /api/users/addresses/:id
DELETE /api/users/addresses/:id
```

The backend enforces address ownership and default-address behavior. The frontend UI still does not fully expose this flow yet.

### Service requests

```http
POST /api/services/requests
GET /api/services/requests
```

These are helper-only flows in the current source.

### Bookings

```http
POST /api/bookings
GET /api/bookings?role=customer
GET /api/bookings/:id
PUT /api/bookings/:id
DELETE /api/bookings/:id
```

Current booking creation and lifecycle logic is present in the backend, but the frontend still uses partial static/demo flows in the app shell.

### Payments

```http
POST /api/payments/create
POST /api/payments/verify
GET /api/payments/history
```

The backend validates ownership, duplicate payments, and cancelled bookings. The payment flow is not yet a live frontend checkout experience.

### Admin

```http
GET /api/admin/stats
GET /api/admin/users
GET /api/admin/bookings
GET /api/admin/tickets
GET /api/admin/service-requests
PUT /api/admin/service-requests/:id/review
GET /api/admin/categories
POST /api/admin/categories
PUT /api/admin/categories/:id
DELETE /api/admin/categories/:id
POST /api/admin/services
PUT /api/admin/helpers/:id/verify
```

These are active backend routes with admin-role enforcement.

## Request and response pattern

The current backend is not a single global response envelope for every route. The frontend client expects the backend to return a success envelope for the API wrapper, and it handles standard Nest exceptions when requests fail.

## Important implementation notes

- Email OTP delivery is currently a development log flow, not a live SMTP sender.
- Razorpay is still a stubbed dev flow in the current source; the runtime call path is not the production provider flow yet.
- Google OAuth is not completed as a live provider integration in the current backend source.
- The frontend and backend are not yet fully aligned for booking, payment, address, helper onboarding, and admin UI flows.

## Source of truth

The current backend source and frontend client code are the source of truth for the actual API contract. Historical docs and older notes are only historical context unless the current code still preserves the same behavior.


### Create payment order

```http
POST /payments/create
Authorization: Bearer <access_token>
```

### Verify payment

```http
POST /payments/verify
Authorization: Bearer <access_token>
```

### Payment history

```http
GET /payments/history
Authorization: Bearer <access_token>
```

## Notification Endpoints

### List notifications

```http
GET /notifications
Authorization: Bearer <access_token>
```

### Mark notifications as read

```http
PUT /notifications/read
Authorization: Bearer <access_token>
```

## Standard Response Format

```json
{
  "success": true,
  "data": {},
  "message": "Request completed successfully"
}
```

## Error Codes

| Code | Meaning |
| --- | --- |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Validation error |
| 500 | Internal server error |

## Recommended API Conventions

- Use plural resource names for endpoints.
- Return consistent JSON envelopes.
- Use HTTP status codes correctly.
- Validate all incoming requests with DTOs.
- Protect sensitive operations with role guards.

## Detailed Endpoint Contract Summary

### Authentication

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| /auth/register | POST | No | Create a new account |
| /auth/login | POST | No | Authenticate with email/password |
| /auth/google | POST | No | Authenticate using Google OAuth |
| /auth/logout | POST | Yes | Revoke current session |
| /auth/refresh | POST | No | Refresh access token |
| /auth/forgot-password | POST | No | Start password reset |
| /auth/reset-password | POST | No | Complete password reset |

### Resource Endpoints

| Resource | Endpoint | Method | Notes |
| --- | --- | --- | --- |
| Current user | /users/me | GET | Returns authenticated user profile |
| Update profile | /users/profile | PUT | Supports profile edits |
| Helpers | /helpers | GET | Lists verified helpers |
| Helper detail | /helpers/:id | GET | Returns helper profile |
| Services | /services | GET/POST | Supports listing and creation |
| Service detail | /services/:id | GET/PUT/DELETE | Full CRUD for service ownership |
| Bookings | /bookings | GET/POST | Customer and helper booking operations |
| Booking detail | /bookings/:id | PUT/DELETE | Update or cancel booking |
| Reviews | /reviews | POST | Create review after completed booking |
| Payments | /payments/create | POST | Create Razorpay order |
| Payments verify | /payments/verify | POST | Verify payment response |
| Notifications | /notifications | GET | Retrieve unread and read notifications |

## Example Success Response

```json
{
  "success": true,
  "message": "Service created successfully",
  "data": {
    "id": "srv_001",
    "title": "Deep Cleaning",
    "price": 1200,
    "status": "active"
  }
}
```

## Example Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      "email is required"
    ]
  }
}
```

## Security Notes

- Always use HTTPS in production.
- Never expose refresh tokens in client-side storage without secure handling.
- Apply role-based guards to admin-only routes.
- Validate uploaded documents and file types before storage.
