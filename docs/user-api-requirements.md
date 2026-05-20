# User (Freelancer) Portal — Backend API Requirement Document

**Portal:** `/dashboard`  
**Base URL:** `/api/user`  
**Auth:** Bearer JWT (freelancer session)  
**Currency:** All monetary values in paise (INR × 100); display layer divides by 100  
**Timestamps:** ISO 8601 UTC  
**Pagination:** `{ data: [...], page: number, limit: number, total: number }`  
**Error format:** `{ error: { code: string, message: string, status: number } }`

---

## Global Conventions

| Header | Value |
|--------|-------|
| `Authorization` | `Bearer <jwt>` |
| `Content-Type` | `application/json` |

Rate limit: 120 req/min per user. Errors use HTTP status codes 400, 401, 403, 404, 409, 422, 429.

---

## Module 1 — Authentication

### 1.1 Login
```
POST /api/user/auth/login
```
**Request:**
```json
{
  "email": "string",
  "password": "string"
}
```
**Response 200:**
```json
{
  "token": "string",
  "refreshToken": "string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "avatarUrl": "string|null",
    "title": "string",
    "isVerified": true
  }
}
```
**Errors:** 401 invalid credentials, 403 account suspended.

---

### 1.2 Logout
```
POST /api/user/auth/logout
```
Invalidates server-side session. Returns 204.

---

### 1.3 Refresh Token
```
POST /api/user/auth/refresh
```
**Request:** `{ "refreshToken": "string" }`  
**Response 200:** `{ "token": "string" }`

---

### 1.4 Change Password
```
POST /api/user/auth/change-password
```
**Request:**
```json
{
  "currentPassword": "string",
  "newPassword": "string"
}
```
**Errors:** 422 password mismatch, 401 wrong current password.

---

## Module 2 — Dashboard (Overview)

### 2.1 Get Dashboard Summary
```
GET /api/user/dashboard
```
**Response 200:**
```json
{
  "stats": {
    "activeJobs": 3,
    "totalEarnings": 12450000,
    "pendingProposals": 7,
    "completedJobs": 42
  },
  "activeJobs": [
    {
      "id": "string",
      "title": "string",
      "clientName": "string",
      "category": "string",
      "budget": 250000,
      "budgetType": "Fixed|Hourly|Weekly|Monthly",
      "deadline": "2026-05-15",
      "progressPercent": 65,
      "milestoneDone": 2,
      "milestoneTotal": 4,
      "daysLeft": 7
    }
  ],
  "recentProposals": [
    {
      "id": "string",
      "jobTitle": "string",
      "clientName": "string",
      "bidAmount": 80000,
      "status": "pending|accepted|rejected|withdrawn",
      "submittedAt": "2026-05-10T10:00:00Z"
    }
  ],
  "earningsChart": [
    { "period": "Sep 2025", "amount": 800000 }
  ],
  "navBadges": {
    "myJobs": 3,
    "proposals": 7,
    "reviews": 3,
    "workTracking": 1,
    "messages": 5
  }
}
```

---

## Module 3 — My Jobs

### 3.1 List Jobs
```
GET /api/user/jobs?status=active|completed|cancelled&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "title": "string",
      "clientId": "string",
      "clientName": "string",
      "category": "string",
      "budget": 250000,
      "budgetType": "Fixed|Hourly|Weekly|Monthly",
      "deadline": "2026-05-15",
      "progressPercent": 65,
      "milestoneDone": 2,
      "milestoneTotal": 4,
      "daysLeft": 7,
      "status": "active|completed|cancelled",
      "canLeaveReview": false
    }
  ],
  "page": 1, "limit": 20, "total": 3,
  "counts": { "active": 3, "completed": 42, "cancelled": 0 }
}
```

---

