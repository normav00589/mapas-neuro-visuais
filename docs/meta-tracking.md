# Meta tracking

Pixel ID: `1120246797191706`. The Cashflow loader has been removed.

## Event ownership

| Event | Source | Trigger |
| --- | --- | --- |
| PageView | Landing page Pixel + CAPI | One per document load |
| ViewContent | Landing page Pixel + CAPI | Product content in the DOM |
| CheckoutClick (custom) | Landing page Pixel + CAPI | Actual outgoing checkout navigation, after React has had a chance to cancel the click |
| InitiateCheckout | Zuptos | Enabled in Zuptos; actual checkout mount, never synthesized from a landing-page click |
| AddPaymentInfo | Zuptos | Checkout payment step |
| Purchase | Existing Zuptos integration | Confirmed purchase; not accepted by the landing-page API |

Opening the Basic-plan offer is not an outgoing checkout navigation. Its subsequent Basic or promotional checkout links are tracked normally. No checkout URLs, prices, offers or visual sections were changed.

## Implementation

- `public/meta-tracker.v1.js` loads asynchronously from the site's own domain, independently of React hydration.
- Pixel ID comes from the tag's `data-pixel-id` attribute.
- `src/routes/api.meta-events.ts` is a same-origin POST endpoint; `src/lib/meta-capi.server.ts` validates requests and forwards accepted events to Meta.
- The server reads `META_CAPI_ACCESS_TOKEN` from the existing Vercel Production environment. Never put this token in public files, client bundles or logs.
- Browser `eventID` and server `event_id` are identical. One transient-error retry reuses the original ID.
- IP and User Agent come from the request. A first-party visitor UUID is hashed server-side for `external_id`; the browser Pixel hashes the corresponding advanced-matching value.
- `_fbp` is preserved or initialized; `_fbc` is only initialized from an actual URL `fbclid`. Neither is SHA-256 hashed.
- UTMs, campaign/ad set/ad IDs and original click identifiers are retained for checkout navigation. No made-up click identifiers are supplied for direct visits.
- This does not automatically share the landing visitor UUID or cookies with the external Zuptos domain. Zuptos must read/preserve the real `fbclid` and its own Meta cookies.
- No CPF, payment details, email or phone is collected on the landing page. Known purchaser data continues to be handled by Zuptos, not retroactively attached to anonymous visits.
- The endpoint is deliberately unable to forward Purchase, InitiateCheckout or AddPaymentInfo from arbitrary browser requests.
- Request-size/origin/schema checks and a bounded per-instance rate limit provide basic protection without a new paid storage service. The limit is best-effort, not a distributed firewall.

## Checkout verification

On 2026-10-22 the authenticated Zuptos dashboard showed API mode and Purchase enabled, but InitiateCheckout and AddPaymentInfo disabled. Both were enabled and saved (confirmation: "Pixel atualizado"). Purchase, the existing token and Pixel ID were preserved; AddToCart remains disabled. Reopening the settings confirmed the saved flags.

All three checkout URLs (Basic, Pro and promotional Pro) subsequently queued native InitiateCheckout with the expected Pixel ID and a browser eventID. The platform code uses the same ID for browser/server deduplication. This checkout test confirms browser emission, not Meta acknowledgement of Zuptos server events. Payment and Purchase were not simulated.

The owner confirmed that Purchase with EMQ 8.7 is already sent directly by Zuptos. Preserve that integration. The IC score of 6.1 may reflect the previous Cashflow click-based event; it must not be improved by fabricating customer identifiers or counting more clicks as IC.

## Verification

`node --test tests/meta-capi.test.cjs` covers matching identifiers, rejected purchase/payment events, origin and payload checks, missing credentials/upstream errors and the request limit.

Browser checks cover mobile/desktop, matching Pixel/CAPI IDs, Basic-popup behavior, UTM propagation, repeat loader execution, blocked app JavaScript, the UUID compatibility fallback and transient retries. The 12 sections retained identical text and geometry in the visual comparison.

Local behavioral test submissions are intercepted. A separate real mobile QA visit to production confirmed HTTP 200 with `eventsReceived: 1` for each PageView and ViewContent through the live API. This proves Meta acceptance, not ad attribution or a future EMQ score. The production page had one first-party tracker and no Cashflow script. No fake Purchase events were generated.
