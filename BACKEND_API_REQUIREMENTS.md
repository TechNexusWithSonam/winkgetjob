# Backend API Requirements — WinkGetJob (Public / Homepage)

> **Scope**: All public-facing pages: Homepage, Jobs, Freelancers, Employers, Hire Talent, Blog, Auth (Login/Register), Contact.  
> Authenticated dashboard/employer/admin routes are out of scope here.

---

## Table of Contents

1. [Global Conventions](#1-global-conventions)
2. [Authentication APIs](#2-authentication-apis)
3. [Homepage APIs](#3-homepage-apis)
4. [Jobs APIs](#4-jobs-apis)
5. [Freelancers APIs](#5-freelancers-apis)
6. [Employers APIs](#6-employers-apis)
7. [Blog APIs](#7-blog-apis)
8. [Contact API](#8-contact-api)
9. [Common / Lookup APIs](#9-common--lookup-apis)
10. [Data Models Reference](#10-data-models-reference)
11. [Error Codes Reference](#11-error-codes-reference)

---

## 1. Global Conventions

### Base URL
```
/api/v1
```

### Request Headers
| Header | Required | Value |
|--------|----------|-------|
| `Content-Type` | Yes (POST/PATCH) | `application/json` |
| `Authorization` | Conditional | `Bearer <access_token>` |

### Pagination (all list endpoints)
Query params: `?page=1&limit=12`

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 156,
    "totalPages": 13,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Standard Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Standard Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message",
    "details": { "field": "Specific error" }
  }
}
```

### Currency
All monetary values in **INR (₹)**. Return as integers (paise or rupees — pick one, document it). Recommended: store as paise, display as rupees.

---

## 2. Authentication APIs

### 2.1 Register — Job Seeker

**`POST /api/v1/auth/register/seeker`**

Request body:
```json
{
  "fullName": "string (required, 2–100 chars)",
  "email": "string (required, valid email)",
  "phone": "string (required, 10-digit Indian mobile)",
  "password": "string (required, min 8 chars, 1 uppercase, 1 digit)",
  "skills": "string (optional, comma-separated)",
  "bio": "string (optional, max 500 chars)"
}
```

Response `201`:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "fullName": "Jane Doe",
      "email": "jane@example.com",
      "role": "seeker",
      "createdAt": "2026-05-20T10:00:00Z"
    },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  },
  "message": "Account created. Please verify your email."
}
```

---

### 2.2 Register — Employer

**`POST /api/v1/auth/register/employer`**

Request body:
```json
{
  "companyName": "string (required, 2–200 chars)",
  "contactName": "string (required)",
  "email": "string (required, valid email)",
  "phone": "string (required)",
  "password": "string (required)",
  "industry": "string (required)",
  "companySize": "string (required, e.g. '1-10', '11-50', '51-200', '201-500', '500+')"
}
```

Response `201`:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_xyz789",
      "companyName": "Acme Corp",
      "email": "hr@acme.com",
      "role": "employer",
      "createdAt": "2026-05-20T10:00:00Z"
    },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

---

### 2.3 Login

**`POST /api/v1/auth/login`**

Request body:
```json
{
  "email": "string (required)",
  "password": "string (required)",
  "role": "seeker | employer (required)",
  "rememberMe": "boolean (optional, default false)"
}
```

Response `200`:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "fullName": "Jane Doe",
      "email": "jane@example.com",
      "role": "seeker",
      "avatarUrl": "https://cdn.winkgetjob.com/avatars/usr_abc123.jpg"
    },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "expiresIn": 3600
  }
}
```

---

### 2.4 Logout

**`POST /api/v1/auth/logout`**

Headers: `Authorization: Bearer <token>` (required)

Response `200`:
```json
{ "success": true, "message": "Logged out successfully" }
```

---

### 2.5 Refresh Token

**`POST /api/v1/auth/refresh`**

Request body:
```json
{ "refreshToken": "eyJ..." }
```

Response `200`:
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "expiresIn": 3600
  }
}
```

---

### 2.6 Email Verification

**`POST /api/v1/auth/verify-email`**

Request body:
```json
{ "token": "verification-token-from-email" }
```

---

### 2.7 Forgot Password

**`POST /api/v1/auth/forgot-password`**

Request body:
```json
{ "email": "user@example.com" }
```

Response `200`:
```json
{ "success": true, "message": "Password reset link sent to your email." }
```

---

### 2.8 Reset Password

**`POST /api/v1/auth/reset-password`**

Request body:
```json
{
  "token": "reset-token-from-email",
  "password": "newSecurePassword123",
  "confirmPassword": "newSecurePassword123"
}
```

---

### 2.9 OAuth — Google

**`GET /api/v1/auth/google`** — Redirects to Google OAuth  
**`GET /api/v1/auth/google/callback`** — OAuth callback, returns tokens  

Query param on callback: `?role=seeker|employer`

---

### 2.10 OAuth — LinkedIn

**`GET /api/v1/auth/linkedin`** — Redirects to LinkedIn OAuth  
**`GET /api/v1/auth/linkedin/callback`** — OAuth callback, returns tokens  

---

## 3. Homepage APIs

### 3.1 Homepage Stats (Hero counters)

**`GET /api/v1/public/stats`**

No params required.

Response `200`:
```json
{
  "success": true,
  "data": {
    "totalFreelancers": 52340,
    "totalProjects": 14800,
    "totalPaidOut": 400000000,
    "satisfactionRate": 98,
    "avgRating": 4.9,
    "categoriesCount": 200
  }
}
```

**Caching**: Cache for 10 minutes (stats don't change per-request).

---

### 3.2 Featured Categories

**`GET /api/v1/public/categories`**

Query params:
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `featured` | boolean | `true` | Return only featured/homepage categories |
| `limit` | integer | `12` | Number of categories |

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "cat_webdev",
      "name": "Web Development",
      "slug": "web-development",
      "icon": "💻",
      "freelancerCount": 8420,
      "topSkills": ["React", "Node.js", "TypeScript"],
      "color": "blue",
      "featured": true
    }
  ]
}
```

---

### 3.3 Featured Freelancers (Homepage showcase)

**`GET /api/v1/public/freelancers/featured`**

Query params:
| Param | Type | Default |
|-------|------|---------|
| `limit` | integer | `6` |

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "fl_001",
      "name": "Priya Sharma",
      "role": "Full Stack Developer",
      "initials": "PS",
      "avatarColor": "blue",
      "avatarUrl": null,
      "rating": 4.9,
      "reviewCount": 127,
      "hourlyRate": 2500,
      "skills": ["React", "Node.js", "MongoDB"],
      "available": true,
      "location": "Bangalore, India",
      "completedJobs": 89,
      "successRate": 98
    }
  ]
}
```

---

### 3.4 Trusted Companies (Homepage logos)

**`GET /api/v1/public/trusted-companies`**

Response `200`:
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "TechCorp", "logoUrl": "https://cdn.winkgetjob.com/logos/techcorp.svg" }
  ]
}
```

**Caching**: Cache for 1 hour.

---

### 3.5 Team Members (About Us page)

**`GET /api/v1/public/team`**

Returns only members with `is_featured = true`, ordered by `display_order`.

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Priya Sharma",
      "role": "CEO & Co-Founder",
      "bio": "Ex-McKinsey, obsessed with building fair marketplaces.",
      "photo_url": "https://cdn.winkgetjob.com/team/priya.jpg"
    }
  ]
}
```