### 3.2 Get Job Detail
```
GET /api/user/jobs/:jobId
```
**Response 200:**
```json
{
  "id": "string",
  "title": "string",
  "clientId": "string",
  "clientName": "string",
  "description": "string",
  "category": "string",
  "budget": 250000,
  "budgetType": "string",
  "deadline": "2026-05-15",
  "progressPercent": 65,
  "milestones": [
    {
      "id": "string",
      "title": "string",
      "dueDate": "2026-04-20",
      "status": "done|current|pending",
      "amount": 50000
    }
  ],
  "status": "active|completed|cancelled",
  "escrowId": "string",
  "escrowAmount": 250000,
  "escrowStatus": "held|pending_release|released"
}
```

---

### 3.3 Submit Work
```
POST /api/user/jobs/:jobId/submit
```
**Request:**
```json
{
  "message": "string",
  "deliverables": ["string"],
  "milestoneId": "string|null"
}
```
**Response 200:** `{ "submissionId": "string", "submittedAt": "ISO8601" }`  
**Side effects:** Notifies employer; changes job status to `work_submitted`; triggers escrow release request.

---

## Module 4 — Proposals

### 4.1 List Proposals
```
GET /api/user/proposals?status=pending|accepted|rejected|withdrawn&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "jobId": "string",
      "jobTitle": "string",
      "clientId": "string",
      "clientName": "string",
      "jobBudget": 250000,
      "jobBudgetType": "Fixed|Hourly",
      "bidAmount": 80000,
      "competingBids": 12,
      "coverLetter": "string",
      "status": "pending|accepted|rejected|withdrawn",
      "submittedAt": "2026-05-10T10:00:00Z"
    }
  ],
  "page": 1, "limit": 20, "total": 7,
  "counts": { "pending": 4, "accepted": 2, "rejected": 1, "withdrawn": 0 }
}
```

---

### 4.2 Submit Proposal
```
POST /api/user/proposals
```
**Request:**
```json
{
  "jobId": "string",
  "bidAmount": 80000,
  "coverLetter": "string",
  "estimatedDays": 14
}
```
**Response 201:** `{ "proposalId": "string", "status": "pending" }`  
**Errors:** 409 already submitted for this job, 422 job closed.

---

### 4.3 Withdraw Proposal
```
DELETE /api/user/proposals/:proposalId
```
**Constraint:** Only allowed when `status === "pending"`.  
**Response 200:** `{ "status": "withdrawn" }`

---

## Module 5 — Earnings

### 5.1 Get Earnings Summary
```
GET /api/user/earnings?period=week|month|year
```
**Response 200:**
```json
{
  "summary": {
    "totalEarned": 12450000,
    "thisMonth": 1800000,
    "availableBalance": 1240000,
    "inEscrow": 4500000
  },
  "chart": [
    { "period": "Dec 2025", "amount": 320000 }
  ]
}
```

---

### 5.2 List Transactions
```
GET /api/user/earnings/transactions?type=credit|withdrawal|fee&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "ref": "TXN-001",
      "description": "string",
      "amount": 500000,
      "type": "credit|withdrawal|fee",
      "date": "2026-04-28T00:00:00Z"
    }
  ],
  "page": 1, "limit": 20, "total": 8
}
```
Transaction type rules:
- `credit` — payment released from escrow to freelancer
- `withdrawal` — freelancer-initiated bank withdrawal
- `fee` — platform fee deducted

---

### 5.3 Withdraw Funds
```
POST /api/user/earnings/withdraw
```
**Request:**
```json
{
  "amount": 500000,
  "bankAccountId": "string"
}
```
**Response 200:**
```json
{
  "withdrawalId": "string",
  "amount": 500000,
  "estimatedArrival": "1-2 business days",
  "status": "processing"
}
```
**Errors:** 422 amount exceeds available balance, 404 bank account not found.

---

### 5.4 Get Linked Bank Accounts
```
GET /api/user/earnings/bank-accounts
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "bankName": "string",
      "accountLast4": "1234",
      "ifsc": "string",
      "isDefault": true
    }
  ]
}
```

---

## Module 6 — Reviews

