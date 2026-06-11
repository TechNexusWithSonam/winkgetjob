# Screenshot & Session Tracking — Implementation Steps

Session-scoped screenshots with full-screen capture, progress time overlay, and employer session detail view.

## Overview

| # | Feature |
|---|---------|
| 1 | Full visible viewport screenshot (entire screen area) |
| 2 | Each screenshot saved under its **tracking session** (`sessionId`) |
| 3 | Employer **View Detail** per session → all screenshots for that session |
| 4 | Each screenshot stores **progress time** (`elapsedSeconds`) + **capture time** (`capturedAt`) |
| 5 | Session detail shows both times under every image |

---

## Step 1 — Full-screen capture (`captureScreenshot.ts`)

Capture priority (first success wins):

1. **Browser tab share** (`getDisplayMedia`) — when user allows tab sharing at start, captures exactly what they see.
2. **`html-to-image`** on `#work-tracking-capture-root` (dashboard layout wrapper).
3. **`html2canvas`** on the same root / `document.body`.

Blank or failed captures are **not saved** (no gray placeholder).

Overlay on every saved image:
- `Tracked: HH:MM:SS` (progress time)
- Wall-clock capture time

JPEG compressed (max width 1920px) before upload.

---

## Step 2 — Session-wise storage (backend)

### `WorkTrackingScreenshot` fields
| Field | Purpose |
|-------|---------|
| `sessionId` | Links screenshot to one tracking session |
| `jobId` | Contract id (e.g. `JB-006`) |
| `freelanceJobId` | Employer job posting id |
| `elapsedSeconds` | Timer value when capture was taken |
| `capturedAt` | Server/client timestamp of capture |
| `imageBase64` | JPEG data URL |

### Upload API
`POST /api/user/work-tracking/sessions/:sessionId/screenshots`

```json
{
  "imageBase64": "data:image/jpeg;base64,...",
  "elapsedSeconds": 125,
  "capturedAt": "2026-06-10T12:30:00.000Z"
}
```

Screenshots are **only** accepted while `session.status === 'running'`.

---

## Step 3 — Employer session list (job detail page)

On `/employer/jobs/[jobId]` each **Tracking Session** row shows:

- Duration, status, approval status
- Screenshot count for that session
- **View Detail** — opens session modal
- **Approve** / **Reject** (stopped + pending only)

---

## Step 4 — Employer session detail API

`GET /api/employer/work-tracking/sessions/:sessionId`

Returns:
- Session metadata (duration, approval, job title)
- Freelancer info
- **All screenshots** for that `sessionId`, sorted by `capturedAt` ascending

Proxy: `/api/employer/work-tracking/sessions/[sessionId]`

---

## Step 5 — Session detail modal (`TrackingSessionDetailModal`)

- Grid of screenshots for the selected session only
- Under each image:
  - **Progress time:** `elapsedSeconds` → `HH:MM:SS`
  - **Captured at:** formatted `capturedAt`
- Click image → full-size lightbox with same metadata
- Approve / Reject buttons when session is pending

---

## Step 6 — Screenshot count per session

Job detail API aggregates:

```javascript
WorkTrackingScreenshot.aggregate([
  { $match: { jobId / freelanceJobId } },
  { $group: { _id: '$sessionId', count: { $sum: 1 } } }
])
```

Each session in the list gets `screenshotCount` from this map.

---

## Step 7 — Testing checklist

1. Seeker starts tracking on a contract job → wait **30+ seconds** → stop.
2. MongoDB: `worktrackingscreenshots` has rows with matching `sessionId`.
3. Employer opens job **View Detail** → sees session with screenshot count > 0.
4. Click **View Detail** on session → all screenshots for that session only.
5. Each screenshot shows progress time + captured at time.
6. Image shows full visible page (header + sidebar + content), not only `main`.
7. Approve/Reject works from session list and session modal.

---

## File map

| File | Role |
|------|------|
| `winkgetjob/lib/workTracking/captureScreenshot.ts` | Full viewport + page capture |
| `winkgetjob/lib/workTracking/WorkTrackingProvider.tsx` | Upload with `capturedAt` |
| `winkget-backend/models/WorkTrackingScreenshot.js` | Schema with `sessionId` |
| `winkget-backend/controllers/user/workTrackingController.js` | Screenshot upload |
| `winkget-backend/controllers/employer/workTrackingController.js` | `getSessionDetail` |
| `winkget-backend/utils/employerJobDetail.js` | Per-session screenshot counts |
| `winkgetjob/app/employer/components/TrackingSessionDetailModal.tsx` | Session screenshot gallery |
| `winkgetjob/app/employer/jobs/[jobId]/page.tsx` | View Detail + Approve/Reject |
