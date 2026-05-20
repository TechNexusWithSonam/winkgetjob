export async function GET() {
  return Response.json({
    services: [
      { name: "API Gateway",       status: "operational", latency_ms: 42  },
      { name: "Escrow Engine",      status: "operational", latency_ms: 18  },
      { name: "Auth Service",       status: "operational", latency_ms: 11  },
      { name: "Notification Queue", status: "degraded",    latency_ms: 340 },
      { name: "File Storage",       status: "operational", latency_ms: 62  },
    ],
    checked_at: new Date().toISOString(),
  });
}
