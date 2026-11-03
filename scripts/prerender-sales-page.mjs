import { mkdir, readFile, writeFile } from "node:fs/promises";
import app from "../.vercel/output/functions/__server.func/index.mjs";

// Only this public, non-personalized page is static. POST tracking remains a function.
const response = await app.fetch(new Request("https://www.psicopordentro.site/"));
if (response.status !== 200 || !response.headers.get("content-type")?.includes("text/html")) {
  throw new Error(`Sales page prerender failed: HTTP ${response.status}`);
}
if (response.headers.has("set-cookie")) {
  throw new Error("Refusing to prerender a response that sets a visitor cookie");
}
const html = await response.text();
if (!html.includes("<h1") || !html.includes("/meta-tracker.v1.js") || !html.includes("/checkout/")) {
  throw new Error("Prerendered sales page is missing required content");
}
const config = JSON.parse(await readFile(new URL("../.vercel/output/config.json", import.meta.url)));
if (!config.routes?.some((route) => route.dest === "/__server")) {
  throw new Error("The tracking server fallback must remain available");
}
const output = new URL("../.vercel/output/static/", import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL("index.html", output), html);
console.log(`Public sales page prerendered (${Buffer.byteLength(html)} bytes); tracking API preserved.`);
