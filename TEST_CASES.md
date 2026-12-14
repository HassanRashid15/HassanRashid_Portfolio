# Portfolio UI and API Test Cases

This is a manual functional test plan for the current Next.js portfolio. Run against a local or staging deployment with email credentials pointed at a safe test inbox. Email/API tests that trigger delivery should not be run against production test data.

**Result tracking:** mark each case Pass/Fail/Blocked and record browser, viewport, date/time, and any response status. For API tests, inspect both the HTTP response and whether the expected email side effect occurred.

## Page and navigation coverage

| ID | Page / UI | Steps | Expected result |
|---|---|---|---|
| UI-001 | `/` initial load | Open the home page in a new session; wait for the welcome/intro experience to finish. | Page hydrates without errors; intro can be dismissed/completes; main content and navigation are usable. |
| UI-002 | Home sections | Scroll through Hero, About, Skills, Services/Metrics, Trusted By, Projects, Testimonials, Contact, and Footer. | Sections render in order, anchors are reachable, images load, and no content overlaps or remains hidden after animation. |
| UI-003 | Header navigation | Use every desktop nav item, then repeat with mobile menu. | Correct section/page is reached; mobile menu opens, closes on selection and can be reopened; keyboard focus remains usable. |
| UI-004 | Theme control | Toggle theme, navigate to another page, reload. | Theme changes without unreadable text and follows the app’s persistence behavior after navigation/reload. |
| UI-005 | Back to top | Scroll well below the fold and activate Back to Top by mouse and keyboard. | Control appears at the intended threshold and returns to the top; it does not cover key controls on mobile. |
| UI-006 | Reduced motion | Enable OS/browser reduced-motion preference and reload. | Motion-heavy effects remain readable and interaction works without depending on animation completion. |
| UI-007 | Responsive layout | Check 320px, 375px, tablet, and desktop widths; rotate a mobile device. | No horizontal overflow; controls remain visible and tappable; text/images scale without clipping. |
| UI-008 | `/projects` | Open directly and via navigation; inspect cards and filters/links if present. | Project list loads; cards have usable links and images; direct navigation and browser back work. |
| UI-009 | Project detail | Open a valid `/project-detail/[id]` from a project card; use back/link actions and image/preview interactions. | Correct project metadata and media appear; preview modal opens/closes; invalid ID shows a useful not-found state. |
| UI-010 | `/demo` | Open directly, interact with each demo control, and reload. | Demo UI loads independently and controls respond; no console/runtime error prevents use. |
| UI-011 | `/qr` | Open page and scan/download QR on desktop/mobile. | QR resolves to the intended portfolio URL and remains legible at supported sizes. |
| UI-012 | Not found | Visit a nonexistent route and a nonexistent project ID. | Branded not-found UI appears; route does not render a blank page; navigation back home works. |
| UI-013 | Resume modal | Open resume from every entry point, close by close button, Escape, and backdrop where supported; reopen. | Modal displays the document or a clear fallback; close paths work and restore page scrolling/focus. |
| UI-014 | Footer/social links | Activate each external, email, phone, and internal link with keyboard and pointer. | Each link has the expected destination and sensible target behavior; no dead `#` links. |

## Interactive component and function coverage

