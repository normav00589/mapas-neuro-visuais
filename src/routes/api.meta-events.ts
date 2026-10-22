import { createFileRoute } from "@tanstack/react-router";
import { handleMetaEvents } from "../lib/meta-capi.server";

export const Route = createFileRoute("/api/meta-events")({
  server: { handlers: { POST: ({ request }) => handleMetaEvents(request) } },
});
