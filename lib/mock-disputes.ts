export type DisputeStatus = "Open" | "Under Review" | "Resolved" | "Escalated";
export type Resolution = "Release to Freelancer" | "Refund to Employer" | "Split Payment";

export interface DisputeTimeline {
  label: string;
  completed: boolean;
  date: string | null;
}

export interface MockDispute {
  id: string;
  contract_title: string;
  contract_id: string;
  employer_name: string;
  freelancer_name: string;
  amount_inr: number;
  raised_at: string;
  status: DisputeStatus;
  reason: string;
  is_escalated: boolean;
  resolution: Resolution | null;
  resolved_by: string | null;
  resolved_at: string | null;
  timeline: DisputeTimeline[];
}

function timeline(steps: [string, string | null][]): DisputeTimeline[] {
  let done = true;
  return steps.map(([label, date]) => {
    if (!date) done = false;
    return { label, completed: date !== null, date };
  });
}

export const mockDisputes: MockDispute[] = [
  {
    id: "DSP-1001",
    contract_title: "E-Commerce Website Redesign",
    contract_id: "CNT-4821",
    employer_name: "BuildCraft Ops",
    freelancer_name: "Rahul Sharma",
    amount_inr: 85000,
    raised_at: "2026-06-15T09:00:00Z",
    status: "Open",
    reason: "Freelancer delivered a design that does not match the agreed wireframes. Key sections like the product carousel and checkout flow are missing. Multiple revision requests have been ignored over the past two weeks.",
    is_escalated: false,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "15 Jun 2026"],
      ["Admin Notified", "15 Jun 2026"],
      ["Under Review", null],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1002",
    contract_title: "React Native Mobile App",
    contract_id: "CNT-3917",
    employer_name: "TechVision HR",
    freelancer_name: "Priya Verma",
    amount_inr: 120000,
    raised_at: "2026-06-10T14:30:00Z",
    status: "Under Review",
    reason: "Employer is withholding payment claiming bugs in the app. Freelancer asserts all agreed features were delivered and approved in the demo. Employer has not provided a specific bug report despite two weeks passing.",
    is_escalated: false,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "10 Jun 2026"],
      ["Admin Notified", "10 Jun 2026"],
      ["Under Review", "12 Jun 2026"],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1003",
    contract_title: "Logo & Brand Identity Pack",
    contract_id: "CNT-5102",
    employer_name: "PixelPerfect Media",
    freelancer_name: "Anjali Krishnan",
    amount_inr: 18500,
    raised_at: "2026-06-08T10:00:00Z",
    status: "Resolved",
    reason: "Employer claims the delivered logo files are low resolution and unusable for print. Freelancer confirms high-res files were sent via email link that expired.",
    is_escalated: false,
    resolution: "Release to Freelancer",
    resolved_by: "Raj Kumar",
    resolved_at: "2026-06-12T11:00:00Z",
    timeline: timeline([
      ["Dispute Raised", "8 Jun 2026"],
      ["Admin Notified", "8 Jun 2026"],
      ["Under Review", "9 Jun 2026"],
      ["Resolution Decision", "12 Jun 2026"],
    ]),
  },
  {
    id: "DSP-1004",
    contract_title: "SEO Audit & Content Strategy",
    contract_id: "CNT-4430",
    employer_name: "NextGen Tech",
    freelancer_name: "Kiran Rao",
    amount_inr: 32000,
    raised_at: "2026-06-05T08:45:00Z",
    status: "Escalated",
    reason: "Freelancer has gone unresponsive for 10 days after receiving 50% advance payment. Deliverables were due on June 1st. No communication despite multiple attempts via platform chat and email.",
    is_escalated: true,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "5 Jun 2026"],
      ["Admin Notified", "5 Jun 2026"],
      ["Under Review", "6 Jun 2026"],
      ["Escalated to Senior Admin", "8 Jun 2026"],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1005",
    contract_title: "Backend API Development",
    contract_id: "CNT-3788",
    employer_name: "DataDriven Co",
    freelancer_name: "Rohan Desai",
    amount_inr: 95000,
    raised_at: "2026-06-01T12:00:00Z",
    status: "Resolved",
    reason: "Scope disagreement — employer added 6 extra API endpoints after the contract was signed without adjusting payment. Freelancer declined to proceed without additional compensation.",
    is_escalated: false,
    resolution: "Split Payment",
    resolved_by: "Divya Menon",
    resolved_at: "2026-06-07T16:30:00Z",
    timeline: timeline([
      ["Dispute Raised", "1 Jun 2026"],
      ["Admin Notified", "1 Jun 2026"],
      ["Under Review", "2 Jun 2026"],
      ["Resolution Decision", "7 Jun 2026"],
    ]),
  },
  {
    id: "DSP-1006",
    contract_title: "Social Media Content Calendar",
    contract_id: "CNT-5291",
    employer_name: "Zara Studios",
    freelancer_name: "Pooja Iyer",
    amount_inr: 14000,
    raised_at: "2026-06-18T07:30:00Z",
    status: "Open",
    reason: "Employer says content quality is below what was shown in the freelancer's portfolio. Requesting full refund. Freelancer delivered all 30 posts on time and denies the quality claim.",
    is_escalated: false,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "18 Jun 2026"],
      ["Admin Notified", "18 Jun 2026"],
      ["Under Review", null],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1007",
    contract_title: "Data Dashboard (Power BI)",
    contract_id: "CNT-4004",
    employer_name: "HireHub Solutions",
    freelancer_name: "Manish Pillai",
    amount_inr: 55000,
    raised_at: "2026-05-28T09:15:00Z",
    status: "Resolved",
    reason: "Freelancer billed for 40 hours but employer estimates only 20 hours of actual work based on deliverable complexity. Accusing time inflation.",
    is_escalated: false,
    resolution: "Refund to Employer",
    resolved_by: "Raj Kumar",
    resolved_at: "2026-06-03T14:00:00Z",
    timeline: timeline([
      ["Dispute Raised", "28 May 2026"],
      ["Admin Notified", "28 May 2026"],
      ["Under Review", "29 May 2026"],
      ["Resolution Decision", "3 Jun 2026"],
    ]),
  },
  {
    id: "DSP-1008",
    contract_title: "UI/UX Design — SaaS Dashboard",
    contract_id: "CNT-5573",
    employer_name: "Cloudify Systems",
    freelancer_name: "Neha Gupta",
    amount_inr: 72000,
    raised_at: "2026-06-14T11:00:00Z",
    status: "Under Review",
    reason: "Employer cancelled the contract mid-way citing budget cuts and is demanding a refund of the full advance. Freelancer has completed 60% of the work and is requesting proportional payment.",
    is_escalated: false,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "14 Jun 2026"],
      ["Admin Notified", "14 Jun 2026"],
      ["Under Review", "15 Jun 2026"],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1009",
    contract_title: "Python Automation Scripts",
    contract_id: "CNT-3344",
    employer_name: "SkillForge Ltd",
    freelancer_name: "Deepak Nair",
    amount_inr: 28000,
    raised_at: "2026-06-17T15:45:00Z",
    status: "Escalated",
    reason: "Scripts delivered contain critical bugs causing data corruption in production. Employer has submitted error logs. Freelancer claims the bugs are due to the employer's non-standard server environment.",
    is_escalated: true,
    resolution: null,
    resolved_by: null,
    resolved_at: null,
    timeline: timeline([
      ["Dispute Raised", "17 Jun 2026"],
      ["Admin Notified", "17 Jun 2026"],
      ["Under Review", "17 Jun 2026"],
      ["Escalated to Senior Admin", "18 Jun 2026"],
      ["Resolution Decision", null],
    ]),
  },
  {
    id: "DSP-1010",
    contract_title: "WordPress Plugin Development",
    contract_id: "CNT-4667",
    employer_name: "BuildCraft Ops",
    freelancer_name: "Vikram Chauhan",
    amount_inr: 41000,
    raised_at: "2026-05-20T10:30:00Z",
    status: "Resolved",
    reason: "Plugin was delivered but broke compatibility with the employer's existing theme after a WordPress update one week after delivery. Employer claims the freelancer should fix it for free.",
    is_escalated: false,
    resolution: "Split Payment",
    resolved_by: "Divya Menon",
    resolved_at: "2026-05-27T13:00:00Z",
    timeline: timeline([
      ["Dispute Raised", "20 May 2026"],
      ["Admin Notified", "20 May 2026"],
      ["Under Review", "21 May 2026"],
      ["Resolution Decision", "27 May 2026"],
    ]),
  },
];

