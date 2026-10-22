import { z } from "zod";
import { META_PIXEL_ID } from "./meta-config";

const checkoutIds = ["c5206cde71eadc83", "ca106b3ab212a766", "9ccf98ec57105650"] as const;
const eventSchema = z
  .object({
    name: z.enum(["PageView", "ViewContent", "CheckoutClick"]),
    id: z.string().regex(/^[A-Za-z0-9._-]{10,120}$/),
    checkoutId: z.enum(checkoutIds).optional(),
  })
  .strict();
const inputSchema = z
  .object({
    events: z.array(eventSchema).min(1).max(2),
    pageUrl: z.string().url().max(2048),
    visitorId: z.string().uuid(),
    fbp: z
      .string()
      .regex(/^fb\.\d+\.\d{10,13}\.\d+$/)
      .max(100)
      .optional(),
    fbc: z
      .string()
      .regex(/^fb\.\d+\.\d{10,13}\.[A-Za-z0-9._~-]+$/)
      .max(600)
      .optional(),
  })
  .strict();
const requestWindows = new Map<string, { count: number; until: number }>();

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function handleMetaEvents(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([
    new URL(request.url).origin,
    "https://www.psicopordentro.site",
    "https://psicopordentro.site",
  ]);
  if (!origin || !allowedOrigins.has(origin)) return json({ ok: false }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json({ ok: false }, 415);
  if (Number(request.headers.get("content-length") || 0) > 8192) return json({ ok: false }, 413);
  let input: z.infer<typeof inputSchema>;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 8192) return json({ ok: false }, 413);
    input = inputSchema.parse(JSON.parse(body));
  } catch {
    return json({ ok: false }, 400);
  }
  const page = new URL(input.pageUrl);
  if (page.origin !== origin || page.pathname !== "/") return json({ ok: false }, 400);
  if (new Set(input.events.map((event) => event.id)).size !== input.events.length)
    return json({ ok: false }, 400);

  const now = Date.now();
  const ip = (
    request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for")
  )
    ?.split(",")[0]
    .trim();
  // Bounded, best-effort per-instance limit without a paid storage service.
  const key = ip || input.visitorId;
  const previous = requestWindows.get(key);
  const window = previous && previous.until > now ? previous : { count: 0, until: now + 60000 };
  if (++window.count > 60) return json({ ok: false }, 429);
  if (!requestWindows.has(key) && requestWindows.size >= 2048)
    requestWindows.delete(requestWindows.keys().next().value!);
  requestWindows.set(key, window);
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) {
    console.error("Meta CAPI access token is not configured");
    return json({ ok: false, reason: "not_configured" }, 503);
  }
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(input.visitorId.toLowerCase()),
  );
  const externalId = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  const userData = {
    ...(ip ? { client_ip_address: ip } : {}),
    client_user_agent: request.headers.get("user-agent") || "",
    external_id: [externalId],
    ...(input.fbp ? { fbp: input.fbp } : {}),
    ...(input.fbc ? { fbc: input.fbc } : {}),
  };
  try {
    const response = await fetch(`https://graph.facebook.com/v26.0/${META_PIXEL_ID}/events`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({
        data: input.events.map((event) => ({
          event_name: event.name,
          event_id: event.id,
          event_time: Math.floor(now / 1000),
          action_source: "website",
          event_source_url: `${page.origin}/`,
          user_data: userData,
          ...(event.name === "CheckoutClick" && event.checkoutId
            ? { custom_data: { checkout_id: event.checkoutId } }
            : {}),
        })),
      }),
      signal: AbortSignal.timeout(5000),
    });
    const result = await response.json();
    if (!response.ok || result.events_received !== input.events.length) {
      console.error("Meta CAPI rejected events", {
        status: response.status,
        code: result.error?.code,
      });
      return json({ ok: false, reason: "meta_rejected" }, 502);
    }
    return json({ ok: true, eventsReceived: result.events_received }, 200);
  } catch {
    console.error("Meta CAPI request did not complete");
    return json({ ok: false, reason: "upstream_unavailable" }, 502);
  }
}
