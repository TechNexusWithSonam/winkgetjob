# Admin Console — Backend API Requirement Document

**Project:** WinkGetJob  
**Module:** Admin Console (`/admin`)  
**Prepared from:** UI analysis of all 6 admin pages + admin-context.tsx  
**Date:** 2026-05-17  
**Distinct from:** Super Admin (`/super-admin`) — see `super-admin-api-requirements.md`

---

## Overview

The Admin Console is a **middle-tier control panel** operated by three roles — `Admin`, `Moderator`, and `Finance`. Unlike Super Admin, admins cannot:
- Change system settings or feature toggles
- Create or manage other admin accounts
- Perform final escrow release / hold / refund
- Access audit logs
- Permanently delete or ban users

Every destructive action (suspend, escalate, flag) either requires **Admin role** specifically, or surfaces a flag for **Super Admin review**. The backend must enforce all of these role boundaries server-side — the frontend's `can()` checks are UI hints only.

---

## Table of Contents

1. [Role & Permission Model](#1-role--permission-model)
2. [Authentication & Session](#2-authentication--session)
3. [Dashboard](#3-dashboard)
4. [Platform Monitoring](#4-platform-monitoring)
5. [User Management](#5-user-management)
6. [Dispute Management](#6-dispute-management)
7. [Payment Verification](#7-payment-verification)
8. [Reports & Logs](#8-reports--logs)
9. [Shared Data Models](#9-shared-data-models)
10. [Global Conventions](#10-global-conventions)

---

## 1. Role & Permission Model

The Admin Console defines **three roles** with granular permission keys. The backend must validate every request against the authenticated admin's role.

### Roles and Their Permissions

| Permission Key | Admin | Moderator | Finance |
|----------------|:-----:|:---------:|:-------:|
| `monitoring` | ✓ | ✓ | ✓ |
| `users.view` | ✓ | ✓ | ✗ |
| `users.flag` | ✓ | ✓ | ✗ |
| `users.manage` | ✓ | ✗ | ✗ |
| `disputes.view` | ✓ | ✓ | ✗ |
| `disputes.manage` | ✓ | ✓ | ✗ |
| `disputes.escalate` | ✓ | ✓ | ✗ |
| `payments.view` | ✓ | ✗ | ✓ |
| `payments.verify` | ✓ | ✗ | ✓ |
| `payments.flag` | ✓ | ✗ | ✓ |
| `reports.view` | ✓ | ✓ | ✓ |
| `reports.generate` | ✓ | ✓ | ✓ |

### Human-readable Role Descriptions

| Role | Access Summary |
|------|----------------|
| **Admin** | Full admin console access: monitoring, user management, dispute resolution, payment verification, all reports |
| **Moderator** | Platform monitoring, user view & flagging, dispute management, operations reports |
| **Finance** | Financial monitoring, payment verification & flagging, financial reports |

### What Each Role Cannot Do

| Role | Restricted From |
|------|----------------|
| Admin | System settings, admin account management, final escrow release/hold, audit log export |
| Moderator | Payment access, user account suspension, financial reports, system settings |
| Finance | User management, dispute management, system settings, content moderation |

---

## 2. Authentication & Session

> The sidebar shows an "Access Scope" progress bar and a colored role indicator. The top bar has a role-switcher (demo only — production uses real JWT role). Sessions are role-specific.

### POST `/api/admin/auth/login`

Authenticates an admin and returns a role-scoped JWT.

**Request body:**
```json
{
  "email": "priya.admin@winkgetjob.com",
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
    "id": "ADM-002",
    "name": "Priya Mehta",
    "email": "priya.admin@winkgetjob.com",
    "role": "Admin",
    "initials": "PM",
    "permissions": [
      "monitoring", "users.view", "users.flag", "users.manage",
      "disputes.view", "disputes.manage", "disputes.escalate",
      "payments.view", "payments.verify", "payments.flag",
      "reports.view", "reports.generate"
    ]
  }
}
```

**Notes:**
- `totp_code` required when Super Admin has enabled `enforce_2fa` in system settings.
- Token lifetime = `session_timeout_minutes` from system settings.
- Login event is recorded in audit log by the auth service (not by this API layer).

---

### POST `/api/admin/auth/logout`

Invalidates the current session.

**Response `200`:** `{ "message": "Session terminated" }`

---

### POST `/api/admin/auth/refresh`

Exchanges a valid refresh token for a new access token.

**Request body:** `{ "refresh_token": "eyJ..." }`
**Response `200`:** Same shape as login (access_token only).

---

### GET `/api/admin/auth/me`

Returns the currently authenticated admin's profile and resolved permissions.

**Response `200`:**
```json
{
  "id": "ADM-002",
  "name": "Priya Mehta",
  "email": "priya.admin@winkgetjob.com",
  "role": "Admin",
  "initials": "PM",
  "status": "Active",
  "permissions": ["monitoring", "users.view", "users.flag", "users.manage", "..."],
  "last_login": "2026-05-17T09:17:00Z"
}
```

---

## 3. Dashboard

> The dashboard shows role-scoped KPI stat cards (only cards for permissions the role has), a "Recent Activity" feed of the logged-in admin's own actions, and "Quick Access" links (locked for unpermitted modules). The page also renders the admin's access scope card listing granted permissions and restricted actions.

### GET `/api/admin/dashboard/stats`

Returns KPI stats visible to the calling admin's role. The backend filters which stats to include based on the admin's permissions.

**Required permission:** `monitoring`

**Response `200`:**
```json
{
  "stats": [
    {
      "id": "total_users",
      "label": "Total Users",
      "value": 24381,
      "change": "+312",
      "change_period": "this week",
      "direction": "up",
      "required_permission": "monitoring"
    },
    {
      "id": "active_jobs",
      "label": "Active Jobs",
      "value": 1847,
      "change": "+89",
      "change_period": "today",
      "direction": "up",
      "required_permission": "monitoring"
    },
    {
      "id": "escrow_held_inr",
      "label": "Escrow Held",
      "value": 42000000,
      "display": "₹4.2 Cr",
      "change": "+₹18L",
      "change_period": "today",
      "direction": "up",
      "required_permission": "payments.view"
    },
    {
      "id": "open_disputes",
      "label": "Open Disputes",
      "value": 7,
      "change": "2 escalated",
      "direction": "down",
      "required_permission": "disputes.view"
    },
    {
      "id": "pending_verification",
      "label": "Pending Verification",
      "value": 14,
      "change": "3 flagged",
      "direction": "down",
      "required_permission": "payments.verify"
    },
    {
      "id": "platform_revenue_inr",
      "label": "Platform Revenue",
      "value": 840000,
      "display": "₹8.4L",
      "change": "+12%",
      "change_period": "MoM",
      "direction": "up",
      "required_permission": "payments.view"
    }
  ]
}
```

**Notes:**
- The backend must only return stats for which the calling admin has the `required_permission`.
- The `display` field is pre-formatted for INR (frontend may override). Raw values are always integers.

---

### GET `/api/admin/dashboard/activity`

Returns the logged-in admin's own recent activity (actions they personally performed), within their permission scope.

**Required permission:** `monitoring`

**Query params:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `limit` | integer | 5 | Max entries (1–20) |

**Response `200`:**
```json
{
  "items": [
    {
      "timestamp": "2026-05-17T09:00:00Z",
      "relative_time": "2h ago",
      "action": "Verified payment transaction",
      "reference_id": "EC-1039",
      "type": "payment"
    },
    {
      "timestamp": "2026-05-17T08:00:00Z",
      "relative_time": "3h ago",
      "action": "Flagged suspicious transaction",
      "reference_id": "TXN-1044",
      "type": "flag"
    }
  ]
}
```

**`type` enum:** `payment | flag | dispute | user | report`

---

## 4. Platform Monitoring

> All three roles see this page but with different sections visible. All roles: system health panel. Admin + Finance: transaction metrics (Transactions Today, Avg Transaction, Failed Payments, Flagged Today). Admin + Moderator: live user activity feed, job postings by category chart, user registration trend (7 days, freelancers vs employers). Finance-only: locked from user activity and job data. Moderator-only: locked from transaction metrics.

### GET `/api/admin/monitoring/health`

Returns live system service health. All roles see this.

**Required permission:** `monitoring`

**Response `200`:**
```json
{
  "services": [
    { "name": "API Gateway",        "status": "operational", "latency_ms": 42,  "uptime_percent": 99.97 },
    { "name": "Escrow Engine",      "status": "operational", "latency_ms": 18,  "uptime_percent": 99.99 },
    { "name": "Auth Service",       "status": "operational", "latency_ms": 11,  "uptime_percent": 100.0 },
    { "name": "Notification Queue", "status": "degraded",    "latency_ms": 340, "uptime_percent": 98.4  },
    { "name": "File Storage",       "status": "operational", "latency_ms": 62,  "uptime_percent": 99.95 },
    { "name": "Search Index",       "status": "operational", "latency_ms": 28,  "uptime_percent": 99.91 }
  ],
  "operational_count": 5,
  "total_count": 6,
  "checked_at": "2026-05-17T11:42:00Z"
}
```

**`status` enum:** `operational | degraded | outage`

---

### GET `/api/admin/monitoring/transactions`

Returns financial transaction metrics for today. Visible to Admin and Finance roles only.

**Required permission:** `payments.view`  
**Returns `403`** for Moderator role.

**Response `200`:**
```json
{
  "today": {
    "total_amount_inr": 2240000,
    "display": "₹22.4L",
    "transaction_count": 47,
    "avg_transaction_inr": 47660,
    "failed_count": 3,
    "failed_rate_percent": 0.9,
    "flagged_count": 2
  },
  "as_of": "2026-05-17T11:30:00Z"
}
```

---

### GET `/api/admin/monitoring/user-activity`

Returns live user event feed. Visible to Admin and Moderator roles only.

**Required permission:** `users.view`  
**Returns `403`** for Finance role.

**Query params:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `limit` | integer | 20 | Max events to return (1–50) |

**Response `200`:**
```json
{
  "events": [
    {
      "timestamp": "2026-05-17T11:42:00Z",
      "time_display": "11:42 AM",
      "user_name": "Riya Kapoor",
      "event": "Registered as Freelancer",
      "type": "register"
    },
    {
      "timestamp": "2026-05-17T11:38:00Z",
      "time_display": "11:38 AM",
      "user_name": "TechBridge Ltd",
      "event": "Posted new job: React Developer",
      "type": "job"
    }
  ]
}
```

**`type` enum:** `register | job | proposal | payment | security | milestone | review`

---

### GET `/api/admin/monitoring/jobs-by-category`

Returns active job posting counts by skill category. Visible to Admin and Moderator roles only.

**Required permission:** `users.view`  
**Returns `403`** for Finance role.

**Response `200`:**
```json
{
  "categories": [
    { "name": "React / Frontend",              "active_count": 312, "relative_percent": 85 },
    { "name": "Node.js / Backend",             "active_count": 214, "relative_percent": 58 },
    { "name": "Mobile (Flutter/React Native)", "active_count": 178, "relative_percent": 48 },
    { "name": "Data / ML",                     "active_count": 134, "relative_percent": 36 },
    { "name": "Design / UI-UX",               "active_count": 98,  "relative_percent": 27 },
    { "name": "DevOps / Cloud",               "active_count": 76,  "relative_percent": 21 }
  ],
  "period": "this_week",
  "as_of": "2026-05-17T11:42:00Z"
}
```

**Notes:** `relative_percent` is relative to the top category (always 100), not absolute.

---

### GET `/api/admin/monitoring/registrations`

Returns daily registration counts (freelancers vs employers) for the last 7 days. Visible to Admin and Moderator roles only.

**Required permission:** `users.view`  
**Returns `403`** for Finance role.

**Response `200`:**
```json
{
  "days": [
    { "day": "Mon", "date": "2026-05-11", "freelancers": 42, "employers": 18 },
    { "day": "Tue", "date": "2026-05-12", "freelancers": 58, "employers": 24 },
    { "day": "Wed", "date": "2026-05-13", "freelancers": 35, "employers": 12 },
    { "day": "Thu", "date": "2026-05-14", "freelancers": 71, "employers": 31 },
    { "day": "Fri", "date": "2026-05-15", "freelancers": 64, "employers": 28 },
    { "day": "Sat", "date": "2026-05-16", "freelancers": 29, "employers": 9  },
    { "day": "Sun", "date": "2026-05-17", "freelancers": 47, "employers": 19 }
  ]
}
```

---

## 5. User Management

> Accessible to Admin and Moderator roles. Finance is blocked entirely. Table shows all platform users (freelancers + employers) with: name/email, role badge, status badge + flag reason inline, joined date, last active, activity (proposals/jobs count + INR total). Three actions: View (all roles), Flag/Unflag (Admin + Moderator), Suspend (Admin only). Summary cards: total users, flagged, suspended, pending.

### GET `/api/admin/users`

Returns paginated list of all platform users.

**Required permission:** `users.view`  
**Returns `403`** for Finance role.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `role` | string | `Freelancer \| Employer` |
| `status` | string | `Active \| Flagged \| Suspended \| Pending` |
| `search` | string | Name, email, or user ID substring match |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "summary": {
    "total": 10,
    "flagged": 2,
    "suspended": 1,
    "pending_verification": 1
  },
  "data": [
    {
      "id": "USR-1001",
      "name": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "role": "Freelancer",
      "status": "Active",
      "joined_at": "2025-01-01T00:00:00Z",
      "last_active_at": "2026-05-17T09:00:00Z",
      "jobs_or_proposals": 14,
      "total_spent_or_earned_inr": 285000,
      "flag_reason": null
    },
    {
      "id": "USR-1004",
      "name": "StartupCore",
      "email": "ops@startupcore.io",
      "role": "Employer",
      "status": "Flagged",
      "joined_at": "2025-04-01T00:00:00Z",
      "last_active_at": "2026-05-14T00:00:00Z",
      "jobs_or_proposals": 3,
      "total_spent_or_earned_inr": 95000,
      "flag_reason": "Dispute DIS-306 — delayed payment release"
    }
  ],
  "total": 10,
  "page": 1,
  "limit": 25
}
```

**Notes:**
- For Freelancers: `jobs_or_proposals` = proposals submitted; `total_spent_or_earned_inr` = total earned.
- For Employers: `jobs_or_proposals` = jobs posted; `total_spent_or_earned_inr` = total spent.

---

### GET `/api/admin/users/:id`

Returns full detail for a single user (used by the "View" modal).

**Required permission:** `users.view`

**Response `200`:**
```json
{
  "id": "USR-1004",
  "name": "StartupCore",
  "email": "ops@startupcore.io",
  "role": "Employer",
  "status": "Flagged",
  "joined_at": "2025-04-01T00:00:00Z",
  "last_active_at": "2026-05-14T00:00:00Z",
  "jobs_or_proposals": 3,
  "total_spent_or_earned_inr": 95000,
  "flag_reason": "Dispute DIS-306 — delayed payment release"
}
```

---

### POST `/api/admin/users/:id/flag`

Flags a user account with a required reason. Available to Admin and Moderator roles.

**Required permission:** `users.flag`  
**Only callable when user `status` is `Active`.**

**Request body:**
```json
{
  "reason": "Dispute DIS-306 — delayed payment release"
}
```

**Validation:** `reason` must be non-empty (min 10 characters).

**Response `200`:**
```json
{
  "id": "USR-1004",
  "status": "Flagged",
  "flag_reason": "Dispute DIS-306 — delayed payment release",
  "flagged_by": "ADM-003",
  "flagged_at": "2026-05-17T11:00:00Z"
}
```

**Side effects:**
- Sends an internal alert to Super Admin (the flag is surfaced for their review).
- The user remains able to log in while flagged (suspension is a separate action).

---

### DELETE `/api/admin/users/:id/flag`

Removes the flag from a user account (unflag). Available to Admin and Moderator roles.

**Required permission:** `users.flag`  
**Only callable when user `status` is `Flagged`.**

**Response `200`:**
```json
{
  "id": "USR-1004",
  "status": "Active",
  "flag_reason": null,
  "unflagged_by": "ADM-003",
  "unflagged_at": "2026-05-17T11:05:00Z"
}
```

---

### POST `/api/admin/users/:id/suspend`

Suspends a user account. Admin role only. Moderator cannot suspend — the UI shows a locked icon.

**Required permission:** `users.manage`  
**Returns `403`** for Moderator and Finance roles.  
**Cannot be called on a user already in `Suspended` status.**

**Request body:** _(no body required — the action is clear from the endpoint)_

**Response `200`:**
```json
{
  "id": "USR-1008",
  "status": "Suspended",
  "suspended_by": "ADM-002",
  "suspended_at": "2026-05-17T11:10:00Z"
}
```

**Side effects:**
- Immediately blocks the user from logging in.
- Note: **Reinstatement and permanent ban are Super Admin actions**. This endpoint does not expose a "restore" action — that must go through `/api/super-admin/users/:id/status`.

---

## 6. Dispute Management

> Accessible to Admin and Moderator roles. Finance is blocked entirely. Table shows disputes (id, contract, parties, amount, raised date, status badge, notes count). Right-side detail drawer shows: parties, escrow amount, dispute reason, admin notes list, "Add Note" textarea + Save Note button, "Mark Under Review" button, and "Escalate to Super Admin" button. Final resolution (release/refund/split) is explicitly locked — Super Admin only.

### GET `/api/admin/disputes`

Returns paginated list of disputes within the admin's scope.

**Required permission:** `disputes.view`  
**Returns `403`** for Finance role.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `Open \| Under Review \| Escalated \| Resolved` |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "counts": {
    "open": 2,
    "under_review": 1,
    "escalated": 2,
    "resolved": 0
  },
  "data": [
    {
      "id": "DIS-307",
      "contract_id": "EC-1042",
      "contract_title": "E-commerce React App",
      "employer_name": "TechVision Pvt Ltd",
      "freelancer_name": "Rahul Sharma",
      "amount_inr": 145000,
      "raised_at": "2026-05-05T00:00:00Z",
      "status": "Escalated",
      "is_escalated": true,
      "admin_notes_count": 1
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 25
}
```

---

### GET `/api/admin/disputes/:id`

Returns full detail for a single dispute including admin notes. Used by the detail drawer.

**Required permission:** `disputes.view`

**Response `200`:**
```json
{
  "id": "DIS-307",
  "contract_id": "EC-1042",
  "contract_title": "E-commerce React App",
  "employer": { "name": "TechVision Pvt Ltd", "id": "USR-1002" },
  "freelancer": { "name": "Rahul Sharma",      "id": "USR-1001" },
  "amount_inr": 145000,
  "raised_at": "2026-05-05T00:00:00Z",
  "status": "Escalated",
  "reason": "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.",
  "is_escalated": true,
  "admin_notes": [
    {
      "id": "NOTE-001",
      "text": "Contacted both parties on 5 May — awaiting freelancer's response",
      "author_name": "Admin Priya",
      "author_id": "ADM-002",
      "created_at": "2026-05-05T14:30:00Z"
    }
  ]
}
```

---

### POST `/api/admin/disputes/:id/notes`

Adds an admin note to a dispute. The note is visible in the drawer and retained in the dispute record.

**Required permission:** `disputes.manage`  
**Can be called on disputes in any non-Resolved status.**

**Request body:**
```json
{
  "text": "Contacted both parties — awaiting freelancer's response by EOD."
}
```

**Validation:** `text` must be non-empty (min 5 characters).

**Response `201`:**
```json
{
  "id": "NOTE-002",
  "dispute_id": "DIS-307",
  "text": "Contacted both parties — awaiting freelancer's response by EOD.",
  "author_name": "Admin Priya",
  "author_id": "ADM-002",
  "created_at": "2026-05-17T11:30:00Z"
}
```

---

### PATCH `/api/admin/disputes/:id/status`

Moves a dispute to "Under Review" status (admin has begun investigation). Cannot resolve — resolution is Super Admin only.

**Required permission:** `disputes.manage`  
**Only callable when dispute `status` is `Open`.**

**Request body:**
```json
{ "status": "Under Review" }
```

**Allowed target statuses:** `Under Review` only. Attempting to set `Resolved` returns `403`.

**Response `200`:**
```json
{
  "id": "DIS-306",
  "status": "Under Review",
  "updated_by": "ADM-002",
  "updated_at": "2026-05-17T11:35:00Z"
}
```

---

### POST `/api/admin/disputes/:id/escalate`

Escalates a dispute to Super Admin for final resolution. Can be called by Admin or Moderator.

**Required permission:** `disputes.escalate`  
**Cannot be called on a dispute that is already `Escalated` or `Resolved`.**

**Response `200`:**
```json
{
  "id": "DIS-305",
  "status": "Escalated",
  "is_escalated": true,
  "escalated_by": "ADM-003",
  "escalated_at": "2026-05-17T11:40:00Z"
}
```

**Side effects:**
- Sends an alert notification to all Super Admins.
- The dispute appears highlighted in the Super Admin disputes queue.

---

## 7. Payment Verification

> Accessible to Admin and Finance roles. Moderator is blocked entirely. Table shows transactions (TXN ID, type badge, contract/employer, amount, gateway, date, status badge + flag note inline). Three inline actions: View (all permitted roles), Verify (Admin + Finance, only on Pending Verification status), Flag (Admin + Finance, on Pending or Verified status). Summary cards: Pending Verification count + INR total, Flagged/Suspicious count, Verified/Completed count.

### GET `/api/admin/payments/transactions`

Returns paginated list of transactions requiring admin attention.

**Required permission:** `payments.view`  
**Returns `403`** for Moderator role.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `Pending Verification \| Verified \| Flagged \| Suspicious \| Processing \| Completed` |
| `type` | string | `Funded \| Milestone Release \| Fee \| Refund` |
| `page` | integer | Default 1 |
| `limit` | integer | Default 25 |

**Response `200`:**
```json
{
  "summary": {
    "pending_count": 2,
    "pending_amount_inr": 225000,
    "flagged_or_suspicious_count": 3,
    "verified_or_completed_count": 4
  },
  "data": [
    {
      "id": "TXN-1049",
      "contract_id": "EC-1048",
      "type": "Funded",
      "employer_name": "TechBridge Ltd",
      "freelancer_name": null,
      "amount_inr": 180000,
      "gateway": "Razorpay",
      "created_at": "2026-05-07T11:30:00Z",
      "status": "Pending Verification",
      "flag_note": null
    },
    {
      "id": "TXN-1046",
      "contract_id": "EC-1011",
      "type": "Funded",
      "employer_name": "MediaPro",
      "freelancer_name": null,
      "amount_inr": 420000,
      "gateway": "Card",
      "created_at": "2026-05-06T14:55:00Z",
      "status": "Suspicious",
      "flag_note": "Unusually large single transaction from new employer account. Card registered < 24hr ago."
    }
  ],
  "total": 9,
  "page": 1,
  "limit": 25
}
```

---

### GET `/api/admin/payments/transactions/:id`

Returns full detail for a single transaction. Used by the "View" modal.

**Required permission:** `payments.view`

**Response `200`:**
```json
{
  "id": "TXN-1049",
  "contract_id": "EC-1048",
  "type": "Funded",
  "employer_name": "TechBridge Ltd",
  "employer_id": "USR-1002",
  "freelancer_name": null,
  "freelancer_id": null,
  "amount_inr": 180000,
  "gateway": "Razorpay",
  "created_at": "2026-05-07T11:30:00Z",
  "status": "Pending Verification",
  "flag_note": null
}
```

---

### POST `/api/admin/payments/transactions/:id/verify`

Marks a transaction as verified (cleared for processing). Admin and Finance roles only.

**Required permission:** `payments.verify`  
**Only callable when transaction `status` is `Pending Verification`.**

**Response `200`:**
```json
{
  "id": "TXN-1049",
  "status": "Verified",
  "verified_by": "ADM-004",
  "verified_at": "2026-05-17T11:45:00Z"
}
```

**Side effects:**
- Does not release escrow — that remains a Super Admin action.
- Moves the transaction out of the pending queue.

---

### POST `/api/admin/payments/transactions/:id/flag`

Flags a transaction as suspicious or problematic with a required reason. Admin and Finance roles only.

**Required permission:** `payments.flag`  
**Callable when status is `Pending Verification` or `Verified`.**

**Request body:**
```json
{
  "note": "Unusually large single transaction from new employer account. Card registered < 24hr ago."
}
```

**Validation:** `note` must be non-empty (min 10 characters).

**Response `200`:**
```json
{
  "id": "TXN-1046",
  "status": "Flagged",
  "flag_note": "Unusually large single transaction from new employer account. Card registered < 24hr ago.",
  "flagged_by": "ADM-004",
  "flagged_at": "2026-05-17T11:50:00Z"
}
```

**Side effects:**
- Sends an alert to Super Admins — flagged transactions surface in the Super Admin Payment Control view.
- The transaction escrow is not automatically frozen; Super Admin must explicitly put it on Hold.

---

## 8. Reports & Logs

> All three roles access this page, but the report catalog is scoped per role. Two panels: (left) permitted and restricted report catalog, (right) rendered report table + "Recent Reports" history. Each report is generated on demand and shows a loading state. Export CSV button appears when a report is rendered.

### GET `/api/admin/reports/catalog`

Returns the list of available and restricted reports for the calling admin's role.

**Required permission:** `reports.view`

**Response `200`:**
```json
{
  "available": [
    {
      "id": "user_growth",
      "label": "User Growth",
      "description": "New registrations, role distribution, and churn over time",
      "category": "Platform"
    },
    {
      "id": "dispute_summary",
      "label": "Dispute Summary",
      "description": "Dispute trends, resolution times, escalation rates by category",
      "category": "Operations"
    }
  ],
  "restricted": [
    {
      "id": "financial_revenue",
      "label": "Financial Revenue",
      "description": "Platform fee revenue, breakdowns by tier, and projections",
      "category": "Finance",
      "reason": "Finance role required"
    }
  ]
}
```

**Report IDs, their labels, and role restrictions:**

| Report ID | Label | Roles |
|-----------|-------|-------|
| `user_growth` | User Growth | Admin, Moderator |
| `job_activity` | Job Activity | Admin, Moderator |
| `dispute_summary` | Dispute Summary | Admin, Moderator |
| `transaction_overview` | Transaction Overview | Admin, Finance |
| `financial_revenue` | Financial Revenue | Finance only |
| `escrow_status` | Escrow Status | Admin, Finance |
| `moderation_activity` | Moderation Activity | Admin, Moderator |
| `content_flags` | Content Flags | Moderator only |

---

### POST `/api/admin/reports/generate`

Generates a report. Returns data scoped to the calling admin's role. If the report is not permitted for this role, returns `403`.

**Required permission:** `reports.generate`

**Request body:**
```json
{
  "report_id": "user_growth",
  "filters": {
    "from": "2026-04-01",
    "to": "2026-05-07"
  }
}
```

**`filters` fields** (all optional, report-specific):
| Field | Type | Applies to |
|-------|------|-----------|
| `from` | ISO date | All reports |
| `to` | ISO date | All reports |
| `period` | string | `week \| month \| quarter` — aggregate by this |

**Response `200`:**
```json
{
  "report_id": "user_growth",
  "label": "User Growth",
  "category": "Platform",
  "generated_at": "2026-05-17T12:00:00Z",
  "generated_by": "ADM-002",
  "role_scope": "Admin",
  "headers": ["Week", "Freelancers", "Employers", "Total", "Growth"],
  "rows": [
    ["W14 (Apr 1–7)", "218", "89", "307", "+8.2%"],
    ["W15 (Apr 8–14)", "241", "102", "343", "+11.7%"],
    ["W16 (Apr 15–21)", "197", "78", "275", "-19.8%"],
    ["W17 (Apr 22–28)", "263", "115", "378", "+37.5%"],
    ["W18 (Apr 29–May 5)", "312", "131", "443", "+17.2%"]
  ],
  "row_count": 5
}
```

**Report-specific response schemas:**

**`user_growth`** — headers: `Week, Freelancers, Employers, Total, Growth %`

**`job_activity`** — headers: `Category, Posted, Applications, Filled, Fill Rate`

**`dispute_summary`** — headers: `Month, Opened, Resolved, Escalated, Avg Days`

**`transaction_overview`** — headers: `Month, Funded (₹), Released (₹), Refunded (₹), Net`

**`financial_revenue`** — headers: `Month, Fee Revenue (₹), Starter Subs, Pro Subs, Enterprise`

**`escrow_status`** — headers: `Status, Contracts, Amount (₹), Avg Age, Action Required`

**`moderation_activity`** — headers: `Admin, Role, Disputes Handled, Flags Raised, Notes Added`

**`content_flags`** — headers: `Flag Type, Count, Resolved, Pending, Escalated`

---

### GET `/api/admin/reports/recent`

Returns the list of recently generated reports (across all admins, within the caller's permitted scope).

**Required permission:** `reports.view`

**Query params:**
| Param | Type | Default |
|-------|------|---------|
| `limit` | integer | 10 |

**Response `200`:**
```json
{
  "items": [
    {
      "report_id": "dispute_summary",
      "label": "Dispute Summary",
      "generated_by_name": "Karan Kapoor",
      "generated_by_role": "Moderator",
      "generated_at": "2026-05-06T00:00:00Z"
    },
    {
      "report_id": "transaction_overview",
      "label": "Transaction Overview",
      "generated_by_name": "Rohan Verma",
      "generated_by_role": "Finance",
      "generated_at": "2026-05-05T00:00:00Z"
    }
  ]
}
```

**Notes:** Only returns reports the calling admin's role is permitted to view (no cross-role data leakage). A Finance admin cannot see reports generated by Moderators for Moderator-only reports.

---

### GET `/api/admin/reports/export`

Exports a previously generated report as CSV.

**Required permission:** `reports.generate`

**Query params:**
| Param | Type | Required |
|-------|------|----------|
| `report_id` | string | Yes |
| `from` | ISO date | No |
| `to` | ISO date | No |

**Response:** `Content-Type: text/csv` with `Content-Disposition: attachment; filename="{report_id}-{date}.csv"`

**Returns `403`** if the report type is not permitted for the calling role.

---

## 9. Shared Data Models

### Admin (caller)

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `ADM-NNN` |
| `name` | string | |
| `email` | string | |
| `role` | enum | `Admin \| Moderator \| Finance` |
| `initials` | string | 2-character display initials |
| `status` | enum | `Active \| Suspended` |
| `permissions` | string[] | Resolved permission keys for the role |
| `last_login` | ISO datetime | |

### Platform User (as seen by admin)

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `USR-NNN` |
| `name` | string | |
| `email` | string | |
| `role` | enum | `Freelancer \| Employer` |
| `status` | enum | `Active \| Flagged \| Suspended \| Pending` |
| `joined_at` | ISO datetime | |
| `last_active_at` | ISO datetime | |
| `jobs_or_proposals` | integer | Context-dependent |
| `total_spent_or_earned_inr` | integer | Context-dependent |
| `flag_reason` | string\|null | Set when `status=Flagged` |

### Dispute (as seen by admin)

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `DIS-NNN` |
| `contract_id` | string | |
| `contract_title` | string | |
| `employer` | object | `{ id, name }` |
| `freelancer` | object | `{ id, name }` |
| `amount_inr` | integer | Escrow in contention |
| `raised_at` | ISO datetime | |
| `status` | enum | `Open \| Under Review \| Escalated \| Resolved` |
| `reason` | string | |
| `is_escalated` | boolean | |
| `admin_notes` | AdminNote[] | See below |

### AdminNote

| Field | Type |
|-------|------|
| `id` | string |
| `dispute_id` | string |
| `text` | string |
| `author_name` | string |
| `author_id` | string |
| `created_at` | ISO datetime |

### Transaction (as seen by admin)

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | `TXN-NNNN` |
| `contract_id` | string | |
| `type` | enum | `Funded \| Milestone Release \| Fee \| Refund` |
| `employer_name` | string | |
| `employer_id` | string | |
| `freelancer_name` | string\|null | Null for fund/fee type |
| `freelancer_id` | string\|null | |
| `amount_inr` | integer | |
| `gateway` | string | `Razorpay \| NEFT \| UPI \| IMPS \| Card \| Internal` |
| `created_at` | ISO datetime | |
| `status` | enum | `Pending Verification \| Verified \| Flagged \| Suspicious \| Processing \| Completed` |
| `flag_note` | string\|null | Set when `status=Flagged` or `status=Suspicious` |

### Report

| Field | Type |
|-------|------|
| `report_id` | string |
| `label` | string |
| `category` | string |
| `generated_at` | ISO datetime |
| `generated_by` | string (admin ID) |
| `role_scope` | string (admin role) |
| `headers` | string[] |
| `rows` | string[][] |

---

## 10. Global Conventions

### Base URL
```
/api/admin/
```
All routes are relative to this base. Kept separate from `/api/super-admin/` to enforce RBAC at the routing level.

### Authentication
All endpoints require `Authorization: Bearer <access_token>`. Token must have been issued by `/api/admin/auth/login`. A Super Admin token does NOT authenticate against `/api/admin/` endpoints (separate auth flows — different token issuers or audiences).

### Permission Enforcement — Server-side Rules

Permissions are checked **server-side** in this order:
1. Is the token valid and not expired? (else `401`)
2. Does the role have the required base permission? (else `403`)
3. Does the specific action require a stricter permission? (else `403`)

Example chain for `POST /admin/users/:id/suspend`:
- Token valid → ✓
- Role has `users.view` → ✓ (can see the page)
- Role has `users.manage` → **required** — Moderator returns `403` here

### Standard Error Response
```json
{
  "error": {
    "code": "INSUFFICIENT_PERMISSION",
    "message": "This action requires the users.manage permission (Admin role only).",
    "required_permission": "users.manage",
    "status": 403
  }
}
```

Common `code` values: `UNAUTHORIZED`, `INSUFFICIENT_PERMISSION`, `NOT_FOUND`, `VALIDATION_ERROR`, `CONFLICT`, `RATE_LIMITED`, `INVALID_STATUS_TRANSITION`.

### Status Transition Rules

The backend must enforce valid status transitions and reject illegal ones:

**User status** (admin-accessible transitions):
- `Active → Flagged` (via flag endpoint)
- `Flagged → Active` (via unflag endpoint)
- `Active → Suspended` (Admin only, via suspend endpoint)
- `Suspended → Active` — **NOT allowed via admin API** (Super Admin only)

**Dispute status** (admin-accessible transitions):
- `Open → Under Review` (via PATCH status)
- `Open → Escalated` (via escalate endpoint)
- `Under Review → Escalated` (via escalate endpoint)
- `Any → Resolved` — **NOT allowed via admin API** (Super Admin only)

**Transaction status** (admin-accessible transitions):
- `Pending Verification → Verified` (via verify endpoint)
- `Pending Verification → Flagged` (via flag endpoint)
- `Verified → Flagged` (via flag endpoint)
- `Released / Refunded / Completed` — **immutable, no admin transitions**

### Pagination
All list endpoints accept `page` (1-indexed) and `limit`. Response always includes `total`, `page`, `limit`.

### Timestamps
All timestamps are ISO 8601 UTC: `"2026-05-17T11:42:18Z"`.

### Currency
All monetary values stored and returned as **integers in paise** (INR × 100). `display` fields are optional pre-formatted strings.

### Admin Scope Isolation
The `/api/admin/` layer intentionally does not expose:
- System settings (`/api/super-admin/settings`)
- Admin account management (`/api/super-admin/admins`)
- Final escrow control (`/api/super-admin/payments/escrow/:id/release|hold|refund`)
- Audit log (`/api/super-admin/audit-logs`)
- Dispute resolution (`/api/super-admin/disputes/:id/resolve`)

Any attempt to call those endpoints from an admin token returns `403`.

### Relationship to Super Admin Module
The two API namespaces share the same underlying data entities but apply different authorization scopes:

| Action | Admin API | Super Admin API |
|--------|-----------|-----------------|
| Flag a user | `/admin/users/:id/flag` ✓ | — |
| Suspend a user | `/admin/users/:id/suspend` (Admin role only) | `/super-admin/users/:id/status` |
| Restore a user | ✗ | `/super-admin/users/:id/status` |
| Add dispute note | `/admin/disputes/:id/notes` ✓ | — |
| Mark Under Review | `/admin/disputes/:id/status` ✓ | — |
| Escalate dispute | `/admin/disputes/:id/escalate` ✓ | `/super-admin/disputes/:id/escalate` |
| Resolve dispute | ✗ | `/super-admin/disputes/:id/resolve` ✓ |
| Verify transaction | `/admin/payments/transactions/:id/verify` ✓ | — |
| Flag transaction | `/admin/payments/transactions/:id/flag` ✓ | — |
| Release escrow | ✗ | `/super-admin/payments/escrow/:id/release` ✓ |
