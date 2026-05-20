# Employer Portal — Backend API Requirement Document

**Portal:** `/employer`  
**Base URL:** `/api/employer`  
**Auth:** Bearer JWT (employer session)  
**Currency:** All monetary values in paise (INR × 100)  
**Timestamps:** ISO 8601 UTC  
**Pagination:** `{ data: [...], page: number, limit: number, total: number }`  
**Error format:** `{ error: { code: string, message: string, status: number } }`

---

## Global Conventions

| Header | Value |
|--------|-------|
| `Authorization` | `Bearer <jwt>` |
| `Content-Type` | `application/json` |

Rate limit: 120 req/min per employer. Platform fee is 2.5% on escrow funding.

---

## Module 1 — Authentication

### 1.1 Login
```
POST /api/employer/auth/login
```
**Request:** `{ "email": "string", "password": "string" }`  
**Response 200:**
```json
{
  "token": "string",
  "refreshToken": "string",
  "employer": {
    "id": "string",
    "companyName": "string",
    "email": "string",
    "logoUrl": "string|null",
    "isVerified": true,
    "plan": "free|business|enterprise"
  }
}
```
**Errors:** 401 invalid credentials, 403 account suspended.

---

### 1.2 Logout
```
POST /api/employer/auth/logout
```
Invalidates session. Returns 204.

---

### 1.3 Refresh Token
```
POST /api/employer/auth/refresh
```
**Request:** `{ "refreshToken": "string" }`  
**Response 200:** `{ "token": "string" }`

---

### 1.4 Change Password
```
POST /api/employer/auth/change-password
```
**Request:** `{ "currentPassword": "string", "newPassword": "string" }`  
**Errors:** 401 wrong current password.

---

## Module 2 — Dashboard (Overview)

### 2.1 Get Dashboard Summary
```
GET /api/employer/dashboard
```
**Response 200:**
```json
{
  "stats": {
    "activeJobs": 5,
    "totalHires": 18,
    "pendingApplications": 23,
    "escrowBalance": 24500000
  },
  "recentJobPosts": [
    {
      "id": "string",
      "title": "string",
      "postedAt": "2026-05-10T00:00:00Z",
      "applications": 12,
      "status": "Active|Paused|Closed",
      "budget": 350000,
      "budgetType": "Hourly|Monthly|Fixed Price"
    }
  ],
  "pendingApplications": [
    {
      "id": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "jobTitle": "string",
      "proposedRate": "string",
      "status": "Pending|Shortlisted|Accepted|Rejected"
    }
  ],
  "ongoingJobs": [
    {
      "id": "string",
      "title": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "progressPercent": 65,
      "daysLeft": 7,
      "escrowAmount": 14500000,
      "paymentStatus": "Held|Pending Release|Released"
    }
  ],
  "escrowSummary": {
    "total": 24500000,
    "held": 20000000,
    "released": 4000000,
    "pending": 500000
  },
  "recentActivity": [
    {
      "id": "string",
      "action": "string",
      "timestamp": "2026-05-15T10:00:00Z"
    }
  ],
  "navBadges": {
    "myJobs": 5,
    "proposals": 2,
    "applications": 23,
    "messages": 3,
    "reviews": 2
  }
}
```

---

## Module 3 — Job Management

### 3.1 List My Jobs
```
GET /api/employer/jobs?status=All|Active|Paused|Closed&search=string&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "title": "string",
      "category": "string",
      "budget": "string",
      "budgetType": "Hourly|Monthly|Fixed Price",
      "experience": "Fresher|Entry Level|Mid Level|Senior|Expert",
      "workMode": "Remote|Hybrid|Office",
      "applications": 12,
      "newApplications": 3,
      "postedAt": "2026-05-10T00:00:00Z",
      "deadline": "2026-05-15",
      "status": "Active|Paused|Closed",
      "skills": ["string"],
      "hires": 0
    }
  ],
  "page": 1, "limit": 20, "total": 5,
  "counts": { "All": 5, "Active": 3, "Paused": 1, "Closed": 1 }
}
```