### 6.1 List Pending Reviews
```
GET /api/user/reviews/pending
```
**Response 200:**
```json
{
  "data": [
    {
      "jobId": "string",
      "jobTitle": "string",
      "clientId": "string",
      "clientName": "string",
      "completedAt": "2026-04-28T00:00:00Z",
      "expiresAt": "2026-05-12T00:00:00Z",
      "daysLeft": 14,
      "budget": 250000
    }
  ]
}
```
**Business rule:** Reviews expire 14 days after project completion. Only verified project participants can submit.

---

### 6.2 Submit Review
```
POST /api/user/reviews
```
**Request:**
```json
{
  "jobId": "string",
  "revieweeId": "string",
  "ratings": {
    "qualityOfWork": 5,
    "communication": 4,
    "deadlines": 5,
    "professionalism": 4
  },
  "feedback": "string (min 20 chars)"
}
```
**Response 201:** `{ "reviewId": "string" }`  
**Errors:** 403 not a verified participant, 409 already reviewed, 422 review window expired, 422 feedback too short.

---

### 6.3 List Received Reviews
```
GET /api/user/reviews/received?page=1&limit=20
```
**Response 200:**
```json
{
  "summary": {
    "averageRating": 4.75,
    "totalReviews": 47,
    "distribution": { "5": 35, "4": 10, "3": 2, "2": 0, "1": 0 }
  },
  "data": [
    {
      "id": "string",
      "jobId": "string",
      "reviewerName": "string",
      "reviewerRole": "string",
      "overallRating": 5,
      "feedback": "string",
      "tags": ["string"],
      "date": "2026-04-10T00:00:00Z"
    }
  ],
  "page": 1, "limit": 20, "total": 47
}
```

---

## Module 7 — Work Tracking

### 7.1 Get Tracked Jobs Overview
```
GET /api/user/work-tracking
```
**Response 200:**
```json
{
  "stats": {
    "activeJobs": 4,
    "overdueJobs": 1,
    "totalHoursLogged": 284,
    "avgProgress": 67
  },
  "jobs": [
    {
      "id": "string",
      "title": "string",
      "clientName": "string",
      "deadline": "2026-05-15T23:59:59Z",
      "progressPercent": 65,
      "isOverdue": false,
      "budgetType": "Fixed|Hourly|Weekly|Monthly",
      "currentMilestone": {
        "id": "string",
        "title": "string",
        "dueDate": "2026-05-08"
      }
    }
  ],
  "notifications": [
    {
      "id": "string",
      "message": "string",
      "type": "info|warning|success",
      "isRead": false,
      "createdAt": "2026-05-10T08:00:00Z"
    }
  ]
}
```

---

### 7.2 Get Job Work-Tracking Detail
```
GET /api/user/work-tracking/:jobId
```
**Response 200:**
```json
{
  "jobId": "string",
  "title": "string",
  "deadline": "2026-05-15T23:59:59Z",
  "progressPercent": 65,
  "isOverdue": false,
  "milestones": [
    {
      "id": "string",
      "title": "string",
      "dueDate": "2026-04-20",
      "status": "done|current|pending",
      "description": "string"
    }
  ],
  "hoursLogged": 48,
  "budgetType": "Hourly|Fixed|Weekly|Monthly"
}
```

---

### 7.3 Log Hours
```
POST /api/user/work-tracking/:jobId/log-hours
```
**Request:**
```json
{
  "hours": 3.5,
  "description": "string",
  "date": "2026-05-10"
}
```
**Response 201:** `{ "logId": "string", "totalHoursLogged": 51.5 }`  
**Constraint:** Only applicable for hourly/weekly budget-type jobs.

---

### 7.4 Request Deadline Extension
```
POST /api/user/work-tracking/:jobId/request-extension
```
**Request:**
```json
{
  "extensionDays": 3,
  "reason": "string"
}
```
**Allowed values for `extensionDays`:** 3, 5, 7, 10, 14  
**Response 200:** `{ "requestId": "string", "status": "pending_employer_approval" }`  
**Side effects:** Notifies employer; employer must approve/reject.

---

### 7.5 Mark Notification Read
```
PATCH /api/user/work-tracking/notifications/:notificationId/read
```
**Response 200:** `{ "isRead": true }`