| ID | Component / function | Steps | Expected result |
|---|---|---|---|
| FN-001 | Contact form validation | Submit empty form, then omit each required field individually. | Native/client validation prevents progression and identifies required fields. |
| FN-002 | Contact form happy path | Enter valid name, email, and message; submit; choose today/future date and a time; confirm. | Calendar opens only for valid form; meeting request completes once; confirmation appears and form resets per current flow. |
| FN-003 | Contact form invalid email | Enter malformed email and otherwise valid data. | Browser validation blocks invalid email or API returns validation error; no success state is shown. |
| FN-004 | Contact form retry | Simulate offline/network failure or API 500 after selecting a slot; retry. | Error is visible; selected details are not silently reported as sent; user can retry without duplicate submissions. |
| FN-005 | Contact honeypot | Fill hidden honeypot and submit. | UI takes the silent success path; no calendar or email is sent. |
| FN-006 | Scheduling calendar dates | Check yesterday, today, future date, month navigation, and changing date after selecting a time. | Past dates are disabled; today/future are selectable; changing date clears/requires a valid time as appropriate. |
| FN-007 | Scheduling calendar times | Select each slot including 12:00 AM/PM conversion boundaries if supported; confirm without date/time. | Confirm is disabled until both date and slot are selected; selected slot maps to the correct local time. |
| FN-008 | Scheduling duplicate-submit guard | Double-click Confirm while request is slow. | One request is sent; button shows submitting state and remains disabled until request settles. |
| FN-009 | Chatbot toggle/window | Open and close chatbot repeatedly; test Escape, outside click if supported, and narrow viewport. | Window visibility toggles correctly; layout stays within viewport; focus and scroll remain manageable. |
| FN-010 | Chatbot text send | Submit a normal message with Enter and send button; submit whitespace-only input. | Message appears once and input clears for valid text; whitespace-only input is not sent. |
| FN-011 | Chatbot asynchronous states | Simulate slow response, empty response, malformed response, and network failure. | Typing/loading indicator is bounded to request lifetime; failure has a readable recovery path; no lost existing messages. |
| FN-012 | Chatbot voice recording | Grant microphone permission, record and stop; then deny permission/device missing. | Recording state and transcription flow work when available; denied/unavailable microphone yields a clear fallback without breaking text chat. |
| FN-013 | Chatbot email modal | Open email action; submit valid/invalid email and message; close/reopen modal. | Validation and success/error states are correct; close restores chatbot; reopening does not expose stale sensitive fields unexpectedly. |
| FN-014 | Chatbot message rendering | Test long text, line breaks, URL, HTML/script-like text, and rapid consecutive messages. | Content remains readable, wraps within window, and user text is rendered as text rather than executable markup. |
| FN-015 | Project preview request form | Open request modal from a project, test required fields, optional fields, valid submit and close/reopen. | Project context is correct; required fields validate; success/error feedback is clear; close does not submit. |
| FN-016 | Project preview attachment/image | Submit with allowed project asset, no image, malformed URL, and external URL. | Allowed asset is included; omitted/blocked images do not break email or leak arbitrary remote content. |
| FN-017 | Case study modal | Open/close by available controls, navigate content, use keyboard. | Correct case study appears, modal is dismissible, and focus/scroll are restored. |
| FN-018 | Resume download/view | Activate resume entry and request API directly. | PDF opens/downloads with correct content type and filename; failure is presented clearly. |
| FN-019 | Clipboard actions | Use email/phone copy controls with clipboard permission granted and denied. | Successful copy is acknowledged; denial does not crash or block the associated contact action. |
| FN-020 | WhatsApp confirmation | Open phone action, cancel; reopen and confirm. | Cancel does not navigate; confirm opens the intended `wa.me` target in a new tab and closes modal. |
| FN-021 | Scroll/active navigation | Scroll through sections, click anchor, use browser back/forward. | Active section/scroll state tracks correctly and smooth scrolling does not hide section headings under the header. |

## API route / edge-function cases

These routes are Next.js route handlers, not deployed edge functions. They are the app’s server-side request boundaries and should receive the same adversarial testing.

### `POST /api/send-email`

| ID | Input / condition | Expected result |
|---|---|---|
| API-SE-01 | Same-origin valid JSON with name, valid email, message, ISO dateTime; service configured | `200` success; admin and requester emails sent once with correct reply-to and escaped values. |
| API-SE-02 | Missing/incorrect Origin or cross-origin request | Rejected by same-origin check; no email sent. |
| API-SE-03 | Malformed JSON / non-JSON body | `400 Invalid JSON body`; no email sent. |
| API-SE-04 | Missing name, email, message, or dateTime (one at a time) | `400 Missing required fields`; no email sent. |
| API-SE-05 | Invalid, empty, or overlong email | `400 Invalid email address` or sanitized validation rejection; no email sent. |
| API-SE-06 | Invalid date string / out-of-range date representation | `400 Invalid meeting date`; no email sent. |
| API-SE-07 | HTML/script in name/message and very long fields | Input is bounded and escaped in generated HTML/subject; no active markup; request follows documented validation behavior. |
| API-SE-08 | Filled honeypot | Generic success-shaped response; no email sent. |
| API-SE-09 | Missing Brevo configuration | `503` safe public error; secret/config detail is not returned; no email sent. |
| API-SE-10 | Brevo rejects first or second send / times out | `500` safe error; no provider detail or secret leaks; client receives failure, not success. |
| API-SE-11 | Send more than 5 requests from one IP in 60 seconds | Requests over limit receive `429` and retry information; normal request resumes after window. |
| API-SE-12 | Spoofed forwarded IP / absent IP headers | Rate-limit identity follows trusted proxy policy and cannot be trivially bypassed by arbitrary client header changes. |
| API-SE-13 | Past meeting date, invalid time zone, non-offered local time, or seconds added to the timestamp | `400`; no email is sent. A valid appointment must be in the future and match an offered slot in the submitted time zone. |

### `POST /api/chatbot-email`

| ID | Input / condition | Expected result |
|---|---|---|
| API-CE-01 | Same-origin valid clientEmail/message; subject omitted | `200` success; one admin email sent with default subject and correct reply-to. |
| API-CE-02 | Valid custom subject and email with mixed case | Email normalized; subject bounded and escaped; one email sent. |
| API-CE-03 | Missing email or message; invalid email | `400` validation response; no email sent. |
| API-CE-04 | Malformed JSON, cross-origin request, filled honeypot | `400`, origin rejection, or silent honeypot success respectively; no email sent. |
| API-CE-05 | HTML/script and oversized subject/message/email | Inputs are sanitized/bounded and escaped in email; no executable markup or header injection. |
| API-CE-06 | Missing Brevo config or provider failure | Safe `503`/`500`; no secrets/provider internals in response. |
| API-CE-07 | Sixth request within one minute for same client | `429`; response includes usable retry indication. |