---

### 3.2 Get Job Detail
```
GET /api/employer/jobs/:jobId
```
**Response 200:** Full job object including description, requirements, FAQs.

---

### 3.3 Post a Job
```
POST /api/employer/jobs
```
**Request:**
```json
{
  "title": "string",
  "area": "string",
  "department": "Engineering|Design|Marketing|Sales|Finance|HR|Operations|Customer Support|Legal|Product|Data Science|Other",
  "jobRole": "string",
  "responsibilities": "string (min 50 chars)",
  "salaryMin": 20000,
  "salaryMax": 35000,
  "salaryType": "Monthly|Annual|Hourly",
  "jobType": "Office|Field|Hybrid",
  "employmentType": "Full Time|Part Time|Contract|Internship",
  "shift": "Day|Night|Rotational|Flexible",
  "experience": "Fresher|0-1 Years|1-2 Years|2-5 Years|5-10 Years|10+ Years",
  "education": "Any|10th Pass|12th Pass|Diploma|ITI|B.Tech / B.E.|B.Sc|BCA|B.Com|BBA / BMS|M.Tech / M.E.|MCA|MBA / PGDM|M.Sc|PhD",
  "skills": ["string"],
  "genderPreference": "Any|Male|Female",
  "faqs": [
    { "question": "string", "answer": "string" }
  ],
  "companyName": "string",
  "companyAddress": "string",
  "postedBy": "string"
}
```
**Response 201:**
```json
{
  "jobId": "string",
  "status": "Active",
  "publishedAt": "2026-05-15T10:00:00Z"
}
```
**Business rules:**
- Required fields: `title`, `area`, `responsibilities` (min 50 chars), `salaryMin`, `skills` (at least 1)
- Company info auto-filled from employer profile; overridable in request
- Live preview derived from draft state (no separate draft API needed)

---

### 3.4 Update Job
```
PUT /api/employer/jobs/:jobId
```
**Request:** Same schema as POST. Only non-Closed jobs can be updated.  
**Response 200:** Updated job object.  
**Errors:** 409 cannot edit a Closed job.

---

### 3.5 Toggle Job Status (Pause / Activate)
```
PATCH /api/employer/jobs/:jobId/status
```
**Request:** `{ "status": "Active|Paused" }`  
**Constraint:** Only `Active ↔ Paused` transition is allowed from this endpoint. Closing requires applications to be resolved.  
**Response 200:** `{ "jobId": "string", "status": "Active|Paused" }`

---

### 3.6 Close Job
```
DELETE /api/employer/jobs/:jobId
```
**Response 200:** `{ "status": "Closed" }`  
**Side effects:** Sets status to Closed; rejects all pending/shortlisted applications.

---

## Module 4 — Applications

### 4.1 List Applications
```
GET /api/employer/applications?status=All|Pending|Shortlisted|Accepted|Rejected&jobId=string&search=string&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "freelancerRating": 4.8,
      "freelancerReviews": 42,
      "jobId": "string",
      "jobTitle": "string",
      "proposedRate": "string",
      "experience": "Senior|Mid Level|Entry Level|Expert",
      "submittedAt": "2026-05-15T10:00:00Z",
      "status": "Pending|Shortlisted|Accepted|Rejected",
      "skills": ["string"],
      "completionRate": 98,
      "coverLetterPreview": "string (first 200 chars)",
      "coverLetterFull": "string"
    }
  ],
  "page": 1, "limit": 20, "total": 23,
  "counts": { "All": 23, "Pending": 15, "Shortlisted": 4, "Accepted": 3, "Rejected": 1 }
}
```

---

