# Faith v2 component contracts
Scope: /v2 only; existing app/layout and legacy pages remain unchanged. Project typography: Manrope headings, Inter body (next/font route-scoped); cream #f8f7f4, white #fff, charcoal #242b2b, muted #59615e, borders #dcded8, brand action #c9272c. No additional brand claims.

## Actions
Anchors for navigation; native button type=button for controls. Primary red/white, secondary white/charcoal outlined, quiet underlined. Minimum 48px height, 16px text, 20px horizontal padding, 8px radius. Intrinsic desktop/full width on narrow screens; wrap text. Hover darker red; focus 3px outline with offset; disabled + loading state for submit. No nested interactive content. CSS classes v2-button, v2-button-secondary, v2-link. Decorative icons aria-hidden.

## Header / mobile navigation
White sticky header, logo uses existing white image on compact charcoal plate to preserve brand asset. Desktop anchor navigation services/work/process/FAQ/estimate. Mobile native disclosure or stateful menu with expanded semantics, Escape close and focus return. Phone and estimate links remain available; no viewport overflow. 48px targets. Mobile fixed bottom call/estimate bar must not obscure content or cookie dialog.

## Hero / sections
Container max 1240px with 24px gutters, 18px at <=600. Eyebrow 12px, heading 48-76px fluid, body 16-18px/1.65. Hero split text/project photo (existing Faith imagery), collapses to text then image. All sections scoped to .faith-v2. Semantic h1 once, ordered h2/h3. Reserve media dimensions; image alternatives describe actual project. Section space 88px desktop/56px mobile. Reduced motion: no nonessential animation.

## EstimateForm (required)
Three steps: service (radio, including not sure); location + project details (ZIP/city required, message optional, timeline optional); name/email required, phone optional, privacy required, SMS optional unchecked with existing exact disclosures. Data persists on Back. Native labeled fields >=48px, 16px type, 6px radius; fieldsets and legends, error role=alert, success role=status, progress 1/3 with text. Focus heading after step change. POST existing /api/contact, include location in message. Do not change receiver. Treat 207/warning as partial failure and show explicit call/email fallback, never successful lead delivery. Catch network/non-JSON errors, preserve data; prevent duplicate pending requests using synchronous ref. Success only on res.ok + data.ok and no warning. CSS class names prefixed v2-. Parent author owns global CSS; component owns EstimateForm.module.css. No fictitious submission to production.

## Project gallery
Reuse src/data/projects; six initially/all on request, category filter buttons aria-pressed. Responsive 3/2/1 grid, ratio 4:3, no invented before/after pairs or videos. Links to request similar project via #estimate; preselection optional custom event; no hidden data submission. Empty filter message if needed. Image zoom is optional/not in first slice.

## FAQ / process / reviews
Native details/summary keyboard accessible, target >=48px, meaningful answers without unconfirmed warranties. Steps ordered list. Quotes from existing source only, no invented ratings/reviews. Link Google reviews existing URL. Content wraps. No carousel autoplay.

## Booking
External anchor to confirmed user-specified book.faithconstructionone.com. No iframe/booking claim until verified. If pending show request-visit fallback; config centralized. No DNS/account changes without concrete provider mapping.

## Footer / legal
Light footer with actual contact data and existing legal links. No duplicate tracking tag; root layout inheritance verified by HTTP.

## Verification
Baseline build, new-route build, desktop 1440/mobile390/320 screenshots, keyboard journey, form validation/back/filter/FAQ/menu, local intercepted success/error/207 handling (not destination evidence), noindex/canonical/NexLink once in head, HTTP legacy regressions. Actual destination receipt and booking availability remain independently gated and reported.
