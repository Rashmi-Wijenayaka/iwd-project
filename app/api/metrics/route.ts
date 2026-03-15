import { NextResponse } from "next/server";
import { Registry, collectDefaultMetrics } from "prom-client";

let registry: Registry | null = null;

function getRegistry(): Registry {
  if (registry) return registry;
  registry = new Registry();
  registry.setDefaultLabels({ app: "my-iwd-project" });
  collectDefaultMetrics({ register: registry, prefix: "nextjs_" });
  return registry;
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const registry = getRegistry();
    const metrics = await registry.metrics();
    return new NextResponse(metrics, {
      headers: {
        "Content-Type": registry.contentType,
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    console.error("Metrics error:", err);
    return new NextResponse("Error collecting metrics", { status: 500 });
  }
}