### 4.2 Update Application Status
```
PATCH /api/employer/applications/:applicationId/status
```
**Request:** `{ "status": "Shortlisted|Accepted|Rejected" }`  
**Status transition rules:**
- `Pending → Shortlisted` ✓
- `Pending → Accepted` ✓ (creates contract)
- `Pending → Rejected` ✓
- `Shortlisted → Accepted` ✓ (creates contract)
- `Shortlisted → Rejected` ✓
- Accepted/Rejected are terminal

**Response 200:** `{ "applicationId": "string", "status": "string" }`  
**Side effects on `Accepted`:**
- Creates a job contract linking employer ↔ freelancer
- Notifies freelancer
- Adds job to freelancer's `/dashboard/jobs`
- Triggers escrow funding request

---

## Module 5 — Proposals

### 5.1 List Received Proposals
```
GET /api/employer/proposals/received?status=new|shortlisted|accepted|rejected&jobId=string&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "freelancerTitle": "string",
      "freelancerRating": 4.9,
      "freelancerReviews": 42,
      "freelancerLocation": "string",
      "jobId": "string",
      "jobTitle": "string",
      "bidAmount": 4200000,
      "budgetType": "Fixed|Hourly|Monthly",
      "jobBudget": 4500000,
      "availability": "Immediately|1 week|2 weeks",
      "submittedOn": "2026-05-14T00:00:00Z",
      "coverLetter": "string",
      "skills": ["string"],
      "status": "new|shortlisted|accepted|rejected"
    }
  ],
  "page": 1, "limit": 20, "total": 5,
  "counts": { "new": 2, "shortlisted": 1, "accepted": 1, "rejected": 1 }
}
```

---

### 5.2 Update Received Proposal Status
```
PATCH /api/employer/proposals/received/:proposalId/status
```
**Request:** `{ "status": "shortlisted|accepted|rejected" }`  
**Transition rules:**
- `new → shortlisted` ✓
- `new → accepted` ✓ (creates contract)
- `new → rejected` ✓
- `shortlisted → accepted` ✓ (creates contract)
- `shortlisted → rejected` ✓
- `accepted` and `rejected` are terminal

**Response 200:** `{ "proposalId": "string", "status": "string" }`

---

### 5.3 List Sent Invitations
```
GET /api/employer/proposals/sent?status=pending|accepted|declined&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "freelancerTitle": "string",
      "freelancerRating": 4.9,
      "freelancerReviews": 64,
      "jobId": "string",
      "jobTitle": "string",
      "sentOn": "2026-05-15T00:00:00Z",
      "offeredBudget": 5000000,
      "message": "string",
      "status": "pending|accepted|declined"
    }
  ],
  "page": 1, "limit": 20, "total": 3,
  "counts": { "pending": 1, "accepted": 1, "declined": 1 }
}
```

---

### 5.4 Send Invitation to Freelancer
```
POST /api/employer/proposals/sent
```
**Request:**
```json
{
  "freelancerId": "string",
  "jobId": "string",
  "offeredBudget": 5000000,
  "message": "string"
}
```
**Response 201:** `{ "invitationId": "string", "status": "pending" }`  
**Errors:** 409 already invited this freelancer for this job.

---

### 5.5 Cancel Sent Invitation
```
DELETE /api/employer/proposals/sent/:invitationId
```
**Constraint:** Only when `status === "pending"`.  
**Response 200:** `{ "status": "cancelled" }`

---

## Module 6 — Payments & Escrow

### 6.1 Get Payments Overview
```
GET /api/employer/payments
```
**Response 200:**
```json
{
  "summary": {
    "totalInEscrow": 31500000,
    "pendingRelease": 3500000,
    "totalReleased": 13000000,
    "contractsHeld": 2
  },
  "escrowContracts": [
    {
      "id": "string",
      "jobTitle": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "totalAmount": 14500000,
      "releasedAmount": 4500000,
      "currentMilestone": "string",
      "dueDate": "2026-05-08",
      "status": "Held|Pending Release|Released|Disputed",
      "progressPercent": 65
    }
  ]
}
```

---