export function getDisputeCounts() {
  return {
    open:         mockDisputes.filter((d) => d.status === "Open").length,
    under_review: mockDisputes.filter((d) => d.status === "Under Review").length,
    escalated:    mockDisputes.filter((d) => d.status === "Escalated").length,
    resolved:     mockDisputes.filter((d) => d.status === "Resolved").length,
  };
}

export function resolveDispute(id: string, resolution: Resolution, notes: string): MockDispute | null {
  const d = mockDisputes.find((x) => x.id === id);
  if (!d) return null;
  d.status = "Resolved";
  d.resolution = resolution;
  d.resolved_by = "Raj Kumar";
  d.resolved_at = new Date().toISOString();
  const last = d.timeline[d.timeline.length - 1];
  if (last) { last.completed = true; last.date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  return d;
}

export function escalateDispute(id: string): MockDispute | null {
  const d = mockDisputes.find((x) => x.id === id);
  if (!d) return null;
  d.status = "Escalated";
  d.is_escalated = true;
  const escalateStep = { label: "Escalated to Senior Admin", completed: true, date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) };
  const resolutionStep = d.timeline.find((t) => t.label === "Resolution Decision");
  if (resolutionStep) {
    d.timeline.splice(d.timeline.indexOf(resolutionStep), 0, escalateStep);
  } else {
    d.timeline.push(escalateStep);
  }
  return d;
}
