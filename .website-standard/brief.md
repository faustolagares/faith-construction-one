# Faith /v2 review candidate
User approved a light redesign and conversion improvements based on inspected JMR reference. Requested isolated /v2 for review; no replacement of homepage. English customer-facing copy for Northeast Florida homeowners.

## Implemented scope
New root-inheriting /v2 route, noindex/nofollow, canonical /v2; cream and white surfaces, red action color, route-scoped Manrope/Inter; responsive header and mobile actions; service links, 20-image filterable portfolio reusing existing project data; existing attributed reviews; process, team narrative, FAQ, location, footer; 3-step form reusing current receiver; consent-aware anonymous events; booking configured but disabled pending destination verification.

## Baseline and impact
Baseline commit 2c624c649f74c9fd0ecaf71c8a9c3caa3a141fb2 builds successfully. Existing TypeScript diagnostics in consent.ts and legacy ProjectCarousel; existing Next config skips type/lint build gates. New files have no reported type errors. API change only accepts whitelisted source /v2 for SMS provenance; default /contact unchanged. Root NexLink script retained. No DNS changes. Legacy page source and styling untouched; cookie-banner light styles apply only with .faith-v2 present.

## Reference and content decisions
JMR informs simple CTA, on-page step form, portfolio, FAQ, phone and scheduling. Faith assets, palette, existing quotes and actual service list retained. No imported JMR copy, guarantees, certifications, before/after pairs or videos. Local portfolio assets sourced from existing src/data/projects.ts imageUrl fields. Original local paver photo inspected. No new claim of current review count/rating. No fabricated team portrait or mobile showroom.

## Integration and constraints
Public booking URL desired by user: https://book.faithconstructionone.com. Fetch failed at proxy CONNECT (not evidence of site downtime). Awaiting configuration confirmation, BOOKING_READY=false with call/request-visit fallback. Enable config after real calendar verification.
Form uses /api/contact and existing Resend configuration. Actual new lead receipt not tested because no authorized test-recipient instruction. Local browser tests intercept requests, explicitly not email delivery proof. No new CRM integration claimed. GA4 events use existing gtag only with stored analytics consent and no GPC; destination event reports not verified. NexLink preserved unchanged as requested.

## Workflow tooling
Cloud skill references and component contract read through skills tool. Bundled review_workflow.py not obtainable via skills resource and source filesystem inaccessible. Manual scoped ledger and evidence retained instead; automated skill gate not claimed.

## Acceptance for design preview
Build; no overflow 320/390/768/1440; images load; navigable header and keyboard menu; step validation and Back retention; explicit pending/error/207/success states; noindex, correct canonical and one NexLink tag in head; original home and contact remain reachable. Full operational approval requires destination receipt and calendar tests.

## Operation
Edit layout/copy in src/components/v2/V2Home.tsx; style app/v2/v2.css; form isolated files; booking config src/components/v2/config.ts. Revert this change commit to remove /v2; no data migrations. Do not remove root script required by AGENTS.md.

## Completed preview verification
Production build passed. Chromium tested at 1440, 768, 390 and 320 px with loaded images and no horizontal overflow. Verified initial scroll, menu Escape/focus return, filters/service preselection, Back preservation, validation, unchecked optional SMS, mocked success/error/partial responses without sending mail, FAQ and cookie settings. Exactly one NexLink head tag and noindex confirmed. Local original home/contact return 200. Desktop and mobile screenshots visually reviewed. See interaction-results.json. Booking and real destination delivery remain unverified as described above.