### 6.2 List Transactions
```
GET /api/employer/payments/transactions?type=All|Funded|Released|Refunded|Fee&page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "ref": "TXN-2026-0481",
      "description": "string",
      "amount": 14500000,
      "type": "Funded|Released|Refunded|Fee",
      "date": "2026-04-28T00:00:00Z"
    }
  ],
  "page": 1, "limit": 20, "total": 7
}
```

Transaction sign convention (from employer perspective):
- `Funded` — debit (employer pays into escrow)
- `Released` — debit (escrow released to freelancer)
- `Refunded` — credit (funds returned to employer)
- `Fee` — debit (platform fee charged)

---

### 6.3 Fund Escrow
```
POST /api/employer/payments/fund-escrow
```
**Request:**
```json
{
  "contractId": "string|null",
  "jobTitle": "string",
  "freelancerId": "string",
  "amount": 14500000,
  "paymentMethod": "bank_transfer|upi|card"
}
```
**Response 200:**
```json
{
  "transactionId": "string",
  "ref": "TXN-2026-XXXX",
  "amount": 14500000,
  "platformFee": 362500,
  "status": "processing"
}
```
**Business rules:**
- Platform fee = 2.5% of amount
- Funds held by Super Admin; not directly accessible by employer
- A payment gateway redirect URL may be included for UPI/card flows

---

### 6.4 Request Payment Release
```
POST /api/employer/payments/escrow/:contractId/release
```
**Constraint:** Status must be `Held` and milestone completion confirmed.  
**Response 200:** `{ "status": "Pending Release", "message": "Awaiting Super Admin approval" }`  
**Side effects:** Notifies Super Admin; changes escrow status to `Pending Release`.

---

### 6.5 Raise Dispute
```
POST /api/employer/payments/escrow/:contractId/dispute
```
**Request:**
```json
{
  "reason": "string",
  "description": "string"
}
```
**Response 201:** `{ "disputeId": "string", "status": "Open" }`  
**Side effects:** Freezes escrow; notifies Super Admin and freelancer.

---

## Module 7 — Messages

### 7.1 List Conversations
```
GET /api/employer/messages?page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "jobId": "string",
      "jobTitle": "string",
      "lastMessage": "string",
      "lastMessageAt": "2026-05-15T10:42:00Z",
      "unreadCount": 2,
      "isOnline": true
    }
  ],
  "totalUnread": 3,
  "page": 1, "limit": 20, "total": 4
}
```

---

### 7.2 Get Conversation Messages
```
GET /api/employer/messages/:conversationId?page=1&limit=50
```
**Response 200:**
```json
{
  "conversationId": "string",
  "freelancer": {
    "id": "string",
    "name": "string",
    "role": "string",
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
  "page": 1, "limit": 50, "total": 5
}
```

---

### 7.3 Send Message
```
POST /api/employer/messages/:conversationId
```
**Request:** `{ "text": "string" }`  
**Response 201:** `{ "messageId": "string", "sentAt": "ISO8601" }`

---

### 7.4 Mark Conversation as Read
```
PATCH /api/employer/messages/:conversationId/read
```
**Response 200:** `{ "markedRead": true }`

---

## Module 8 — Reviews

### 8.1 List Pending Reviews (to write for freelancers)
```
GET /api/employer/reviews/pending
```
**Response 200:**
```json
{
  "data": [
    {
      "jobId": "string",
      "jobTitle": "string",
      "freelancerId": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "completedAt": "2026-04-28T00:00:00Z",
      "expiresAt": "2026-05-12T00:00:00Z",
      "daysLeft": 7,
      "budget": 4500000
    }
  ]
}
```
**Business rule:** Reviews expire 14 days after project completion; verified project participants only.

---

### 8.2 Submit Review for Freelancer
```
POST /api/employer/reviews
```
**Request:**
```json
{
  "jobId": "string",
  "freelancerId": "string",
  "ratings": {
    "qualityOfWork": 5,
    "communication": 4,
    "metDeadlines": 5,
    "technicalSkills": 5
  },
  "feedback": "string (min 20 chars)"
}
```
**Response 201:** `{ "reviewId": "string" }`  
**Errors:** 403 not a verified participant, 409 already reviewed, 422 window expired.