---

### 7.6 Mark All Notifications Read
```
POST /api/user/work-tracking/notifications/read-all
```
**Response 200:** `{ "markedCount": 5 }`

---

## Module 8 — Messages

### 8.1 List Conversations
```
GET /api/user/messages?page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "participantId": "string",
      "participantName": "string",
      "participantRole": "employer",
      "jobId": "string",
      "jobTitle": "string",
      "lastMessage": "string",
      "lastMessageAt": "2026-05-15T10:42:00Z",
      "unreadCount": 2,
      "isOnline": true
    }
  ],
  "totalUnread": 5,
  "page": 1, "limit": 20, "total": 5
}
```

---

### 8.2 Get Conversation Messages
```
GET /api/user/messages/:conversationId?page=1&limit=50
```
**Response 200:**
```json
{
  "conversationId": "string",
  "participant": {
    "id": "string",
    "name": "string",
    "initials": "string",
    "role": "employer",
    "isOnline": true,
    "jobTitle": "string"
  },
  "messages": [
    {
      "id": "string",
      "text": "string",
      "fromMe": true,
      "sentAt": "2026-05-15T10:00:00Z"
    }
  ],
  "page": 1, "limit": 50, "total": 12
}
```

---

### 8.3 Send Message
```
POST /api/user/messages/:conversationId
```
**Request:** `{ "text": "string" }`  
**Response 201:**
```json
{
  "messageId": "string",
  "sentAt": "2026-05-15T10:45:00Z"
}
```

---

### 8.4 Mark Conversation as Read
```
PATCH /api/user/messages/:conversationId/read
```
**Response 200:** `{ "markedRead": true }`

---

## Module 9 — Settings

### 9.1 Get Settings
```
GET /api/user/settings
```
**Response 200:**
```json
{
  "profile": {
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "title": "string",
    "bio": "string",
    "skills": ["string"],
    "hourlyRate": 250000,
    "location": "string",
    "website": "string",
    "linkedin": "string",
    "github": "string",
    "availability": "full-time|part-time|weekends|not-available",
    "experience": "0-1|1-3|3-5|5-7|7+"
  },
  "notifications": {
    "jobAlerts": true,
    "proposalUpdates": true,
    "payments": true,
    "messages": true,
    "reminders": true,
    "platform": false,
    "marketing": false
  },
  "privacy": {
    "profileVisible": true,
    "onlineStatus": true,
    "earningsBadge": false,
    "twoFactor": false,
    "loginAlerts": true
  },
  "billing": {
    "currentPlan": "free|pro",
    "platformFeePercent": 10,
    "linkedBankAccount": {
      "bankName": "string",
      "accountLast4": "1234"
    },
    "upiId": "string|null"
  }
}
```

---

### 9.2 Update Profile
```
PUT /api/user/settings/profile
```
**Request body:** All fields from `profile` object above (all optional in PATCH semantics, use PUT for full replacement).  
**Response 200:** Updated profile object.  
**Errors:** 422 invalid availability value, 422 invalid experience value.

---

### 9.3 Update Notification Preferences
```
PUT /api/user/settings/notifications
```
**Request:** `{ "jobAlerts": true, "proposalUpdates": false, ... }` (all 7 toggles)  
**Response 200:** Updated notifications object.

---

### 9.4 Update Privacy Settings
```
PUT /api/user/settings/privacy
```
**Request:** `{ "profileVisible": true, "onlineStatus": false, ... }` (all 5 toggles)  
**Response 200:** Updated privacy object.

---

### 9.5 Update Account Contact
```
PUT /api/user/settings/account/contact
```
**Request:** `{ "email": "string", "phone": "string" }`  
**Response 200:** `{ "email": "string", "phone": "string" }`

---

### 9.6 Delete Account
```
DELETE /api/user/settings/account
```
**Request:** `{ "password": "string", "confirmation": "DELETE" }`  
**Response 200:** `{ "deleted": true }`  
**Side effects:** Anonymizes all user data; cancels active proposals; notifies assigned employers; releases or refunds escrow (Super Admin action queued).