**Caching**: Cache for 1 hour.

**Admin management** (out of scope for this doc, mirrors `super-admin/content/companies`): CRUD at `/api/super-admin/content/team` (`GET`, `POST`, `PUT /:id`, `DELETE /:id`) and `/api/super-admin/content/team/upload` for photo upload, each `TeamMember` record carrying `name`, `role`, `bio`, `photo_url`, `is_featured`, `display_order`.

---

## 4. Jobs APIs

### 4.1 List Jobs (Browse Jobs page)

**`GET /api/v1/jobs`**

Query params:
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `page` | integer | `1` | Page number |
| `limit` | integer | `10` | Results per page |
| `search` | string | `react developer` | Full-text search across title, description, skills |
| `category` | string | `web-development` | Category slug |
| `budgetMin` | integer | `5000` | Min budget in ₹ |
| `budgetMax` | integer | `50000` | Max budget in ₹ |
| `budgetType` | string | `Hourly,Fixed` | Comma-separated: Hourly, Weekly, Monthly, Fixed |
| `workMode` | string | `Remote,Hybrid` | Comma-separated: Remote, On-site, Hybrid |
| `experience` | string | `Entry,Mid` | Comma-separated: Entry, Mid, Senior, Expert |
| `skills` | string | `React,Node.js` | Comma-separated skill names |
| `sortBy` | string | `latest` | latest, budget_high, budget_low, most_applied |
| `featured` | boolean | `false` | Filter only featured jobs |
| `verified` | boolean | `false` | Filter only verified-employer jobs |

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "job_001",
      "title": "React Developer for E-commerce",
      "company": "TechCorp Solutions",
      "companyId": "emp_001",
      "location": "Remote",
      "description": "We are looking for...",
      "budget": 3000,
      "budgetType": "Hourly",
      "workMode": "Remote",
      "experience": "Mid",
      "rating": 4.8,
      "reviewCount": 32,
      "skills": ["React", "TypeScript", "Redux"],
      "postedAt": "2026-05-18T10:00:00Z",
      "duration": "3 months",
      "initials": "TC",
      "avatarColor": "blue",
      "isVerified": true,
      "isFeatured": false,
      "applicants": 24,
      "deadline": "2026-06-10",
      "perks": ["Flexible hours", "Remote work"]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 156,
    "totalPages": 16
  },
  "filterMeta": {
    "budgetRangeCounts": {
      "under5k": 18,
      "5k_25k": 64,
      "25k_75k": 52,
      "above75k": 22
    },
    "experienceCounts": { "Entry": 40, "Mid": 62, "Senior": 38, "Expert": 16 },
    "workModeCounts": { "Remote": 98, "On-site": 32, "Hybrid": 26 },
    "jobTypeCounts": { "Hourly": 72, "Fixed": 54, "Weekly": 18, "Monthly": 12 }
  }
}
```

> `filterMeta` returns counts for all filter options — used by the sidebar to show "(24)" counts without extra requests.

---

### 4.2 Get Job Detail

**`GET /api/v1/jobs/:id`**

Response `200`:
```json
{
  "success": true,
  "data": {
    "id": "job_001",
    "title": "React Developer for E-commerce",
    "company": "TechCorp Solutions",
    "companyId": "emp_001",
    "location": "Remote",
    "description": "Short description...",
    "fullDescription": "Full HTML/markdown description...",
    "responsibilities": [
      "Build reusable React components",
      "Integrate REST APIs"
    ],
    "requirements": [
      "3+ years React experience",
      "TypeScript proficiency"
    ],
    "budget": 3000,
    "budgetType": "Hourly",
    "workMode": "Remote",
    "experience": "Mid",
    "rating": 4.8,
    "reviewCount": 32,
    "skills": ["React", "TypeScript"],
    "postedAt": "2026-05-18T10:00:00Z",
    "duration": "3 months",
    "initials": "TC",
    "avatarColor": "blue",
    "isVerified": true,
    "isFeatured": false,
    "applicants": 24,
    "deadline": "2026-06-10",
    "perks": ["Flexible hours", "Remote work"],
    "employer": {
      "id": "emp_001",
      "name": "TechCorp Solutions",
      "initials": "TC",
      "avatarColor": "blue",
      "avgRating": 4.7,
      "totalReviews": 18,
      "totalJobsPosted": 42,
      "hireRate": "85%",
      "isVerified": true,
      "memberSince": "2023-01-15"
    }
  }
}
```

---

### 4.3 Get Related Jobs

**`GET /api/v1/jobs/:id/related`**

Query params: `?limit=4`

Response `200`: Same structure as job list items (without `filterMeta`).

---

### 4.4 Apply to Job

**`POST /api/v1/jobs/:id/apply`**

Headers: `Authorization: Bearer <token>` (required — seeker only)

Request body:
```json
{
  "coverLetter": "string (required, 50–2000 chars)",
  "proposedRate": 2800,
  "availability": "Immediately | 1 week | 2 weeks | 1 month"
}
```

Response `201`:
```json
{
  "success": true,
  "data": {
    "applicationId": "app_xyz123",
    "status": "pending",
    "submittedAt": "2026-05-20T11:00:00Z"
  },
  "message": "Application submitted successfully!"
}
```

Errors:
- `409 ALREADY_APPLIED` — Seeker already applied to this job
- `403 EMPLOYER_CANNOT_APPLY` — Employers cannot apply to jobs
- `410 JOB_CLOSED` — Job is no longer accepting applications

---

### 4.5 Save / Unsave Job

**`POST /api/v1/jobs/:id/save`**  
**`DELETE /api/v1/jobs/:id/save`**

Headers: `Authorization: Bearer <token>` (required)

Response `200`:
```json
{ "success": true, "data": { "saved": true } }
```

---

### 4.6 Get Saved Jobs (for logged-in seeker)

**`GET /api/v1/jobs/saved`**

Headers: `Authorization: Bearer <token>` (required)

Response `200`: Paginated list of saved job objects.

---

## 5. Freelancers APIs

### 5.1 List Freelancers (Browse Freelancers page)

**`GET /api/v1/freelancers`**

Query params:
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `page` | integer | `1` | Page number |
| `limit` | integer | `12` | Results per page |
| `search` | string | `react developer` | Full-text search |
| `category` | string | `web-development` | Category slug |
| `rateMin` | integer | `500` | Min hourly rate ₹ |
| `rateMax` | integer | `5000` | Max hourly rate ₹ |
| `experience` | string | `Mid,Senior` | Comma-separated levels |
| `available` | boolean | `true` | Available for work only |
| `skills` | string | `React,Node.js` | Comma-separated skills |
| `location` | string | `Bangalore` | City/state filter |
| `sortBy` | string | `top_rated` | top_rated, rate_low, rate_high, most_jobs |

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "fl_001",
      "name": "Priya Sharma",
      "role": "Full Stack Developer",
      "initials": "PS",
      "avatarColor": "blue",
      "avatarUrl": null,
      "rating": 4.9,
      "reviewCount": 127,
      "hourlyRate": 2500,
      "category": "Web Development",
      "categorySlug": "web-development",
      "skills": ["React", "Node.js", "MongoDB"],
      "available": true,
      "location": "Bangalore, India",
      "experience": "Senior",
      "bio": "Full stack developer with 6 years experience...",
      "completedJobs": 89,
      "successRate": 98
    }
  ],
  "pagination": { ... },
  "filterMeta": {
    "categoryCounts": { "Web Development": 320, "UI/UX Design": 180, ... },
    "rateCounts": { "under1k": 120, "1k_3k": 280, "3k_6k": 160, "above6k": 80 },
    "experienceCounts": { "Entry": 140, "Mid": 280, "Senior": 160, "Expert": 60 }
  }
}
```