---

### 8.3 Get Employer Rating Summary (received from freelancers)
```
GET /api/employer/reviews/summary
```
**Response 200:**
```json
{
  "averageRating": 4.8,
  "totalReviews": 14,
  "breakdown": {
    "paymentTimeliness": 4.9,
    "clearRequirements": 4.7,
    "communication": 4.8,
    "fairExpectations": 4.6
  }
}
```

---

### 8.4 List Reviews Received from Freelancers
```
GET /api/employer/reviews/received?page=1&limit=20
```
**Response 200:**
```json
{
  "data": [
    {
      "id": "string",
      "jobId": "string",
      "jobTitle": "string",
      "freelancerName": "string",
      "freelancerRole": "string",
      "rating": 5,
      "feedback": "string",
      "tags": ["string"],
      "date": "2026-04-10T00:00:00Z"
    }
  ],
  "page": 1, "limit": 20, "total": 14
}
```

---

## Module 9 — Settings

### 9.1 Get Settings
```
GET /api/employer/settings
```
**Response 200:**
```json
{
  "company": {
    "name": "string",
    "logoUrl": "string|null",
    "website": "string",
    "industry": "Information Technology|E-commerce|Fintech|Healthcare|EdTech|SaaS|Media & Entertainment|Other",
    "companySize": "1–10|11–50|51–200|201–500|500+",
    "description": "string",
    "location": "string",
    "founded": "2019"
  },
  "account": {
    "email": "string",
    "phone": "string"
  },
  "notifications": {
    "newApplication": true,
    "applicationUpdate": true,
    "messages": true,
    "contractMilestone": true,
    "paymentRelease": true,
    "jobExpiry": false,
    "weeklyReport": true,
    "platformUpdates": false
  },
  "billing": {
    "plan": "free|business|enterprise",
    "planName": "Business Plan",
    "monthlyAmount": 499900,
    "renewsAt": "2026-06-01",
    "features": {
      "jobPosts": "Unlimited",
      "activeJobs": 25,
      "featuredListings": 5
    },
    "billingName": "string",
    "gstin": "string|null",
    "billingAddress": "string",
    "billingCity": "string",
    "billingPin": "string",
    "paymentMethods": [
      { "id": "string", "type": "upi|bank|card", "label": "string", "isDefault": true }
    ],
    "invoices": [
      {
        "month": "April 2026",
        "amount": 574900,
        "plan": "Business",
        "status": "Paid",
        "invoiceUrl": "string"
      }
    ]
  }
}
```

---

### 9.2 Update Company Profile
```
PUT /api/employer/settings/company
```
**Request:** All fields from `company` object (all optional for partial update).  
**Response 200:** Updated company object.

---

### 9.3 Upload Company Logo
```
POST /api/employer/settings/company/logo
```
**Content-Type:** `multipart/form-data`  
**Field:** `logo` (PNG/JPG, max 2 MB, recommended 400×400px)  
**Response 200:** `{ "logoUrl": "string" }`

---

### 9.4 Update Account Contact
```
PUT /api/employer/settings/account/contact
```
**Request:** `{ "email": "string", "phone": "string" }`  
**Response 200:** `{ "email": "string", "phone": "string" }`

---

### 9.5 Update Notification Preferences
```
PUT /api/employer/settings/notifications
```
**Request:** Object with all 8 notification toggles.  
**Response 200:** Updated notifications object.

Notification keys and triggers:

| Key | Trigger |
|-----|---------|
| `newApplication` | Freelancer applies to a job |
| `applicationUpdate` | Application status changes |
| `messages` | New message received |
| `contractMilestone` | Milestone marked complete by freelancer |
| `paymentRelease` | Freelancer requests payment release |
| `jobExpiry` | Job post approaching deadline |
| `weeklyReport` | Weekly hiring summary (every Monday) |
| `platformUpdates` | Product news and promotional offers |

