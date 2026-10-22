# Meta tracking

Pixel ID: `1120246797191706`. The Cashflow loader has been removed.

## Event ownership

| Event | Source | Trigger |
| --- | --- | --- |
| PageView | Landing page Pixel + CAPI | One per document load |
| ViewContent | Landing page Pixel + CAPI | Product content in the DOM |
| CheckoutClick (custom) | Landing page Pixel + CAPI | Actual outgoing checkout navigation, after React has had a chance to cancel the click |
| InitiateCheckout | Zuptos | Must be enabled in Zuptos; never synthesized from a landing-page click |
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

The public Zuptos checkout code supports `InitiateCheckout`, advanced matching, `AddPaymentInfo` and browser/server event IDs. A controlled Basic-checkout test showed the expected Pixel being initialized, but no `trackSingle` IC event. Account-level event flags must be inspected in the authenticated Zuptos dashboard. Do not claim that native IC is enabled merely because the platform supports it.

The owner confirmed that Purchase with EMQ 8.7 is already sent directly by Zuptos. Preserve that integration. The IC score of 6.1 may reflect the previous Cashflow click-based event; it must not be improved by fabricating customer identifiers or counting more clicks as IC.

## Verification

`node --test tests/meta-capi.test.cjs` covers matching identifiers, rejected purchase/payment events, origin and payload checks, missing credentials/upstream errors and the request limit.

Browser checks cover mobile/desktop, matching Pixel/CAPI IDs, Basic-popup behavior, UTM propagation, repeat loader execution, blocked app JavaScript, the UUID compatibility fallback and transient retries. The 12 sections retained identical text and geometry in the visual comparison.

Test submissions are intercepted locally. Live verification must separately check Meta's `events_received` response; initialization or a queued event is not proof of Meta receipt. Do not generate fake Purchase events for QA.
