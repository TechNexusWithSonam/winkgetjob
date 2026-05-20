# Super Admin — Backend API Requirement Document

**Project:** WinkGetJob  
**Module:** Super Admin Console (`/super-admin`)  
**Prepared from:** UI analysis of all 7 super-admin pages  
**Date:** 2026-05-17  
**Auth scope:** All endpoints require a valid Super Admin or appropriately-scoped Admin JWT. Unauthorized → `401`. Insufficient role → `403`.

---

## Table of Contents

1. [Authentication & Session](#1-authentication--session)
2. [Dashboard](#2-dashboard)
3. [Admin Accounts](#3-admin-accounts)
4. [All Users (Platform Users)](#4-all-users-platform-users)
5. [System Settings](#5-system-settings)
6. [Disputes](#6-disputes)
7. [Payment Control — Escrow](#7-payment-control--escrow)
8. [Audit Logs](#8-audit-logs)
9. [Shared Data Models](#9-shared-data-models)
10. [Global Conventions](#10-global-conventions)

---

## 1. Authentication & Session

> The sidebar shows an active session badge ("Super Admin Session Active") and a "Log off when done" warning. The top-bar avatar tile shows role and online dot. Auth must track session state and role.

### POST `/api/auth/super-admin/login`

Authenticates an admin user and returns a short-lived access token + refresh token.

**Request body:**
```json
{
  "email": "sonam@winkgetjob.com",
  "password": "string",
  "totp_code": "123456"
}
```

**Response `200`:**
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "expires_in": 3600,
  "admin": {
    "id": "ADM-001",
    "name": "Sonam Jaiswal",
    "email": "sonam@winkgetjob.com",
    "role": "Super Admin",
    "permissions": ["all"]
  }
}
```

**Notes:**
- `totp_code` is required when `enforce_2fa = true` in system settings.
- Access token lifetime = `session_timeout` setting (minutes). Default: 60 min.
- Session must be recorded in audit log on every successful login.

---

### POST `/api/auth/super-admin/logout`

Invalidates the current session token.

**Response `200`:** `{ "message": "Session terminated" }`

**Notes:** Must write an audit log entry on logout.

---

### POST `/api/auth/super-admin/refresh`

Exchanges a valid refresh token for a new access token.

**Request body:** `{ "refresh_token": "eyJ..." }`  
**Response `200`:** Same shape as login response (without refresh_token rotation unless using sliding expiry).

---

### GET `/api/auth/super-admin/me`

Returns the currently authenticated admin's profile.

**Response `200`:**
```json
{
  "id": "ADM-001",
  "name": "Sonam Jaiswal",
  "email": "sonam@winkgetjob.com",
  "role": "Super Admin",
  "permissions": ["all"],
  "status": "Active",
  "last_login": "2026-05-17T11:42:18Z",
  "actions_count": 1204,
  "created_at": "2025-01-01T00:00:00Z"
}
```

---

## 2. Dashboard

> The dashboard shows: 4 platform stat cards (Total Users, Active Jobs, Escrow Held, Open Disputes), a Recent Admin Activity feed (last 7 actions), a System Health panel (5 services with status + latency), and Quick Actions (links only — no API needed).

### GET `/api/super-admin/dashboard/stats`

Returns the 4 summary KPI cards.

**Required role:** Admin or above  
**Response `200`:**
```json
{
  "total_users": {
    "value": 24381,
    "change_this_week": 312,
    "direction": "up"
  },
  "active_jobs": {
    "value": 1847,
    "change_today": 89,
    "direction": "up"
  },
  "escrow_held_inr": {
    "value": 42000000,
    "change_today": 1800000,
    "direction": "up"
  },
  "open_disputes": {
    "value": 7,
    "escalated_count": 2,
    "direction": "down"
  }
}
```

---

### GET `/api/super-admin/dashboard/activity`

Returns the recent admin activity feed shown on the dashboard (7 most recent entries). This is a lightweight summary view — the full record is in Audit Logs.

**Query params:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `limit` | integer | 7 | Max entries to return (1–50) |

**Response `200`:**
```json
{
  "items": [
    {
      "timestamp": "2026-05-17T11:40:00Z",
      "relative_time": "2 min ago",
      "actor": "Admin Priya",
      "action": "Released escrow payment",
      "target": "Contract #EC-1042",
      "type": "payment",
      "severity": "info"
    }
  ]
}
```

**`type` enum:** `payment | admin | dispute | settings | system | user`  
**`severity` enum:** `info | warning | success | danger`

---

### GET `/api/super-admin/dashboard/health`

Returns live service health status for the system health panel.

**Required role:** Super Admin only  
**Response `200`:**
```json
{
  "services": [
    { "name": "API Gateway",          "status": "operational", "latency_ms": 42 },
    { "name": "Escrow Engine",         "status": "operational", "latency_ms": 18 },
    { "name": "Auth Service",          "status": "operational", "latency_ms": 11 },
    { "name": "Notification Queue",    "status": "degraded",    "latency_ms": 340 },
    { "name": "File Storage",          "status": "operational", "latency_ms": 62 }
  ],
  "checked_at": "2026-05-17T11:42:00Z"
}
```

**`status` enum:** `operational | degraded | outage`

---

## 3. Admin Accounts

> The page shows all admin accounts in a table (ID, name, email, role, status, last login, actions count, since date), plus role summary cards. Three actions: Create admin, Suspend/Restore, View permissions.

### GET `/api/super-admin/admins`

Returns all admin accounts.

**Required role:** Super Admin  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | Filter: `Active | Inactive | Suspended` |
| `role` | string | Filter: `Super Admin | Admin | Moderator | Finance` |
| `page` | integer | Pagination (default 1) |
| `limit` | integer | Page size (default 50) |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "ADM-001",
      "name": "Sonam Jaiswal",
      "email": "sonam@winkgetjob.com",
      "role": "Super Admin",
      "status": "Active",
      "last_login": "2026-05-17T11:42:00Z",
      "actions_count": 1204,
      "created_at": "2025-01-01T00:00:00Z",
      "permissions": ["all"]
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 50
}
```

---

### POST `/api/super-admin/admins`

Creates a new admin account. Triggers a welcome/setup email to the new admin.

**Required role:** Super Admin  
**Request body:**
```json
{
  "name": "Raj Kumar",
  "email": "raj@winkgetjob.com",
  "role": "Moderator"
}
```

**`role` enum:** `Admin | Moderator | Finance` (cannot create Super Admin via API)

**Response `201`:**
```json
{
  "id": "ADM-006",
  "name": "Raj Kumar",
  "email": "raj@winkgetjob.com",
  "role": "Moderator",
  "status": "Active",
  "permissions": ["disputes", "users:read"],
  "created_at": "2026-05-17T11:45:00Z"
}
```

**Side effects:**
- Sends welcome email with account setup / password-set link.
- Writes audit log entry: `category=Admin, severity=Warning`.

---

### PATCH `/api/super-admin/admins/:id/status`

Suspends or restores an admin account.

**Required role:** Super Admin  
**Cannot be applied to another Super Admin account.**

**Request body:**
```json
{ "status": "Suspended" }
```

**`status` enum:** `Active | Suspended`

**Response `200`:**
```json
{
  "id": "ADM-005",
  "status": "Suspended",
  "updated_at": "2026-05-17T11:50:00Z"
}
```

**Side effects:**
- Immediately invalidates all active sessions for the suspended admin.
- Writes audit log entry: `category=Admin, severity=Critical`.

---

### GET `/api/super-admin/admins/roles`

Returns the canonical role-to-permissions mapping (used to populate the role summary cards and the create-admin modal).

**Required role:** Admin or above  
**Response `200`:**
```json
{
  "roles": {
    "Super Admin": ["All platform access", "Admin management", "System settings", "Payments", "Disputes", "Audit logs"],
    "Admin":       ["User management", "Dispute resolution", "Payment oversight", "Reports"],
    "Moderator":   ["Dispute management", "User reports", "Content moderation"],
    "Finance":     ["Escrow management", "Payment release/hold", "Financial reports"]
  }
}
```

---

## 4. All Users (Platform Users)

> Shows all platform users (Job Seekers + Employers) in a filterable table. Columns: name/email, type, status, location, jobs/hires count, earnings/spent, last active. Actions: View details (modal), Suspend/Restore. Export CSV button.

### GET `/api/super-admin/users`

Returns paginated list of all platform users.

**Required role:** Admin or above  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `type` | string | `Job Seeker | Employer` |
| `status` | string | `Active | Suspended | Pending` |
| `search` | string | Name, email, or user ID substring match |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "USR-001",
      "name": "Rahul Sharma",
      "email": "rahul.sharma@gmail.com",
      "type": "Job Seeker",
      "status": "Active",
      "location": "Bangalore, IN",
      "jobs_or_hires": 14,
      "total_earnings_inr": 324000,
      "joined_at": "2025-01-01T00:00:00Z",
      "last_active_at": "2026-05-17T09:00:00Z"
    }
  ],
  "stats": {
    "total_active": 10,
    "total_job_seekers": 7,
    "total_employers": 5,
    "total_suspended": 2
  },
  "total": 12,
  "page": 1,
  "limit": 25
}
```

**Notes:**
- For Job Seekers: `jobs_or_hires` = jobs completed; `total_earnings_inr` = total earned.
- For Employers: `jobs_or_hires` = jobs posted; `total_earnings_inr` = total spent.

---

### GET `/api/super-admin/users/:id`

Returns full profile of a single user (used by the "View" modal).

**Required role:** Admin or above  
**Response `200`:**
```json
{
  "id": "USR-001",
  "name": "Rahul Sharma",
  "email": "rahul.sharma@gmail.com",
  "type": "Job Seeker",
  "status": "Active",
  "location": "Bangalore, IN",
  "jobs_or_hires": 14,
  "total_earnings_inr": 324000,
  "joined_at": "2025-01-01T00:00:00Z",
  "last_active_at": "2026-05-17T09:00:00Z"
}
```

---

### PATCH `/api/super-admin/users/:id/status`

Suspends or restores a platform user (Job Seeker or Employer).

**Required role:** Admin or above  
**Request body:**
```json
{ "status": "Suspended" }
```

**`status` enum:** `Active | Suspended`

**Response `200`:**
```json
{
  "id": "USR-006",
  "status": "Suspended",
  "updated_at": "2026-05-17T11:55:00Z"
}
```

**Side effects:**
- Suspended users cannot log in.
- Writes audit log entry: `category=User, severity=Warning`.

---

### GET `/api/super-admin/users/export`

Streams a CSV export of all users (respects same filters as GET `/users`).

**Required role:** Admin or above  
**Query params:** Same as GET `/api/super-admin/users` (no pagination — returns all)  
**Response:** `Content-Type: text/csv` with `Content-Disposition: attachment; filename="users-export-{date}.csv"`

**CSV columns:** `id, name, email, type, status, location, jobs_or_hires, total_earnings_inr, joined_at, last_active_at`

---

## 5. System Settings

> Four settings sections managed on one page: (A) Application Configuration, (B) Feature Toggles, (C) Security Settings, (D) Integrations. One "Save All Settings" button saves everything in one call. Feature disabling shows a confirmation modal. Maintenance mode shows a platform-wide warning.

### GET `/api/super-admin/settings`

Returns current values for all four setting sections in one response.

**Required role:** Super Admin  
**Response `200`:**
```json
{
  "general": {
    "site_name": "WinkGetJob",
    "support_email": "support@winkgetjob.com",
    "platform_fee_percent": 2.5,
    "max_escrow_limit_inr": 1000000,
    "maintenance_mode": false,
    "registration_open": true
  },
  "features": [
    { "id": "escrow",       "label": "Escrow Payments",   "enabled": true },
    { "id": "disputes",     "label": "Dispute System",     "enabled": true },
    { "id": "work_tracking","label": "Work Tracking",      "enabled": true },
    { "id": "reviews",      "label": "Review System",      "enabled": true },
    { "id": "crypto",       "label": "Crypto Payments",    "enabled": false },
    { "id": "ai_matching",  "label": "AI Job Matching",    "enabled": false },
    { "id": "bulk_hiring",  "label": "Bulk Hiring",        "enabled": false }
  ],
  "security": {
    "enforce_2fa": true,
    "session_timeout_minutes": 60,
    "max_login_attempts": 5,
    "audit_retention_days": 365,
    "ip_whitelist": []
  },
  "integrations": [
    { "id": "razorpay",     "label": "Razorpay",      "enabled": true },
    { "id": "sendgrid",     "label": "SendGrid",       "enabled": true },
    { "id": "twilio",       "label": "Twilio SMS",     "enabled": true },
    { "id": "slack_alerts", "label": "Slack Alerts",   "enabled": false },
    { "id": "sentry",       "label": "Sentry",         "enabled": false }
  ]
}
```

---

### PUT `/api/super-admin/settings`

Saves all four setting sections in one atomic request (mirrors "Save All Settings" button).

**Required role:** Super Admin  
**Request body:** Same shape as the GET response.

```json
{
  "general": {
    "site_name": "WinkGetJob",
    "support_email": "support@winkgetjob.com",
    "platform_fee_percent": 2.5,
    "max_escrow_limit_inr": 1000000,
    "maintenance_mode": false,
    "registration_open": true
  },
  "features": [
    { "id": "escrow",   "enabled": true },
    { "id": "crypto",   "enabled": false }
  ],
  "security": {
    "enforce_2fa": true,
    "session_timeout_minutes": 60,
    "max_login_attempts": 5,
    "audit_retention_days": 365,
    "ip_whitelist": ["192.168.1.1", "10.0.0.0/24"]
  },
  "integrations": [
    { "id": "razorpay",     "enabled": true },
    { "id": "slack_alerts", "enabled": false }
  ]
}
```

**Response `200`:**
```json
{ "saved_at": "2026-05-17T12:00:00Z" }
```

**Side effects:**
- Changes to `maintenance_mode`, feature toggles, or security settings each write an individual audit log entry: `category=Settings, severity=Critical`.
- Changing `session_timeout_minutes` must invalidate all currently active admin sessions that exceed the new limit.
- Enabling `maintenance_mode` must block all non-admin logins immediately.

---

### PATCH `/api/super-admin/settings/feature/:id`

Toggles a single feature flag (called when a toggle is flipped individually — confirmation modal disables and re-enables fire this).

**Required role:** Super Admin  
**Request body:** `{ "enabled": false }`  
**Response `200`:** `{ "id": "crypto", "enabled": false, "updated_at": "2026-05-17T12:01:00Z" }`

**Side effects:** Audit log entry: `category=Settings, severity=Critical`, detail = `"Feature '{label}' disabled/enabled by {actor}"`.

---

## 6. Disputes

> Dispute list with status filter tabs (Open, Under Review, Escalated, Resolved). A right-side drawer shows dispute details: parties, escrow amount, dispute reason, timeline steps, and resolution workflow (radio: Release to Freelancer / Refund to Employer / Split Payment + notes textarea). Actions: Escalate, Resolve.

### GET `/api/super-admin/disputes`

Returns paginated list of disputes with optional status filter.

**Required role:** Admin or above (Moderator, Finance read-only)  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `Open | Under Review | Escalated | Resolved` |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "DIS-307",
      "contract_title": "E-commerce React App",
      "contract_id": "EC-1042",
      "employer_name": "TechVision Pvt Ltd",
      "freelancer_name": "Rahul Sharma",
      "amount_inr": 145000,
      "raised_at": "2026-05-05T00:00:00Z",
      "status": "Escalated",
      "reason": "Deliverables not matching agreed specifications...",
      "is_escalated": true,
      "resolution": null,
      "resolved_by": null,
      "resolved_at": null
    }
  ],
  "counts": {
    "open": 2,
    "under_review": 1,
    "escalated": 2,
    "resolved": 2
  },
  "total": 7,
  "page": 1,
  "limit": 25
}
```

---

### GET `/api/super-admin/disputes/:id`

Returns full detail for a single dispute (used by the detail drawer).

**Required role:** Admin or above  
**Response `200`:**
```json
{
  "id": "DIS-307",
  "contract_title": "E-commerce React App",
  "contract_id": "EC-1042",
  "employer": { "name": "TechVision Pvt Ltd", "id": "USR-002" },
  "freelancer": { "name": "Rahul Sharma",      "id": "USR-001" },
  "amount_inr": 145000,
  "raised_at": "2026-05-05T00:00:00Z",
  "status": "Escalated",
  "reason": "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.",
  "is_escalated": true,
  "timeline": [
    { "label": "Dispute raised",                      "completed": true,  "date": "2026-05-05" },
    { "label": "Mediation initiated (24hr window)",    "completed": true,  "date": "2026-05-06" },
    { "label": "Resolution proposed",                  "completed": false, "date": null },
    { "label": "Funds disbursed",                      "completed": false, "date": null }
  ],
  "resolution": null,
  "resolved_by": null,
  "resolved_at": null
}
```

---

### POST `/api/super-admin/disputes/:id/resolve`

Resolves a dispute with a chosen resolution decision and optional admin notes.

**Required role:** Admin or above  
**Cannot be called on an already-Resolved dispute.**

**Request body:**
```json
{
  "resolution": "Split Payment",
  "notes": "Both parties accepted 50/50 split after milestone review."
}
```

**`resolution` enum:** `Release to Freelancer | Refund to Employer | Split Payment`

**Response `200`:**
```json
{
  "id": "DIS-307",
  "status": "Resolved",
  "resolution": "Split Payment",
  "resolved_by": "ADM-001",
  "resolved_at": "2026-05-17T12:10:00Z"
}
```

**Side effects:**
- Triggers the corresponding escrow disbursement action via Payment Control:
  - `Release to Freelancer` → releases full escrow amount to freelancer.
  - `Refund to Employer` → refunds full amount to employer.
  - `Split Payment` → 50/50 split release.
- Sends notification to both employer and freelancer.
- Writes audit log entry: `category=Dispute, severity=Warning`.

---

### POST `/api/super-admin/disputes/:id/escalate`

Escalates a dispute (flags it as requiring legal/senior review).

**Required role:** Admin or above  
**Cannot be called on an already-Escalated or Resolved dispute.**

**Response `200`:**
```json
{
  "id": "DIS-307",
  "status": "Escalated",
  "is_escalated": true,
  "updated_at": "2026-05-17T12:12:00Z"
}
```

**Side effects:**
- Sends an internal alert notification to Super Admins.
- Writes audit log entry: `category=Dispute, severity=Critical`.

---

## 7. Payment Control — Escrow

> Two sections: (A) Escrow Contracts table (contract title, parties, total amount, released amount, progress bar, status, controls: Release / Hold / Refund). (B) Transaction History table (TXN ID, type, contract, party, amount, date, actor). Each control action shows a confirmation modal before committing.

### GET `/api/super-admin/payments/escrow`

Returns all escrow contracts.

**Required role:** Finance or above  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `Held | Pending Release | Released | On Hold | Disputed | Refunded` |
| `flagged` | boolean | `true` returns only flagged/on-hold contracts |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "summary": {
    "total_held_inr": 3060000,
    "pending_release_inr": 18000,
    "flagged_count": 3,
    "total_released_inr": 22000
  },
  "data": [
    {
      "id": "ESC-001",
      "contract_id": "EC-1042",
      "title": "E-commerce React App",
      "employer_name": "TechVision Pvt Ltd",
      "freelancer_name": "Rahul Sharma",
      "total_amount_inr": 145000,
      "released_amount_inr": 45000,
      "status": "Disputed",
      "progress_percent": 65,
      "last_activity_at": "2026-05-05T00:00:00Z",
      "is_flagged": true
    }
  ],
  "total": 6,
  "page": 1,
  "limit": 25
}
```

---

### POST `/api/super-admin/payments/escrow/:id/release`

Releases the remaining escrow amount to the freelancer.

**Required role:** Finance or above  
**Cannot be called on contracts with status `Released` or `Refunded`.**

**Response `200`:**
```json
{
  "contract_id": "ESC-001",
  "status": "Released",
  "released_amount_inr": 145000,
  "transaction_id": "TXN-1042",
  "actioned_by": "ADM-001",
  "actioned_at": "2026-05-17T12:20:00Z"
}
```

**Side effects:**
- Initiates payment transfer to freelancer via payment gateway.
- Creates a `Transaction` record with `type=Released`.
- Writes audit log entry: `category=Payment, severity=Warning`.
- Notifies employer and freelancer.

---

### POST `/api/super-admin/payments/escrow/:id/hold`

Places an escrow contract on manual hold (freezes all disbursement).

**Required role:** Finance or above  
**Cannot be called on contracts already in `On Hold`, `Released`, or `Refunded` status.**

**Response `200`:**
```json
{
  "contract_id": "ESC-002",
  "status": "On Hold",
  "is_flagged": true,
  "actioned_by": "ADM-001",
  "actioned_at": "2026-05-17T12:22:00Z"
}
```

**Side effects:**
- Creates a `Transaction` record with `type=Hold`.
- Writes audit log entry: `category=Payment, severity=Critical`.

---

### POST `/api/super-admin/payments/escrow/:id/refund`

Refunds the full escrow amount back to the employer.

**Required role:** Finance or above  
**Cannot be called on contracts with status `Released` or `Refunded`.**

**Response `200`:**
```json
{
  "contract_id": "ESC-003",
  "status": "Refunded",
  "refunded_amount_inr": 18000,
  "transaction_id": "TXN-1043",
  "actioned_by": "ADM-001",
  "actioned_at": "2026-05-17T12:25:00Z"
}
```

**Side effects:**
- Initiates refund transfer to employer via payment gateway.
- Creates a `Transaction` record with `type=Refunded`.
- Writes audit log entry: `category=Payment, severity=Critical`.
- Notifies employer and freelancer.

---

### GET `/api/super-admin/payments/transactions`

Returns the transaction history log.

**Required role:** Finance or above  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `type` | string | `Funded | Released | Refunded | Hold | Fee` |
| `contract_id` | string | Filter by contract ID |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "TXN-1041",
      "type": "Hold",
      "contract_id": "EC-0991",
      "party_name": "StartupCore",
      "amount_inr": 75000,
      "created_at": "2026-05-04T00:00:00Z",
      "actioned_by": "Admin Rohan"
    }
  ],
  "total": 7,
  "page": 1,
  "limit": 25
}
```

---

## 8. Audit Logs

> Immutable log of all admin actions. Filterable by category, severity, and free-text search. Each entry is expandable for `detail`. Export CSV button. Retention: 365 days.

### GET `/api/super-admin/audit-logs`

Returns paginated, filterable audit log entries.

**Required role:** Super Admin only  
**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `category` | string | `Admin | Payment | Dispute | Settings | User | System` |
| `severity` | string | `Critical | Warning | Info` |
| `search` | string | Substring match on actor, action, or target |
| `from` | ISO date | Start date (inclusive) |
| `to` | ISO date | End date (inclusive) |
| `page` | integer | Default 1 |
| `limit` | integer | Default 50 |

**Response `200`:**
```json
{
  "counts": {
    "critical": 6,
    "warning": 3,
    "info": 3
  },
  "data": [
    {
      "id": "AUD-2001",
      "timestamp": "2026-05-07T11:42:18Z",
      "actor_name": "Super Admin",
      "actor_role": "Super Admin",
      "actor_id": "ADM-001",
      "action": "Viewed audit logs",
      "target": "Audit Logs Module",
      "category": "Admin",
      "severity": "Info",
      "ip_address": "192.168.1.1",
      "detail": null
    }
  ],
  "total": 12,
  "page": 1,
  "limit": 50
}
```

**Notes:**
- Logs are **immutable** — no write, update, or delete endpoints exist for this resource.
- Sorted by `timestamp DESC` always.
- `counts` always reflects the full (unfiltered) dataset for the severity summary cards.

---

### GET `/api/super-admin/audit-logs/export`

Exports audit logs as an encrypted CSV.

**Required role:** Super Admin  
**Query params:** Same filters as GET `/audit-logs` (no pagination — full result set)  
**Response:** `Content-Type: text/csv` with `Content-Disposition: attachment; filename="audit-log-export-{date}.csv"`  
**Notes:** Exports are encrypted at rest. Each export action itself writes an audit log entry.

---

## 9. Shared Data Models

### Admin

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `ADM-NNN` |
| `name` | string | |
| `email` | string | |
| `role` | enum | `Super Admin \| Admin \| Moderator \| Finance` |
| `status` | enum | `Active \| Inactive \| Suspended` |
| `last_login` | ISO datetime | |
| `actions_count` | integer | Total audit log entries authored |
| `created_at` | ISO datetime | |
| `permissions` | string[] | Derived from role |

### Platform User

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `USR-NNN` |
| `name` | string | |
| `email` | string | |
| `type` | enum | `Job Seeker \| Employer` |
| `status` | enum | `Active \| Suspended \| Pending` |
| `location` | string | City, Country |
| `jobs_or_hires` | integer | Completed jobs (seeker) / posted jobs (employer) |
| `total_earnings_inr` | integer | Earned (seeker) / spent (employer) |
| `joined_at` | ISO datetime | |
| `last_active_at` | ISO datetime | |

### Dispute

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `DIS-NNN` |
| `contract_id` | string | `EC-NNNN` |
| `contract_title` | string | |
| `employer` | object | `{ id, name }` |
| `freelancer` | object | `{ id, name }` |
| `amount_inr` | integer | Full escrow amount in contention |
| `raised_at` | ISO datetime | |
| `status` | enum | `Open \| Under Review \| Escalated \| Resolved` |
| `reason` | string | |
| `is_escalated` | boolean | |
| `resolution` | enum\|null | `Release to Freelancer \| Refund to Employer \| Split Payment` |
| `resolved_by` | string\|null | Admin name or "System" |
| `resolved_at` | ISO datetime\|null | |

### EscrowContract

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `ESC-NNN` |
| `contract_id` | string | `EC-NNNN` |
| `title` | string | |
| `employer_name` | string | |
| `freelancer_name` | string | |
| `total_amount_inr` | integer | |
| `released_amount_inr` | integer | |
| `status` | enum | `Held \| Pending Release \| Released \| On Hold \| Disputed \| Refunded` |
| `progress_percent` | integer | 0–100 |
| `last_activity_at` | ISO datetime | |
| `is_flagged` | boolean | |

### Transaction

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `TXN-NNNN` |
| `type` | enum | `Funded \| Released \| Refunded \| Fee \| Hold` |
| `contract_id` | string | |
| `party_name` | string | |
| `amount_inr` | integer | |
| `created_at` | ISO datetime | |
| `actioned_by` | string\|null | Admin name, "System", or `null` |

### AuditLogEntry

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `AUD-NNNN` |
| `timestamp` | ISO datetime | |
| `actor_name` | string | |
| `actor_role` | string | |
| `actor_id` | string | Admin ID or "System" |
| `action` | string | Human-readable action description |
| `target` | string | What was acted upon |
| `category` | enum | `Admin \| Payment \| Dispute \| Settings \| User \| System` |
| `severity` | enum | `Info \| Warning \| Critical` |
| `ip_address` | string | |
| `detail` | string\|null | Extended detail for expandable row |

---

## 10. Global Conventions

### Base URL
```
/api/super-admin/
```
All routes in this document are relative to this base.

### Authentication
All endpoints require `Authorization: Bearer <access_token>` header. Missing token → `401`. Expired token → `401` (client must refresh). Insufficient role → `403`.

### Role Hierarchy (high → low)
`Super Admin > Admin > Finance > Moderator`

Each endpoint lists the minimum role required. A higher role always has access unless the endpoint description specifically restricts it (e.g., only Super Admin can call Settings or Audit Logs).

### Standard Error Response
```json
{
  "error": {
    "code": "INSUFFICIENT_ROLE",
    "message": "This action requires the Finance role or above.",
    "status": 403
  }
}
```

Common `code` values: `UNAUTHORIZED`, `INSUFFICIENT_ROLE`, `NOT_FOUND`, `VALIDATION_ERROR`, `CONFLICT`, `RATE_LIMITED`.

### Pagination
All list endpoints accept `page` (1-indexed) and `limit`. Response always includes `total`, `page`, `limit`.

### Timestamps
All timestamps are ISO 8601 UTC strings: `"2026-05-17T11:42:18Z"`.

### Currency
All monetary values are stored and returned as **integers in paise (INR × 100)** to avoid floating-point errors. Display formatting (₹, lakh, crore) is the frontend's responsibility.  
> Exception: `platform_fee_percent` in Settings is a decimal float.

### Audit Log Auto-Write Requirement
Every mutation endpoint (POST, PUT, PATCH) **must** write an audit log entry server-side. The frontend never calls the audit log endpoint directly — all entries are system-generated. Key actions and their expected severity:

| Action | Category | Severity |
|--------|----------|----------|
| Admin created | Admin | Warning |
| Admin suspended/restored | Admin | Critical |
| User suspended/restored | User | Warning |
| Settings saved | Settings | Critical |
| Feature toggled | Settings | Critical |
| Dispute escalated | Dispute | Critical |
| Dispute resolved | Dispute | Warning |
| Escrow released | Payment | Warning |
| Escrow put on hold | Payment | Critical |
| Escrow refunded | Payment | Critical |
| Admin login | Admin | Info |
| Admin logout | Admin | Info |
| Audit log exported | Admin | Warning |

### Rate Limiting
Sensitive mutation endpoints (login, status changes, escrow actions, settings save) should be rate-limited per admin IP. Suggested: 20 requests/minute per endpoint per IP. Return `429 Too Many Requests` with `Retry-After` header.

### Idempotency
Escrow action endpoints (release, hold, refund) should be idempotent when called with the same contract in the same terminal state — return the current state rather than an error if the action is already applied.