---

### 9.6 Update Billing Information
```
PUT /api/employer/settings/billing
```
**Request:** `{ "billingName": "string", "gstin": "string|null", "billingAddress": "string", "billingCity": "string", "billingPin": "string" }`  
**Response 200:** Updated billing object.

---

### 9.7 Add Payment Method
```
POST /api/employer/settings/billing/payment-methods
```
**Request:** `{ "type": "upi|bank|card", "details": { ... } }`  
**Response 201:** `{ "paymentMethodId": "string" }`

---

### 9.8 Download Invoice PDF
```
GET /api/employer/settings/billing/invoices/:invoiceId/pdf
```
**Response:** PDF file stream (`Content-Type: application/pdf`).

---

### 9.9 Delete Account
```
DELETE /api/employer/settings/account
```
**Request:** `{ "password": "string", "confirmation": "DELETE" }`  
**Response 200:** `{ "deleted": true }`  
**Side effects:** Closes all active jobs; rejects pending applications; freezes active escrow for Super Admin resolution.

---

## Module 10 — Public Company Profile

### 10.1 Get Own Company Profile
```
GET /api/employer/profile
```
**Response 200:**
```json
{
  "id": "string",
  "companyName": "string",
  "initials": "string",
  "logoUrl": "string|null",
  "category": "string",
  "subCategory": "string",
  "type": "Pvt Ltd|LLP|Partnership|Proprietorship|Other",
  "companySize": "string",
  "founded": "2019",
  "headOffice": "string",
  "website": "string",
  "followers": 1284,
  "isVerified": true,
  "about": "string",
  "services": ["string"],
  "socialLinks": {
    "linkedin": "string|null",
    "twitter": "string|null",
    "instagram": "string|null",
    "youtube": "string|null"
  },
  "achievements": [
    {
      "id": "string",
      "title": "string",
      "org": "string",
      "year": "2024",
      "icon": "string"
    }
  ],
  "keyPersons": [
    {
      "id": "string",
      "name": "string",
      "role": "string",
      "linkedinUrl": "string|null"
    }
  ],
  "hiringDepartments": [
    {
      "id": "string",
      "dept": "string",
      "roles": ["string"],
      "count": 4,
      "isActive": true
    }
  ],
  "metrics": {
    "jobsPosted": 18,
    "freelancersHired": 14,
    "avgRatingGiven": 4.8,
    "totalSpent": 840000000
  },
  "ratingAsEmployer": {
    "average": 4.8,
    "totalReviews": 14,
    "breakdown": {
      "paymentTimeliness": 4.9,
      "clearRequirements": 4.7,
      "communication": 4.8,
      "fairExpectations": 4.6,
      "overallRating": 4.8
    }
  },
  "posts": [
    {
      "id": "string",
      "content": "string",
      "tag": "Product Update|Hiring|Milestone",
      "likes": 48,
      "comments": 12,
      "date": "2026-04-28T00:00:00Z"
    }
  ],
  "pastJobs": [
    {
      "id": "string",
      "title": "string",
      "freelancerName": "string",
      "budget": 4500000,
      "duration": "string",
      "completedAt": "March 2026",
      "ratingGiven": 5
    }
  ],
  "freelancerReviews": [
    {
      "freelancerName": "string",
      "role": "string",
      "rating": 5,
      "date": "March 2026",
      "text": "string"
    }
  ]
}
```

---

### 10.2 Update Company Profile (via Edit Modal)
```
PUT /api/employer/profile
```
**Request:**
```json
{
  "companyName": "string",
  "category": "string",
  "companySize": "1–10|11–50|51–200|201–500|500+",
  "headOffice": "string",
  "website": "string",
  "about": "string (max 1000 chars)",
  "services": ["string"]
}
```
**Response 200:** Updated profile.

---