### `POST /api/request-preview`

| ID | Input / condition | Expected result |
|---|---|---|
| API-PR-01 | Valid requestable projectId/name/email and optional details | `200`; admin and requester confirmation emails sent once with canonical project context. |
| API-PR-02 | Missing projectId, name, or email (one at a time) | `400 Missing required fields`; no email sent. |
| API-PR-03 | Invalid email / malformed JSON / cross-origin request | `400` or origin rejection; no email sent. |
| API-PR-04 | Empty optional description, phone, organization, and message | Request succeeds; email uses safe “not provided” defaults. |
| API-PR-05 | Allowed same-origin project image path or approved asset URL | Normalized image is included in admin email. |
| API-PR-06 | `javascript:`, `data:`, credentialed URL, unexpected host, traversal, malformed URL | Image is rejected/omitted; request remains safe; no attacker-controlled URL is embedded in email HTML. |
| API-PR-07 | HTML/script in every text field and extreme lengths | Values are bounded and escaped; email subject and HTML cannot be injected. |
| API-PR-08 | Filled honeypot | Generic success-shaped response; no email sent. |
| API-PR-09 | Missing Brevo configuration / first or second send fails | Safe `503`/`500`; never reports success when required delivery fails; no secrets returned. |
| API-PR-10 | Sixth request within one minute for same client | `429` with retry information; no email sent for limited request. |
| API-PR-11 | Unknown or non-requestable project ID; client spoofs title, description, or image | `404` for unavailable projects; server uses canonical project details from `projects.json` for allowed IDs. |
| API-PR-12 | Chunked JSON body exceeds 16 KB without a `Content-Length` header | `413`; body reader stops at the configured cap. |

### `GET /api/resume`

| ID | Input / condition | Expected result |
|---|---|---|
| API-RS-01 | Normal GET | `200`, valid PDF bytes, `application/pdf`, inline filename `Hassan-Rashid-CV.pdf`, safe cache and frame/content-type headers. |
| API-RS-02 | Underlying public PDF missing / upstream non-2xx | `404`; no HTML error page served as PDF. |
| API-RS-03 | Upstream fetch throws / times out | `404` per current handler fallback; server logs diagnostic without exposing internals to client. |
| API-RS-04 | More than 20 requests from one IP within 60 seconds | Excess requests receive `429`; normal access resumes after window. |
| API-RS-05 | Client sends untrusted forwarding headers | Rate-limit key cannot be freely changed to evade limit. |

## Shared security and compatibility checks

| ID | Area | Steps | Expected result |
|---|---|---|---|
| SEC-001 | Response privacy | Trigger validation/config/provider errors on all email endpoints. | Public JSON contains only safe generic messages; no API keys, stack traces, or internal provider response. |
| SEC-002 | HTML/email injection | Use `<script>`, `<img onerror>`, CRLF, quotes, and Unicode in user-controlled values. | Email body displays safe text; no executable HTML or injected mail headers. |
| SEC-003 | Rate limit isolation | Exercise each endpoint to its limit independently. | Counters are endpoint-scoped and keyed consistently by client; one endpoint does not unexpectedly exhaust another. |
| SEC-004 | Shared rate-limit store outage in production-like staging | Temporarily make Upstash unavailable on isolated staging, then call a guarded endpoint. | `503` with `Retry-After`; request is not accepted under a per-instance fallback. Restore Upstash immediately after this check. |
| SEC-005 | Content Security Policy images | Load home, project detail, and demo pages and inspect blocked resource reports. | Images load only from same-origin and explicitly listed image hosts; no generic `https:` image source is allowed. |
| A11Y-001 | Keyboard use | Navigate all pages, modals, menus, forms, and calendars using Tab/Shift+Tab/Enter/Space/Escape. | Visible focus, logical order, usable controls, and modal focus return. |
| A11Y-002 | Screen reader labels | Inspect buttons, form errors, icon-only controls, dialogs, and calendar selection with a screen reader. | Controls expose names, required/invalid states, and dialog/calendar state. |
| COMP-001 | Browser coverage | Repeat critical journeys in current Chrome, Edge, Firefox, and Safari; include iOS/Android browser. | No browser-specific broken interactions; unsupported device APIs have graceful fallbacks. |

## Suggested execution order

1. Run UI-001 through UI-014 at desktop and mobile widths.
2. Run FN-001 through FN-021 using mocked network failures where applicable.
3. Run API cases against staging with provider mocks or a dedicated test inbox; never use real customer addresses.
4. Run shared security and accessibility checks before release.
