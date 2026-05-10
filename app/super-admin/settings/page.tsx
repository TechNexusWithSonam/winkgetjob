"use client";

import { useState } from "react";

type ToggleSetting = { id: string; label: string; desc: string; enabled: boolean };

const GENERAL_INITIAL = {
  siteName: "WinkGetJob",
  supportEmail: "support@winkgetjob.com",
  maxEscrowLimit: "1000000",
  platformFee: "2.5",
  maintenanceMode: false,
  registrationOpen: true,
};

const FEATURE_TOGGLES_INITIAL: ToggleSetting[] = [
  { id: "escrow", label: "Escrow Payments", desc: "Enable escrow-based payment protection for contracts", enabled: true },
  { id: "disputes", label: "Dispute System", desc: "Allow users to raise and manage contract disputes", enabled: true },
  { id: "work_tracking", label: "Work Tracking", desc: "Enable time and milestone tracking for freelancers", enabled: true },
  { id: "reviews", label: "Review System", desc: "Allow employers and freelancers to leave reviews", enabled: true },
  { id: "crypto", label: "Crypto Payments", desc: "Accept cryptocurrency as payment method", enabled: false },
  { id: "ai_matching", label: "AI Job Matching", desc: "Use AI to match jobs to freelancer profiles", enabled: false },
  { id: "bulk_hiring", label: "Bulk Hiring", desc: "Allow employers to hire multiple freelancers at once", enabled: false },
];

const SECURITY_INITIAL = {
  enforce2FA: true,
  sessionTimeout: "60",
  maxLoginAttempts: "5",
  auditRetentionDays: "365",
  ipWhitelist: "",
};