---

### 5.2 Get Freelancer Profile

**`GET /api/v1/freelancers/:id`**

Response `200`:
```json
{
  "success": true,
  "data": {
    "id": "fl_001",
    "name": "Priya Sharma",
    "role": "Full Stack Developer",
    "initials": "PS",
    "avatarColor": "blue",
    "avatarUrl": null,
    "rating": 4.9,
    "reviewCount": 127,
    "hourlyRate": 2500,
    "category": "Web Development",
    "skills": ["React", "Node.js", "MongoDB"],
    "available": true,
    "location": "Bangalore, India",
    "experience": "Senior",
    "bio": "Full stack developer with 6 years experience...",
    "completedJobs": 89,
    "successRate": 98,
    "responseTime": "< 2 hours",
    "languages": ["English", "Hindi"],
    "education": "B.Tech Computer Science, IIT Delhi",
    "memberSince": "2022-03-10",
    "portfolio": [
      {
        "id": "pf_001",
        "title": "E-commerce Platform",
        "description": "Built a full-stack e-commerce platform...",
        "tag": "React + Node.js",
        "color": "blue",
        "imageUrl": null,
        "projectUrl": null
      }
    ],
    "testimonials": [
      {
        "id": "tst_001",
        "clientName": "Rahul Gupta",
        "company": "StartupXYZ",
        "text": "Excellent work, delivered on time...",
        "rating": 5,
        "initials": "RG",
        "color": "green",
        "date": "2026-03-15"
      }
    ]
  }
}
```

