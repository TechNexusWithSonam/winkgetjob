# Work Tracking Timer — Implementation Steps

Seeker-side time tracking on active jobs with a live timer, global header widget, and periodic screenshots saved to the database.

## Overview

| Area | Purpose |
|------|---------|
| Job detail page | **Track Progress** button → modal → Start tracking |
| Timer | Start / Pause / Resume / Stop |
| Global bar | Visible in dashboard header + public `Navbar` while tracking is active |
| Screenshots | Every 30 seconds while **running** (not while paused) |
| Backend | Persist sessions + screenshot images with elapsed time |

---

## Step 1 — Database models (`winkget-backend`)

### `WorkTrackingSession`
- `sessionId` — unique id (`WTS-…`)
- `jobId`, `jobTitle`, `freelancerId`
- `status` — `running` \| `paused` \| `stopped`
- `elapsedSeconds` — accumulated seconds (excludes current run segment until pause/stop)
- `lastResumeAt` — when current run segment started
- `startedAt`, `stoppedAt`

### `WorkTrackingScreenshot`
- `screenshotId` — unique id (`WSS-…`)
- `sessionId`, `jobId`, `freelancerId`
- `elapsedSeconds` — timer value when capture was taken
- `imageBase64` — JPEG data URL / base64 payload
- `capturedAt`

---

## Step 2 — Backend API (`/api/user/work-tracking`)

| Method | Route | Action |
|--------|-------|--------|
| `GET` | `/sessions/active` | Current running/paused session for logged-in seeker |
| `POST` | `/:jobId/sessions/start` | Start tracking (one active session per user) |
| `PATCH` | `/sessions/:sessionId/pause` | Pause timer |
| `PATCH` | `/sessions/:sessionId/resume` | Resume timer |
| `PATCH` | `/sessions/:sessionId/stop` | Stop + save total hours on job |
| `POST` | `/sessions/:sessionId/screenshots` | Save screenshot + elapsed seconds |

**Elapsed calculation (server):**
```
total = elapsedSeconds + (status === 'running' ? now - lastResumeAt : 0)
```

---

## Step 3 — Next.js API proxies (`winkgetjob/app/api/user/work-tracking/…`)

Proxy routes forward to the backend with the seeker `user-token` cookie (same pattern as other `/api/user/*` routes).

---

## Step 4 — Frontend state (`WorkTrackingProvider`)

1. On mount → `GET /api/user/work-tracking/sessions/active`
2. Local 1s tick updates display while `status === 'running'`
3. Every 30s while running → capture page via `html2canvas` → `POST …/screenshots`
4. Expose: `startTracking(job)`, `pauseTracking()`, `resumeTracking()`, `stopTracking()`
5. Persist `sessionId` in `sessionStorage` for quick recovery after navigation

---

## Step 5 — UI components

### `TrackingProgressModal` (job detail page)
- Opened from **Track Progress** button on `/dashboard/jobs/[id]`
- Shows job title + **Start Tracking** (or resume if paused)

### `WorkTrackingBar` (global)
- Shown when session is `running` or `paused`
- Displays `HH:MM:SS`, job title (truncated), Pause/Resume, Stop
- Mounted in:
  - `app/dashboard/layout.tsx` header
  - `app/components/Navbar.tsx` (seekers only)

---

## Step 6 — Job detail page

Add **Track Progress** next to **Submit Work** on `/dashboard/jobs/[id]` for active jobs.

---

## Step 7 — Screenshot capture notes

- Uses `html2canvas` on `document.body` (visible page content)
- JPEG quality ~0.55 to limit payload size
- Skipped when tab is hidden (`document.hidden`)
- Backend rejects empty or oversized payloads (> 2 MB base64)

**Browser limits:** True full-screen capture requires the Screen Capture API and user permission; this implementation captures the rendered page DOM (standard for web apps).

---

## Step 8 — Employer view

| Method | Route | Action |
|--------|-------|--------|
| `GET` | `/api/employer/work-tracking` | List contracts with screenshot counts + live session |
| `GET` | `/api/employer/work-tracking/:jobId` | Screenshot gallery for one job (paginated) |
| `GET` | `/api/employer/work-tracking/screenshots/:screenshotId` | Single screenshot image |

**UI:** `/employer/work-tracking` and `/employer/work-tracking/[jobId]` (sidebar: **Work Progress**).

---

## Step 9 — Testing checklist

1. Log in as seeker with an active job (`JOB-001` / `JB-006` in seed data).
2. Open `/dashboard/jobs/JB-006` → **Track Progress** → **Start Tracking**.
3. Confirm timer appears in dashboard header and on `/jobs` (Navbar).
4. Navigate between dashboard pages — timer continues.
5. **Pause** → timer freezes; screenshots stop.
6. **Resume** → timer continues; screenshots resume every 30s.
7. **Stop** → bar disappears; `hoursLogged` on job increases.
8. Verify MongoDB `worktrackingscreenshots` collection has rows with `elapsedSeconds`.

---

## File map

| File | Role |
|------|------|
| `winkget-backend/models/WorkTrackingSession.js` | Session schema |
| `winkget-backend/models/WorkTrackingScreenshot.js` | Screenshot schema |
| `winkget-backend/controllers/user/workTrackingController.js` | Session + screenshot handlers |
| `winkget-backend/routes/user/workTrackingRoutes.js` | Routes |
| `winkgetjob/lib/workTracking/WorkTrackingProvider.tsx` | Global state + timer + screenshots |
| `winkgetjob/lib/workTracking/format.ts` | `formatElapsed()` helper |
| `winkgetjob/lib/workTracking/captureScreenshot.ts` | html2canvas wrapper |
| `winkgetjob/app/components/WorkTrackingBar.tsx` | Header widget |
| `winkgetjob/app/components/TrackingProgressModal.tsx` | Start-tracking popup |
| `winkgetjob/app/providers.tsx` | Wraps app with `WorkTrackingProvider` |
| `winkgetjob/app/dashboard/jobs/[id]/page.tsx` | Track Progress button |
