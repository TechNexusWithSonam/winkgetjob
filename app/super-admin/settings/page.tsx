"use client";

import { useEffect, useState, useCallback } from "react";

interface ToggleSetting { id: string; label: string; enabled: boolean }

interface GeneralSettings {
  site_name: string;
  support_email: string;
  platform_fee_percent: number;
  max_escrow_limit_inr: number;
  maintenance_mode: boolean;
  registration_open: boolean;
}

interface SecuritySettings {
  enforce_2fa: boolean;
  session_timeout_minutes: number;
  max_login_attempts: number;
  audit_retention_days: number;
  ip_whitelist: string[];
}

interface PaymentGatewaySettings {
  razorpay_key_id: string;
  razorpay_key_secret: string;
  razorpay_key_secret_set: boolean;
  razorpay_source: "env" | "database" | "none";
}

interface AllSettings {
  general: GeneralSettings;
  features: ToggleSetting[];
  security: SecuritySettings;
  integrations: ToggleSetting[];
  payment_gateway: PaymentGatewaySettings;
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${enabled ? "bg-violet-600" : "bg-slate-200"}`}
    >
      <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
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

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<AllSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmToggle, setConfirmToggle] = useState<{ id: string; label: string } | null>(null);

  const loadSettings = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/settings")
      .then((r) => r.json())
      .then((data) => { setSettings(data); setLoading(false); });
  }, []);

  useEffect(() => { loadSettings(); }, [loadSettings]);

  async function saveAll() {
    if (!settings) return;
    setSaving(true);
    await fetch("/api/super-admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function toggleFeature(id: string) {
    if (!settings) return;
    const feat = settings.features.find((f) => f.id === id);
    if (!feat) return;
    if (feat.enabled) {
      setConfirmToggle({ id, label: feat.label });
    } else {
      await fetch(`/api/super-admin/settings/feature/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: true }),
      });
      setSettings((prev) => prev ? { ...prev, features: prev.features.map((f) => f.id === id ? { ...f, enabled: true } : f) } : prev);
    }
  }

  async function confirmDisable() {
    if (!confirmToggle || !settings) return;
    await fetch(`/api/super-admin/settings/feature/${confirmToggle.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: false }),
    });
    setSettings((prev) => prev ? { ...prev, features: prev.features.map((f) => f.id === confirmToggle.id ? { ...f, enabled: false } : f) } : prev);
    setConfirmToggle(null);
  }

  function setGeneral(key: keyof GeneralSettings, value: string | boolean | number) {
    setSettings((prev) => prev ? { ...prev, general: { ...prev.general, [key]: value } } : prev);
  }

  function setSecurity(key: keyof SecuritySettings, value: string | boolean | number | string[]) {
    setSettings((prev) => prev ? { ...prev, security: { ...prev.security, [key]: value } } : prev);
  }

  function toggleIntegration(id: string) {
    setSettings((prev) => prev ? { ...prev, integrations: prev.integrations.map((i) => i.id === id ? { ...i, enabled: !i.enabled } : i) } : prev);
  }

  function setPaymentGateway(key: "razorpay_key_id" | "razorpay_key_secret", value: string) {
    setSettings((prev) => prev ? { ...prev, payment_gateway: { ...prev.payment_gateway, [key]: value } } : prev);
  }

  if (loading || !settings) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-40" />)}
      </div>
    );
  }

  const { general, features, security, integrations, payment_gateway } = settings;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">System Settings</h1>
          <p className="text-sm text-slate-400 mt-0.5">Global platform configuration — changes take effect immediately</p>
        </div>
        <button
          onClick={saveAll}
          disabled={saving}
          className={`self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-sm disabled:opacity-60 ${saved ? "bg-emerald-600" : "bg-violet-600 hover:bg-violet-700"}`}
        >
          {saved ? (
            <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved</>
          ) : saving ? (
            "Saving…"
          ) : (
            <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>Save All Settings</>
          )}
        </button>
      </div>

      {/* General */}
      <Section title="Application Configuration" subtitle="Core platform identity and financial parameters">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {([
            { key: "site_name" as const, label: "Platform Name" },
            { key: "support_email" as const, label: "Support Email" },
            { key: "platform_fee_percent" as const, label: "Platform Fee (%)" },
            { key: "max_escrow_limit_inr" as const, label: "Max Escrow Limit (₹)" },
          ]).map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
              <input
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                value={String(general[key])}
                onChange={(e) => setGeneral(key, e.target.value)}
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
            <Toggle enabled={general.maintenance_mode} onChange={() => setGeneral("maintenance_mode", !general.maintenance_mode)} />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl flex-1">
            <div>
              <p className="text-sm font-semibold text-slate-800">Open Registration</p>
              <p className="text-xs text-slate-400">Allow new users to create accounts</p>
            </div>
            <Toggle enabled={general.registration_open} onChange={() => setGeneral("registration_open", !general.registration_open)} />
          </div>
        </div>
        {general.maintenance_mode && (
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
              <p className="text-sm font-semibold text-slate-800">{feat.label}</p>
              <div className="flex items-center gap-2 ml-4 shrink-0">
                <span className={`text-xs font-bold ${feat.enabled ? "text-emerald-600" : "text-slate-400"}`}>{feat.enabled ? "On" : "Off"}</span>
                <Toggle enabled={feat.enabled} onChange={() => toggleFeature(feat.id)} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Security */}
      <Section title="Security Settings" subtitle="Authentication, sessions, and access control">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {([
            { key: "session_timeout_minutes" as const, label: "Session Timeout (minutes)" },
            { key: "max_login_attempts" as const, label: "Max Login Attempts" },
            { key: "audit_retention_days" as const, label: "Audit Log Retention (days)" },
          ]).map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
              <input
                type="number"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                value={security[key]}
                onChange={(e) => setSecurity(key, Number(e.target.value))}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">IP Whitelist (comma-separated)</label>
            <input
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="e.g. 192.168.1.1, 10.0.0.0/24"
              value={security.ip_whitelist.join(", ")}
              onChange={(e) => setSecurity("ip_whitelist", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
            />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div>
            <p className="text-sm font-semibold text-slate-800">Enforce 2FA for All Admins</p>
            <p className="text-xs text-slate-400">Require two-factor authentication for every admin login</p>
          </div>
          <Toggle enabled={security.enforce_2fa} onChange={() => setSecurity("enforce_2fa", !security.enforce_2fa)} />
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
                <p className="text-sm font-semibold text-slate-800">{intg.label}</p>
              </div>
              <Toggle enabled={intg.enabled} onChange={() => toggleIntegration(intg.id)} />
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-800">Razorpay Credentials</h3>
            {payment_gateway.razorpay_source === "env" ? (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">Using backend .env</span>
            ) : payment_gateway.razorpay_source === "database" ? (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">Configured (saved here)</span>
            ) : (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-600">Not configured</span>
            )}
          </div>
          <p className="text-xs text-slate-400 mb-4">
            {payment_gateway.razorpay_source === "env"
              ? "RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are set in the backend .env and take priority over the values below."
              : "No RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET found in the backend .env — save keys here instead so wallet recharges work without redeploying."}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Razorpay Key ID</label>
              <input
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="rzp_live_xxxxxxxxxxxx"
                value={payment_gateway.razorpay_key_id}
                onChange={(e) => setPaymentGateway("razorpay_key_id", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Razorpay Key Secret</label>
              <input
                type="password"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder={payment_gateway.razorpay_key_secret_set ? "•••••••• (unchanged)" : "Enter key secret"}
                value={payment_gateway.razorpay_key_secret === "••••••••" ? "" : payment_gateway.razorpay_key_secret}
                onChange={(e) => setPaymentGateway("razorpay_key_secret", e.target.value)}
              />
              <p className="text-xs text-slate-400 mt-1">Leave blank to keep the currently saved secret.</p>
            </div>
          </div>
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