### 10.3 Upload Banner Image
```
POST /api/employer/profile/banner
```
**Content-Type:** `multipart/form-data`  
**Field:** `banner` (PNG/JPG, max 5 MB)  
**Response 200:** `{ "bannerUrl": "string" }`

---

### 10.4 Add Key Person
```
POST /api/employer/profile/key-persons
```
**Request:** `{ "name": "string", "role": "string", "linkedinUrl": "string|null" }`  
**Response 201:** `{ "personId": "string" }`

---

### 10.5 Remove Key Person
```
DELETE /api/employer/profile/key-persons/:personId
```
**Response 204.**

---

### 10.6 Add Achievement
```
POST /api/employer/profile/achievements
```
**Request:** `{ "title": "string", "org": "string", "year": "string", "icon": "string" }`  
**Response 201:** `{ "achievementId": "string" }`

---

### 10.7 Remove Achievement
```
DELETE /api/employer/profile/achievements/:achievementId
```
**Response 204.**

---

### 10.8 Manage Hiring Department
```
POST /api/employer/profile/hiring-departments
```
**Request:** `{ "dept": "string", "roles": ["string"], "isActive": true }`  
**Response 201:** `{ "deptId": "string" }`

```
PATCH /api/employer/profile/hiring-departments/:deptId
```
**Request:** `{ "roles": ["string"], "isActive": false }`  
**Response 200:** Updated department object.

---

### 10.9 Create Company Post
```
POST /api/employer/profile/posts
```
**Request:** `{ "content": "string", "tag": "Product Update|Hiring|Milestone|Other" }`  
**Response 201:** `{ "postId": "string" }`

---

### 10.10 Like / Unlike a Post (from public viewers — not employer's own)
```
POST /api/employer/profile/posts/:postId/like
DELETE /api/employer/profile/posts/:postId/like
```
**Response 200:** `{ "likes": 49 }`

---

### 10.11 Follow / Unfollow Employer (from freelancers browsing)
```
POST /api/employer/profile/:employerId/follow
DELETE /api/employer/profile/:employerId/follow
```
**Response 200:** `{ "followers": 1285, "isFollowing": true }`

---

## Status Transition Reference

### Job Status
```
Active ↔ Paused    (employer toggles; not available for Closed)
Active → Closed    (employer deletes job)
Paused → Closed    (employer deletes job)
```

### Application Status
```
Pending → Shortlisted → Accepted   (creates contract)
Pending → Rejected
Shortlisted → Rejected
Pending → Accepted   (direct hire; creates contract)
```

### Proposal (Received) Status
```
new → shortlisted → accepted   (creates contract)
new → rejected
shortlisted → rejected
new → accepted   (direct)
```

### Invitation (Sent) Status
```
pending → accepted   (freelancer accepts; creates contract proposal)
pending → declined   (freelancer declines)
pending → cancelled  (employer cancels)
```

### Escrow Status
```
Held → Pending Release   (employer requests release)
Pending Release → Released   (Super Admin approves)
Held → Disputed   (employer raises dispute)
Disputed → Resolved   (Super Admin resolves)
```

---

## Appendix — Nav Badge Counts

Served as part of `GET /api/employer/dashboard`:

| Badge | Source |
|-------|--------|
| My Jobs | `count(jobs where status = Active)` |
| Proposals | `count(received_proposals where status = new)` |
| Applications | `count(applications where status = Pending)` |
| Messages | `sum(conversations.unreadCount)` |
| Reviews | `count(pending_reviews where expiresAt > now)` |

---

## Appendix — Plan Limits

| Feature | Free | Business | Enterprise |
|---------|------|----------|------------|
| Job Posts | 3/month | Unlimited | Unlimited |
| Active Jobs | 3 | 25 | Unlimited |
| Featured Listings | 0 | 5/month | Custom |
| Platform Fee | 2.5% | 2.5% | Negotiated |
| Monthly Price | ₹0 | ₹4,999 | Custom |