---

### 5.3 Send Hire Request

**`POST /api/v1/freelancers/:id/hire`**

Headers: `Authorization: Bearer <token>` (required — employer only)

Request body:
```json
{
  "projectTitle": "string (required)",
  "description": "string (required, 50–2000 chars)",
  "budget": 50000,
  "budgetType": "Fixed | Hourly",
  "duration": "string (e.g. '2 months')",
  "startDate": "2026-06-01"
}
```

Response `201`:
```json
{
  "success": true,
  "data": {
    "requestId": "hr_abc123",
    "status": "pending",
    "sentAt": "2026-05-20T12:00:00Z"
  },
  "message": "Hire request sent! The freelancer will respond shortly."
}
```

---

### 5.4 Get Featured Freelancers (Hire Talent page)

**`GET /api/v1/freelancers/featured`**

Query params: `?limit=4&category=web-development`

Response: Same structure as list items.

---

## 6. Employers APIs

### 6.1 Get Employer Profile

**`GET /api/v1/employers/:id`**

Response `200`:
```json
{
  "success": true,
  "data": {
    "id": "emp_001",
    "name": "TechCorp Solutions",
    "initials": "TC",
    "avatarColor": "blue",
    "logoUrl": null,
    "tagline": "Building the future of fintech",
    "location": "Mumbai, India",
    "memberSince": "2022-06-01",
    "website": "https://techcorp.in",
    "industry": "Technology",
    "companySize": "51-200",
    "totalSpent": 2400000,
    "totalJobs": 47,
    "activeJobs": 3,
    "avgRating": 4.7,
    "totalReviews": 38,
    "hireRate": "85%",
    "isVerified": true,
    "about": "TechCorp Solutions is a leading...",
    "skills": ["React", "Node.js", "Python"],
    "reviews": [
      {
        "id": "rev_001",
        "freelancerName": "Priya Sharma",
        "freelancerInitials": "PS",
        "rating": 5,
        "comment": "Great employer, clear requirements...",
        "project": "E-commerce Platform",
        "date": "2026-03-20"
      }
    ],
    "activeJobListings": [
      {
        "id": "job_001",
        "title": "React Developer",
        "budget": 3000,
        "budgetType": "Hourly",
        "postedAt": "2026-05-18T10:00:00Z"
      }
    ]
  }
}
```