---

### 9.7 Link Bank Account
```
POST /api/user/settings/billing/bank-account
```
**Request:**
```json
{
  "bankName": "string",
  "accountNumber": "string",
  "ifsc": "string",
  "accountHolderName": "string"
}
```
**Response 201:** `{ "bankAccountId": "string", "accountLast4": "1234" }`

---

### 9.8 Verify UPI ID
```
POST /api/user/settings/billing/upi/verify
```
**Request:** `{ "upiId": "string" }`  
**Response 200:** `{ "verified": true, "upiId": "string" }`  
**Errors:** 422 invalid UPI ID format, 404 UPI ID not found at bank.

---

## Module 10 — Public Profile

### 10.1 Get Own Public Profile
```
GET /api/user/profile
```
**Response 200:**
```json
{
  "id": "string",
  "name": "string",
  "title": "string",
  "location": "string",
  "memberSince": "2023-01-15",
  "responseTime": "within 2 hours",
  "rating": 4.9,
  "totalReviews": 47,
  "hourlyRate": 250000,
  "availability": "full-time|part-time|weekends|not-available",
  "isTopRated": true,
  "bio": "string",
  "skills": ["string"],
  "stats": {
    "jobsDone": 42,
    "repeatClients": 28,
    "onTimeRate": 96,
    "avgRating": 4.9,
    "jobSuccessRate": 95,
    "onTimeDelivery": 96,
    "clientSatisfaction": 98,
    "budgetAdherence": 88
  },
  "portfolio": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "thumbnailUrl": "string|null"
    }
  ],
  "jobHistory": {
    "active": [],
    "completed": [],
    "proposals": []
  },
  "earningsSummary": {
    "totalEarned": 12450000,
    "thisMonth": 1800000,
    "availableBalance": 1240000,
    "inEscrow": 4500000
  }
}
```

---

### 10.2 Update Profile (via Edit Modal)
```
PUT /api/user/profile
```
**Request:**
```json
{
  "name": "string",
  "title": "string",
  "location": "string",
  "hourlyRate": 250000,
  "availability": "full-time|part-time|weekends|not-available",
  "bio": "string",
  "skills": ["string"],
  "languages": ["string"]
}
```
**Response 200:** Updated profile.

---

### 10.3 Upload Avatar
```
POST /api/user/profile/avatar
```
**Content-Type:** `multipart/form-data`  
**Field:** `avatar` (image, max 2 MB, PNG/JPG)  
**Response 200:** `{ "avatarUrl": "string" }`

---

### 10.4 Add Portfolio Item
```
POST /api/user/profile/portfolio
```
**Request:** `{ "title": "string", "description": "string", "thumbnailUrl": "string|null" }`  
**Response 201:** `{ "portfolioId": "string" }`

---

### 10.5 Remove Portfolio Item
```
DELETE /api/user/profile/portfolio/:portfolioId
```
**Response 204.**

---

## Status Transition Reference

### Proposal Status
```
pending → accepted   (employer accepts)
pending → rejected   (employer rejects)
pending → withdrawn  (freelancer withdraws; only from pending)
```

### Job Status
```
active → work_submitted  (freelancer submits work)
work_submitted → completed  (employer releases payment)
active → cancelled  (dispute resolution / employer/super admin action)
```

### Review Window
- Opens: immediately on job completion
- Closes: 14 days after completion
- Constraint: only verified project participants (both parties must have a completed contract)

---

## Appendix — Nav Badge Endpoints

The sidebar badge counts are served as part of `GET /api/user/dashboard` to avoid 8 separate requests. The server should compute these atomically:

| Badge | Source |
|-------|--------|
| My Jobs | `count(jobs where status = active)` |
| Proposals | `count(proposals where status = pending)` |
| Reviews | `count(pending_reviews where expiresAt > now)` |
| Work Tracking | `count(jobs where isOverdue = true)` |
| Messages | `sum(conversations.unreadCount)` |
