# Employer Job Tracking Sessions

Step-by-step guide for the unified **Tracking Sessions** table on the employer job detail page (`/employer/jobs/[jobId]`).

## Overview

All tracking sessions for a freelance job are shown in **one table** (not split per freelancer). Employers can filter, paginate, view screenshots, and approve or reject sessions with an optional reason.

---

## Step 1 — Job-wide sessions API

**Endpoint:** `GET /api/employer/jobs/:jobId/tracking-sessions`

**Query parameters:**

| Param | Values | Description |
|-------|--------|-------------|
| `freelancerId` | `all` or seeker user id | Filter by freelancer |
| `fromDate` | `YYYY-MM-DD` | Sessions started on or after this date |
| `toDate` | `YYYY-MM-DD` | Sessions started on or before this date |
| `approvalStatus` | `all`, `approved`, `not_approved` | Approval filter |
| `page` | number (default 1) | Page number |
| `limit` | number (default 10, max 50) | Rows per page |

**Response:**

```json
{
  "success": true,
  "sessions": [
    {
      "sessionId": "WTS-001",
      "freelancerId": "USR-013",
      "freelancerName": "Shivam",
      "status": "stopped",
      "approvalStatus": "pending",
      "elapsedSeconds": 93,
      "screenshotCount": 4,
      "approvalReason": null
    }
  ],
  "freelancers": [{ "seekerId": "USR-013", "name": "Shivam" }],
  "pagination": { "page": 1, "limit": 10, "total": 4, "totalPages": 1 }
}
```

**Backend files:**

- `winkget-backend/utils/employerJobDetail.js` — `listJobTrackingSessions()`
- `winkget-backend/controllers/employer/jobsController.js` — `getJobTrackingSessions`
- `winkget-backend/routes/employer/jobsRoutes.js` — route registration

---

## Step 2 — Unified table UI

**Component:** `winkgetjob/app/employer/components/JobTrackingSessionsTable.tsx`

Placed on the job detail page below freelancer progress cards.

**Columns:**

1. User Name
2. Session Time
3. Session Running Status
4. Session Approved Status
5. Number Of Screenshots
6. Actions (View Detail, Approve, Reject)

---

## Step 3 — Filters

Above the table:

1. **Freelancer dropdown** — “All users” + every accepted applicant on this job
2. **From date** / **To date** — filters by session `startedAt`
3. **Approval status** — All / Approved / Not approved (`pending` + `rejected`)

Click **Apply filters** to load. **Clear** resets all filters.

---

## Step 4 — Pagination

- 10 sessions per page (default)
- Previous / Next at the bottom of the table
- Shows `Page X of Y · N sessions`

---

## Step 5 — View Detail & screenshots

**View Detail** opens `TrackingSessionDetailModal`:

- All screenshots for that session
- Click a screenshot → lightbox with left/right arrows
- Shows approval reason if one was saved

---

## Step 6 — Approve / Reject confirmation modal

Clicking **Approve** or **Reject** opens `TrackingSessionActionModal`:

1. Confirmation message: *Are you sure you want to approve or reject this tracking session?*
2. Optional **reason** textarea
3. Action buttons depend on current status:

| Current status | Buttons shown |
|----------------|---------------|
| `pending` | Approve + Reject |
| `approved` | Reject only |
| `rejected` | Approve only |

**API:**

- `PATCH /api/employer/work-tracking/sessions/:sessionId/approve` — body: `{ "reason": "..." }`
- `PATCH /api/employer/work-tracking/sessions/:sessionId/reject` — body: `{ "reason": "..." }`

Reason is stored on `WorkTrackingSession.approvalReason`.

Rejecting an already-approved session removes credited hours from job progress.

---

## Step 7 — Frontend proxy route

`winkgetjob/app/api/employer/jobs/[jobId]/tracking-sessions/route.ts` proxies to the backend with employer auth.

---

## Step 8 — Test checklist

1. Open `/employer/jobs/[freelanceJobId]` as employer.
2. Confirm **Tracking Sessions** table lists sessions from all freelancers on the job.
3. Filter by one freelancer → only their sessions appear.
4. Set date range → sessions outside range are hidden.
5. Filter **Not approved** → only `pending` and `rejected` sessions.
6. Go to page 2 when more than 10 sessions exist.
7. Click **View Detail** → screenshots and lightbox work.
8. Click **Approve** on a pending session → modal → submit with reason → status becomes `approved`.
9. Click **Reject** on approved session → modal → only Reject button → hours deducted.
10. Click **Approve** on rejected session → modal → only Approve button.

---

## Related files

| Area | Path |
|------|------|
| Job detail page | `winkgetjob/app/employer/jobs/[jobId]/page.tsx` |
| Sessions table | `winkgetjob/app/employer/components/JobTrackingSessionsTable.tsx` |
| Action modal | `winkgetjob/app/employer/components/TrackingSessionActionModal.tsx` |
| Detail modal | `winkgetjob/app/employer/components/TrackingSessionDetailModal.tsx` |
| Session model | `winkget-backend/models/WorkTrackingSession.js` |
| Approve/reject | `winkget-backend/controllers/employer/workTrackingController.js` |