---

### 6.2 Get Employer's Active Jobs

**`GET /api/v1/employers/:id/jobs`**

Query params: `?page=1&limit=6&status=active`

Response: Paginated list of job objects (same as jobs list).

---

## 7. Blog APIs

### 7.1 List Blog Posts

**`GET /api/v1/blog/posts`**

Query params:
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `page` | integer | `1` | Page number |
| `limit` | integer | `6` | Posts per page |
| `category` | string | `career-tips` | Category slug filter |
| `featured` | boolean | `true` | Featured post only |
| `tag` | string | `freelancing` | Filter by tag |
| `search` | string | `remote work` | Full-text search |

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "post_001",
      "category": "Career Tips",
      "categorySlug": "career-tips",
      "title": "10 Tips for Landing Your First Freelance Job",
      "excerpt": "Breaking into freelancing can be tough...",
      "slug": "10-tips-landing-first-freelance-job",
      "author": "Anjali Mehta",
      "authorRole": "Career Coach",
      "authorEmoji": "👩‍💼",
      "authorAvatarUrl": null,
      "publishedAt": "2026-05-15T09:00:00Z",
      "readTime": "5 min read",
      "featured": true,
      "tags": ["freelancing", "career", "beginners"],
      "coverImageUrl": null,
      "bg": "from-blue-50 to-indigo-100",
      "accent": "blue",
      "badge": "Featured"
    }
  ],
  "pagination": { ... },
  "categories": [
    { "name": "All", "slug": "all", "count": 24 },
    { "name": "Career Tips", "slug": "career-tips", "count": 8 },
    { "name": "Platform Updates", "slug": "platform-updates", "count": 4 }
  ]
}
```

---

### 7.2 Get Blog Post Detail

**`GET /api/v1/blog/posts/:slug`**

Response `200`:
```json
{
  "success": true,
  "data": {
    "id": "post_001",
    "title": "10 Tips for Landing Your First Freelance Job",
    "slug": "10-tips-landing-first-freelance-job",
    "content": "Full HTML/markdown content...",
    "category": "Career Tips",
    "tags": ["freelancing", "career"],
    "author": "Anjali Mehta",
    "authorRole": "Career Coach",
    "publishedAt": "2026-05-15T09:00:00Z",
    "readTime": "5 min read",
    "coverImageUrl": null,
    "relatedPosts": [ { "id": "post_002", "title": "...", "slug": "..." } ]
  }
}
```

---

### 7.3 Newsletter Subscription

**`POST /api/v1/blog/newsletter/subscribe`**

Request body:
```json
{ "email": "user@example.com" }
```

Response `200`:
```json
{ "success": true, "message": "You've been subscribed to our newsletter!" }
```

Errors:
- `409 ALREADY_SUBSCRIBED`

---

## 8. Contact API

### 8.1 Submit Contact Form

**`POST /api/v1/contact`**

Request body:
```json
{
  "name": "string (required, 2–100 chars)",
  "email": "string (required, valid email)",
  "phone": "string (optional, 10-digit)",
  "department": "string (required, one of: General, Technical Support, Billing, Partnerships, Press, Careers, Legal)",
  "subject": "string (required, 5–200 chars)",
  "message": "string (required, 20–2000 chars)"
}
```

Response `200`:
```json
{
  "success": true,
  "data": {
    "ticketId": "TKT-2026-05201234",
    "estimatedResponseTime": "24–48 hours"
  },
  "message": "Message sent! We'll get back to you within 24–48 hours."
}
```

Rate limiting: Max 3 submissions per IP per hour.

---

## 9. Common / Lookup APIs

### 9.1 Get All Categories

**`GET /api/v1/public/categories/all`**

Response `200`:
```json
{
  "success": true,
  "data": [
    {
      "id": "cat_webdev",
      "name": "Web Development",
      "slug": "web-development",
      "icon": "💻",
      "freelancerCount": 8420,
      "jobCount": 342,
      "topSkills": ["React", "Node.js", "TypeScript"],
      "color": "blue"
    }
  ]
}
```

---

### 9.2 Skills Autocomplete

**`GET /api/v1/public/skills/autocomplete`**

Query params: `?q=rea&limit=10`

Response `200`:
```json
{
  "success": true,
  "data": ["React", "React Native", "React Query", "React Router"]
}
```

---

### 9.3 Industries Lookup

**`GET /api/v1/public/industries`**

Response `200`:
```json
{
  "success": true,
  "data": [
    "Technology", "Finance", "Healthcare", "Education",
    "E-commerce", "Media", "Manufacturing", "Real Estate",
    "Marketing", "Other"
  ]
}
```

---

### 9.4 Search (Global)

**`GET /api/v1/search`**

Query params: `?q=react+developer&type=jobs|freelancers|all&limit=5`

Response `200`:
```json
{
  "success": true,
  "data": {
    "jobs": [ { "id": "job_001", "title": "React Developer", "budget": 3000, "budgetType": "Hourly" } ],
    "freelancers": [ { "id": "fl_001", "name": "Priya Sharma", "role": "Full Stack Developer" } ]
  }
}
```

---

## 10. Data Models Reference

### Job Object (Full)
| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Unique identifier |
| `title` | string | Job title |
| `company` | string | Employer name |
| `companyId` | string | FK to employer |
| `location` | string | City or "Remote" |
| `description` | string | Short description |
| `fullDescription` | string | Long markdown description |
| `responsibilities` | string[] | List of responsibilities |
| `requirements` | string[] | List of requirements |
| `budget` | integer | Amount in ₹ |
| `budgetType` | enum | Hourly / Weekly / Monthly / Fixed |
| `workMode` | enum | Remote / On-site / Hybrid |
| `experience` | enum | Entry / Mid / Senior / Expert |
| `rating` | float | Employer rating (1–5) |
| `reviewCount` | integer | Number of employer reviews |
| `skills` | string[] | Required skills |
| `postedAt` | datetime | ISO 8601 |
| `duration` | string | "3 months", "Ongoing" |
| `initials` | string | 2-letter company initials |
| `avatarColor` | string | Tailwind color name |
| `isVerified` | boolean | Verified employer |
| `isFeatured` | boolean | Featured/promoted job |
| `applicants` | integer | Total applicants |
| `deadline` | date | Application deadline |
| `perks` | string[] | Job perks/benefits |

### Freelancer Object (Full)
| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Unique identifier |
| `name` | string | Display name |
| `role` | string | Professional title |
| `initials` | string | 2-letter initials |
| `avatarColor` | string | Tailwind color name |
| `avatarUrl` | string? | Profile photo URL |
| `rating` | float | 1–5 rating |
| `reviewCount` | integer | Total reviews |
| `hourlyRate` | integer | ₹ per hour |
| `category` | string | Primary category |
| `skills` | string[] | Skills list |
| `available` | boolean | Currently available |
| `location` | string | City, Country |
| `experience` | enum | Entry / Mid / Senior / Expert |
| `bio` | string | Short bio |
| `completedJobs` | integer | Total completed jobs |
| `successRate` | integer | 0–100% |
| `responseTime` | string | "< 2 hours" |
| `languages` | string[] | Languages spoken |
| `education` | string | Education summary |
| `portfolio` | object[] | Portfolio items |
| `testimonials` | object[] | Client testimonials |

### Employer Object (Full)
| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Unique identifier |
| `name` | string | Company name |
| `initials` | string | 2-letter initials |
| `avatarColor` | string | Tailwind color name |
| `logoUrl` | string? | Company logo URL |
| `tagline` | string | Short company tagline |
| `location` | string | City, Country |
| `memberSince` | date | Registration date |
| `website` | string? | Company URL |
| `industry` | string | Industry name |
| `companySize` | string | "1-10", "51-200" etc. |
| `totalSpent` | integer | Total ₹ spent |
| `totalJobs` | integer | Total jobs posted |
| `activeJobs` | integer | Currently open jobs |
| `avgRating` | float | Average rating from freelancers |
| `totalReviews` | integer | Total reviews received |
| `hireRate` | string | "85%" |
| `isVerified` | boolean | Verified business |
| `about` | string | Company description |
| `skills` | string[] | Technologies/skills used |
| `reviews` | object[] | Reviews from freelancers |

---

## 11. Error Codes Reference

| HTTP | Code | Meaning |
|------|------|---------|
| 400 | `VALIDATION_ERROR` | Invalid request body or params |
| 401 | `UNAUTHORIZED` | Missing or invalid token |
| 403 | `FORBIDDEN` | Valid token but insufficient permissions |
| 404 | `NOT_FOUND` | Resource does not exist |
| 409 | `ALREADY_EXISTS` | Duplicate (email, application, save) |
| 410 | `RESOURCE_CLOSED` | Job closed, freelancer unavailable |
| 422 | `UNPROCESSABLE` | Business rule violation |
| 429 | `RATE_LIMITED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Server error |