const INTEGRATIONS_INITIAL: ToggleSetting[] = [
  { id: "razorpay", label: "Razorpay", desc: "Payment gateway for card, UPI, and net banking", enabled: true },
  { id: "sendgrid", label: "SendGrid", desc: "Transactional email delivery", enabled: true },
  { id: "twilio", label: "Twilio SMS", desc: "SMS notifications and OTP delivery", enabled: true },
  { id: "slack_alerts", label: "Slack Alerts", desc: "Send critical platform alerts to Slack channel", enabled: false },
  { id: "sentry", label: "Sentry", desc: "Error monitoring and performance tracking", enabled: false },
];

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        enabled ? "bg-violet-600" : "bg-slate-200"
      }`}
    >
      <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform ${
        enabled ? "translate-x-6" : "translate-x-1"
      }`} />
    </button>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h2 className="font-bold text-slate-800">{title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const [general, setGeneral] = useState(GENERAL_INITIAL);
  const [features, setFeatures] = useState(FEATURE_TOGGLES_INITIAL);
  const [security, setSecurity] = useState(SECURITY_INITIAL);
  const [integrations, setIntegrations] = useState(INTEGRATIONS_INITIAL);
  const [saved, setSaved] = useState(false);
  const [confirmToggle, setConfirmToggle] = useState<{ id: string; label: string; willEnable: boolean } | null>(null);

  function saveAll() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function toggleFeature(id: string) {
    const feat = features.find((f) => f.id === id);
    if (!feat) return;
    if (feat.enabled) {
      setConfirmToggle({ id, label: feat.label, willEnable: false });
    } else {
      setFeatures((prev) => prev.map((f) => f.id === id ? { ...f, enabled: true } : f));
    }
  }

  function confirmDisable() {
    if (!confirmToggle) return;
    setFeatures((prev) => prev.map((f) => f.id === confirmToggle.id ? { ...f, enabled: false } : f));
    setConfirmToggle(null);
  }

  function toggleIntegration(id: string) {
    setIntegrations((prev) => prev.map((i) => i.id === id ? { ...i, enabled: !i.enabled } : i));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">System Settings</h1>
          <p className="text-sm text-slate-400 mt-0.5">Global platform configuration — changes take effect immediately</p>
        </div>
        <button
          onClick={saveAll}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-sm ${
            saved ? "bg-emerald-600" : "bg-violet-600 hover:bg-violet-700"
          }`}
        >
          {saved ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              Saved
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
              Save All Settings
            </>
          )}
        </button>
      </div>

      {/* General */}
      <Section title="Application Configuration" subtitle="Core platform identity and financial parameters">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { key: "siteName" as const, label: "Platform Name" },
            { key: "supportEmail" as const, label: "Support Email" },
            { key: "platformFee" as const, label: "Platform Fee (%)" },
            { key: "maxEscrowLimit" as const, label: "Max Escrow Limit (₹)" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
              <input
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                value={general[key]}
                onChange={(e) => setGeneral((p) => ({ ...p, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl flex-1">
            <div>
              <p className="text-sm font-semibold text-slate-800">Maintenance Mode</p>
              <p className="text-xs text-slate-400">Blocks all user access and shows a maintenance page</p>
            </div>
            <Toggle enabled={general.maintenanceMode} onChange={() => setGeneral((p) => ({ ...p, maintenanceMode: !p.maintenanceMode }))} />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl flex-1">
            <div>
              <p className="text-sm font-semibold text-slate-800">Open Registration</p>
              <p className="text-xs text-slate-400">Allow new users to create accounts</p>
            </div>
            <Toggle enabled={general.registrationOpen} onChange={() => setGeneral((p) => ({ ...p, registrationOpen: !p.registrationOpen }))} />
          </div>
        </div>

        {general.maintenanceMode && (
          <div className="mt-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
            <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
            <p className="text-xs font-semibold text-red-700">Maintenance mode is ON — the platform is inaccessible to all users</p>
          </div>
        )}
      </Section>

      {/* Feature toggles */}
      <Section title="Feature Toggles" subtitle="Enable or disable platform features globally">
        <div className="space-y-3">
          {features.map((feat) => (
            <div key={feat.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-slate-800">{feat.label}</p>
                <p className="text-xs text-slate-400">{feat.desc}</p>
              </div>
              <div className="flex items-center gap-2 ml-4 shrink-0">
                <span className={`text-xs font-bold ${feat.enabled ? "text-emerald-600" : "text-slate-400"}`}>
                  {feat.enabled ? "On" : "Off"}
                </span>
                <Toggle enabled={feat.enabled} onChange={() => toggleFeature(feat.id)} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Security */}
      <Section title="Security Settings" subtitle="Authentication, sessions, and access control">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { key: "sessionTimeout" as const, label: "Session Timeout (minutes)" },
            { key: "maxLoginAttempts" as const, label: "Max Login Attempts" },
            { key: "auditRetentionDays" as const, label: "Audit Log Retention (days)" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
              <input
                type="number"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                value={security[key]}
                onChange={(e) => setSecurity((p) => ({ ...p, [key]: e.target.value }))}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">IP Whitelist (comma-separated)</label>
            <input
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="e.g. 192.168.1.1, 10.0.0.0/24"
              value={security.ipWhitelist}
              onChange={(e) => setSecurity((p) => ({ ...p, ipWhitelist: e.target.value }))}
            />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div>
            <p className="text-sm font-semibold text-slate-800">Enforce 2FA for All Admins</p>
            <p className="text-xs text-slate-400">Require two-factor authentication for every admin login</p>
          </div>
          <Toggle enabled={security.enforce2FA} onChange={() => setSecurity((p) => ({ ...p, enforce2FA: !p.enforce2FA }))} />
        </div>
      </Section>

      {/* Integrations */}
      <Section title="Integrations" subtitle="Third-party service connections">
        <div className="space-y-3">
          {integrations.map((intg) => (
            <div key={intg.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${intg.enabled ? "bg-violet-100 text-violet-700" : "bg-slate-200 text-slate-400"}`}>
                  {intg.label.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{intg.label}</p>
                  <p className="text-xs text-slate-400">{intg.desc}</p>
                </div>
              </div>
              <Toggle enabled={intg.enabled} onChange={() => toggleIntegration(intg.id)} />
            </div>
          ))}
        </div>
      </Section>

      {/* Confirm disable modal */}
      {confirmToggle && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setConfirmToggle(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1">Disable {confirmToggle.label}?</h3>
            <p className="text-sm text-slate-500 text-center mb-6">This will immediately turn off this feature for all users across the platform.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmToggle(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={confirmDisable} className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-sm font-semibold transition-colors">Disable</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
