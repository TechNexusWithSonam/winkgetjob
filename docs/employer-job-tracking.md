# Employer Job Detail & Tracking Approval — Implementation Steps

Employer-side job detail with accepted applicants, hours-based progress, freelancer tracking, screenshots, and approval workflow.

## Overview

| Step | Feature |
|------|---------|
| 1 | **View Detail** on `/employer/jobs` |
| 2 | Job detail page with full info + accepted applicants |
| 3 | **Total hours required** input (e.g. 30h) |
| 4 | **Progress** = approved hours ÷ total hours × 100 |
| 5 | Per-freelancer live timer + screenshots while tracking |
| 6 | **Approve / Reject** sessions — only approved time counts |
| 7 | **Approve All** pending sessions at once |

---

## Step 1 — Database fields

### `FreelanceJob`
- `totalHoursRequired` — employer-set cap (e.g. `30`)

### `Job` (contract created when applicant is accepted)
- `freelanceJobId` — links contract to the job posting
- `totalHoursRequired` — synced from posting
- `approvedHoursLogged` — only employer-approved tracked time

### `WorkTrackingSession`
- `approvalStatus` — `pending` | `approved` | `rejected`
- `approvedAt`, `approvedBy`

---

## Step 2 — Accept applicant → create contract

When employer accepts an application (`PATCH /api/employer/applications/:id/status`):

- Create `Job` with `freelanceJobId` = posting MongoDB id
- Copy `totalHoursRequired` from posting

---

## Step 3 — Seeker stops tracking

On `PATCH /api/user/work-tracking/sessions/:id/stop`:

- Session → `status: stopped`, `approvalStatus: pending`
- Hours are **not** credited until employer approves

---

## Step 4 — Employer APIs

| Method | Route | Purpose |
|--------|-------|---------|
| `GET` | `/api/employer/jobs/:id/detail` | Full detail + applicants + tracking |
| `PATCH` | `/api/employer/jobs/:id/hours-required` | Set total hours |
| `POST` | `/api/employer/jobs/:id/approve-all-tracking` | Approve all pending sessions |
| `PATCH` | `/api/employer/work-tracking/sessions/:sessionId/approve` | Approve one session |
| `PATCH` | `/api/employer/work-tracking/sessions/:sessionId/reject` | Reject one session |

### Progress formula

```
progressPercent = min(100, round(approvedHours / totalHoursRequired * 100))
```

Job-level progress sums **approved hours across all hired freelancers** vs `totalHoursRequired`.

---

## Step 5 — Frontend pages

| Path | Purpose |
|------|---------|
| `/employer/jobs` | **View Detail** button per job |
| `/employer/jobs/[jobId]` | Detail page (not the edit form) |
| `/employer/jobs/[jobId]/edit` | Existing edit form (unchanged) |

### Detail page sections
1. Job description & skills
2. Hours required input + save
3. Overall progress bar
4. Accepted applicants list
5. Per freelancer: timer, sessions, approve/reject, screenshot grid
6. **Approve All** when pending sessions exist

---

## Step 6 — Testing checklist

1. Employer posts job → seeker applies → employer **Accepts**.
2. Employer opens **View Detail** → sets **30** total hours → Save.
3. Seeker opens contract job → **Track Progress** → runs timer → **Stop**.
4. Employer detail page shows pending session + screenshots.
5. **Approve** session → progress increases (e.g. 2h / 30h ≈ 7%).
6. **Reject** does not add to approved hours.
7. **Approve All** clears all pending sessions.

---

## File map

| File | Role |
|------|------|
| `winkget-backend/models/FreelanceJob.js` | `totalHoursRequired` |
| `winkget-backend/models/Job.js` | `freelanceJobId`, `approvedHoursLogged` |
| `winkget-backend/models/WorkTrackingSession.js` | `approvalStatus` |
| `winkget-backend/utils/jobProgress.js` | Progress calculation |
| `winkget-backend/utils/employerJobDetail.js` | Detail API builder |
| `winkget-backend/controllers/employer/jobsController.js` | detail, hours, approve-all |
| `winkget-backend/controllers/employer/workTrackingController.js` | approve/reject session |
| `winkgetjob/app/employer/jobs/[jobId]/page.tsx` | Detail UI |