---

## Quick Reference — Endpoint Summary

| Method | Endpoint | Auth | Page |
|--------|----------|------|------|
| POST | `/api/v1/auth/register/seeker` | No | Register |
| POST | `/api/v1/auth/register/employer` | No | Register |
| POST | `/api/v1/auth/login` | No | Login |
| POST | `/api/v1/auth/logout` | Yes | Any |
| POST | `/api/v1/auth/refresh` | No | Any |
| POST | `/api/v1/auth/verify-email` | No | Email |
| POST | `/api/v1/auth/forgot-password` | No | Login |
| POST | `/api/v1/auth/reset-password` | No | Reset |
| GET | `/api/v1/auth/google` | No | Login |
| GET | `/api/v1/auth/linkedin` | No | Login |
| GET | `/api/v1/public/stats` | No | Homepage |
| GET | `/api/v1/public/categories` | No | Homepage |
| GET | `/api/v1/public/freelancers/featured` | No | Homepage |
| GET | `/api/v1/public/trusted-companies` | No | Homepage |
| GET | `/api/v1/public/team` | No | About Us page |
| GET | `/api/v1/jobs` | No | Jobs page |
| GET | `/api/v1/jobs/:id` | No | Job detail |
| GET | `/api/v1/jobs/:id/related` | No | Job detail |
| POST | `/api/v1/jobs/:id/apply` | Yes (seeker) | Job detail |
| POST | `/api/v1/jobs/:id/save` | Yes | Job detail/list |
| DELETE | `/api/v1/jobs/:id/save` | Yes | Job detail/list |
| GET | `/api/v1/jobs/saved` | Yes (seeker) | Saved jobs |
| GET | `/api/v1/freelancers` | No | Freelancers page |
| GET | `/api/v1/freelancers/:id` | No | Freelancer profile |
| POST | `/api/v1/freelancers/:id/hire` | Yes (employer) | Freelancer profile |
| GET | `/api/v1/freelancers/featured` | No | Hire Talent page |
| GET | `/api/v1/employers/:id` | No | Employer profile |
| GET | `/api/v1/employers/:id/jobs` | No | Employer profile |
| GET | `/api/v1/blog/posts` | No | Blog page |
| GET | `/api/v1/blog/posts/:slug` | No | Blog post |
| POST | `/api/v1/blog/newsletter/subscribe` | No | Blog page |
| POST | `/api/v1/contact` | No | Contact page |
| GET | `/api/v1/public/categories/all` | No | Register/filter |
| GET | `/api/v1/public/skills/autocomplete` | No | Homepage search |
| GET | `/api/v1/public/industries` | No | Register |
| GET | `/api/v1/search` | No | Navbar search |
