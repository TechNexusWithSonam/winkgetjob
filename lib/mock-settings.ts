export interface ToggleSetting { id: string; label: string; enabled: boolean }

export interface GeneralSettings {
  site_name: string;
  support_email: string;
  platform_fee_percent: number;
  max_escrow_limit_inr: number;
  maintenance_mode: boolean;
  registration_open: boolean;
}

export interface SecuritySettings {
  enforce_2fa: boolean;
  session_timeout_minutes: number;
  max_login_attempts: number;
  audit_retention_days: number;
  ip_whitelist: string[];
}

export interface AllSettings {
  general: GeneralSettings;
  features: ToggleSetting[];
  security: SecuritySettings;
  integrations: ToggleSetting[];
}

// Mutable in-memory settings — persists within a server instance
export const mockSettings: AllSettings = {
  general: {
    site_name: "WinkGetJob",
    support_email: "support@winkgetjob.com",
    platform_fee_percent: 10,
    max_escrow_limit_inr: 500000,
    maintenance_mode: false,
    registration_open: true,
  },
  features: [
    { id: "escrow",          label: "Escrow Payments",           enabled: true  },
    { id: "freelancer_bids", label: "Freelancer Bidding",        enabled: true  },
    { id: "job_alerts",      label: "Job Alerts & Notifications", enabled: true  },
    { id: "reviews",         label: "Ratings & Reviews",          enabled: true  },
    { id: "portfolio",       label: "Portfolio Showcase",         enabled: true  },
    { id: "instant_hire",    label: "Instant Hire",               enabled: false },
    { id: "referrals",       label: "Referral Program",           enabled: false },
    { id: "api_access",      label: "Public API Access",          enabled: false },
  ],
  security: {
    enforce_2fa: false,
    session_timeout_minutes: 60,
    max_login_attempts: 5,
    audit_retention_days: 90,
    ip_whitelist: [],
  },
  integrations: [
    { id: "razorpay",    label: "Razorpay",          enabled: true  },
    { id: "sendgrid",   label: "SendGrid (Email)",   enabled: true  },
    { id: "twilio",     label: "Twilio (SMS)",       enabled: true  },
    { id: "firebase",   label: "Firebase Analytics", enabled: false },
    { id: "sentry",     label: "Sentry (Errors)",    enabled: true  },
    { id: "cloudinary", label: "Cloudinary (Media)", enabled: false },
  ],
};
