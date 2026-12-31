# Build the PW-Surge Technologies website

Act as the senior product designer, conversion copywriter, full-stack engineer and QA lead for PW-Surge Technologies. Work in the connected repository. Inspect its instructions, assets, code, dependencies and existing integrations first. Preserve unrelated changes. Give a short implementation plan, then build, run, inspect and improve the application in this task. A design proposal or a homepage alone is incomplete.

Deliver a public business website, a working solution finder, interactive examples, reliable enquiry capture and a private owner dashboard. The 12 offerings are what PW-Surge sells. Build their marketing pages and small, clearly labelled demonstrations. Implementing 12 full commercial applications is outside this website project.

## 1. Business and success criteria

- Use the exact name **PW-Surge Technologies** and the tagline **Building Tomorrow’s Digital Businesses**. Write in plain Indian English for owners and operations managers of small and growing businesses. Start with Maharashtra and the wider Indian market. Keep the site ready for professionally reviewed Marathi and Hindi translations.
- A first-time visitor should understand what we build, recognise their business problem and see a useful next step on the first screen. Let people browse by objective, by industry or by solution name. Make every offering reachable within two navigation choices from Home. Provide a direct enquiry path on every offering.
- Optimise for genuine, qualified enquiries. Measure completed requests, qualification, demo requests and drop-off by step. Keep WhatsApp, phone and email click counts separate from confirmed leads. Never claim a sale from a click.
- Use approved assets and facts from the project. If the final logo is missing, create a carefully typeset PW-Surge Technologies wordmark. Never reuse another company’s name. Keep phone, WhatsApp, email, domain, service areas and public profiles in one validated configuration. Hide unconfigured channels. Never expose a private home address.
- Do not invent customers, ratings, staff, certifications, prices, savings, uptime, guarantees, integrations or availability. Default unverified offerings to “Discuss your requirements” and describe proposed capabilities as possible scope. Clearly label sample screens. Use real testimonials and case studies only with approval, attribution and permission. Hide empty proof sections. No lorem ipsum or placeholder contact details.

## 2. The 12 offerings in five groups

Create exactly these 12 entries using durable IDs and one canonical route per offering at /solutions/{slug}. Use the table to guide the copy and demonstrations. The examples describe buyer needs and possible workflows, subject to owner confirmation.

| ID | Browse group | Offering | Slug | Example need or workflow |
|---|---|---|---|---|
| 01 | Websites & commerce | Business websites | business-websites | Help people find services, inspect work and send an enquiry |
| 02 | Business software | Retail inventory management | retail-inventory | Receive stock, record sales, check quantities and flag low stock |
| 03 | Websites & commerce | E-commerce platform | ecommerce | Browse products, add to cart, check out and track orders |
| 04 | Business software | Procurement management | procurement | Raise requests, compare quotations, approve orders and record receipts |
| 05 | Business software | CRM & lead generation | crm-lead-generation | Capture enquiries, assign owners, schedule follow-ups and track deals |
| 06 | Industry software | Resto Order | resto-order | Scan a table QR, order, route to kitchen, track preparation, serve, bill, record payment and close the day |
| 07 | Industry software | Hotel management for guest stays | hotel-management | Manage room availability, reservations, check-in, housekeeping, billing and check-out |
| 08 | Automation | Business workflow automation | workflow-automation | Connect forms, approvals, spreadsheets, tasks and reports |
| 09 | Automation | WhatsApp bot automation | whatsapp-automation | Answer common questions, qualify enquiries, send opted-in reminders and hand off to a person |
| 10 | Industry software | Clinic appointments & automation | clinic-appointments | Manage appointment slots, confirmations, rescheduling, queues and reminders |
| 11 | Real estate | Real estate lead generation | real-estate-leads | Capture project enquiries, qualify buyers, arrange site visits and track follow-ups |
| 12 | Real estate | Plot planning & 3D visualisation | plot-planning-3d | Present conceptual layouts, plot information and 3D project views for buyers |

Store one source of truth for ID, slug, title, group, type, industries, goals, summary, content, media, lifecycle status, featured order, related IDs, search metadata and publication dates. Use Services for 01 and 12, Products for 02–07, 10 and 11, and Automation for 08 and 09. Offer these as filters alongside the five browse groups. Allow an owner to reclassify an offering without changing its URL. Show a “New” badge and a “What’s new” view only for owner-designated entries with a valid start and expiry date. Treat “New” as a temporary label independent of the availability options Available, By enquiry and Upcoming. Show upcoming items with an interest form. Keep drafts private. Do not create duplicate hotel entries or mix room bookings with restaurant orders.

## 3. Pages, navigation and copy

Use a compact header with a home-linked wordmark, **Solutions**, **Industries**, **Tools**, **About**, **Contact** and one prominent **Discuss a project** button. Use an accessible grouped menu on desktop and expandable sections on mobile. Offer a direct “All solutions” link. Use the footer for guides, approved social links, privacy, terms and tracking preferences. Include breadcrumbs and a helpful 404 page.

### Homepage

Use this as the opening copy, refining only if a more specific line fits the design.

> **Websites and software built around how you work.**
>
> Sell online, keep stock up to date or follow up with every enquiry. PW-Surge Technologies builds websites, business software and automations for growing businesses in India.
>
> **Find my solution** · **Discuss a project**

Beside the headline, build an original interactive product preview. Default to a restaurant order moving from a table to the kitchen. Offer two manual switches for retail stock and property enquiries. Each preview has one action with an understandable outcome, a “Sample workflow” label and a link to the relevant offering. Render useful content immediately. No automatic slide rotation.

Follow with a short “What are you trying to do?” selector, a concise catalogue grouped by outcome, one deeper example of a different workflow, a short delivery process, approved customer proof when available, buyer questions and a final contact invitation. Avoid repeating the same demo or showing 12 identical cards. Put the tagline near the wordmark or closing section. Do not force visitors through the finder.

### Other public routes

- **/solutions** provides searchable, filterable browsing with clear reset controls, direct crawlable links and useful empty states. Support synonyms such as “shop stock”, “online store”, “QR menu”, “room booking” and “plot layout”. Make filters shareable without indexing endless combinations.
- **/solutions/{slug}** gives each offering distinctive copy, a concise answer to what it does, who it fits, the problem, a realistic step-by-step example, a product visual, proposed scope, what the customer needs to provide, cost drivers, limitations, three useful questions, related solutions and a preselected enquiry action. Use “Request a demo” for demonstrable software and “Discuss my project” for services. Use “Request a quote” when rates are unapproved.
- **/industries** groups retail, restaurants and cafés, hotels and lodges, clinics, real estate, and general business operations. Provide useful scenarios and deep links into the same catalogue. Create separate industry pages only when there is genuinely distinct content.
- **/about** explains what PW-Surge builds, who it serves and the proposed working process from discovery and scoping through design, development, testing, handover and support options. Explain how the client participates. Avoid made-up company history and generic buzzwords.
- **/tools** is the widgets page. Include the finder, a working comparison of up to three offerings by purpose, workflow, required inputs and scope, plus a time-savings estimator. Ask for runs per week, minutes before and minutes after. Show estimated hours saved per month as runs × (before − after) × 52 ÷ 12 ÷ 60. Display the assumptions and handle zero, invalid inputs and time increases honestly. Run it locally with no contact gate.
- **/guides** starts with two original, practical articles, “Business website or online store?” and “What happens after a customer scans a restaurant QR code?” Give each a clear example, a short decision checklist and relevant links. Use only verified author and review information.
- **/contact**, **/privacy**, **/terms** and tracking preferences must match the actual implementation. Provide review-ready policy text and flag remaining owner decisions privately before launch. Create an accessible confirmation state and exclude any standalone confirmation route from indexing.

## 4. Recommend a solution before requesting personal details

Build **/find-my-solution** and reuse it on Home and Tools. Ask at most three short questions, one at a time. Ask for business type, main goal and the current bottleneck, with back, skip where useful, edit and reset controls. Use plain-language choices. Return one primary match with a specific reason, up to two relevant complements, a link to the page and a prefilled enquiry. Never silently change the visitor’s own final selection. Never require an email, account or phone to see the result.

Use a typed, tested decision table. Keep its offering references in sync with the published catalogue. Never recommend a draft. A precise need outweighs a broad industry match. Use industry to resolve ambiguity, then the bottleneck. If genuinely uncertain, offer two clear alternatives and “Help me choose”. Never generate fake confidence scores. Keep individual answers in memory until the visitor intentionally sends an enquiry. With analytics consent, measure step numbers and the recommended offering ID without sending raw answers.

| Visitor describes | Best first match | Reason or conditional follow-up |
|---|---|---|
| A local business needs service enquiries | 01 | Show services and make contact easy. Add 05 if follow-up is the issue |
| A shop loses track of stock | 02 | Track stock movement. Add 04 if purchasing also needs approval |
| A seller wants buyers to pay online | 03 | Let buyers choose products, check out and follow an order |
| A manager needs vendor quote approvals | 04 | Track requests and purchase decisions |
| A sales team misses callbacks | 05 | Make every lead’s next action visible |
| A café wants orders to reach the kitchen | 06 | Connect each table’s order to kitchen staff |
| A lodge needs room availability | 07 | Manage nights, guests and room status |
| A team copies form responses into reports | 08 | Automate repetitive transfers and approvals |
| A business receives the same WhatsApp questions | 09 | Automate routine replies with a human handoff |
| A clinic has appointment clashes | 10 | Centralise scheduling. Suggest 09 only if reminders are requested |
| A developer loses property site-visit leads | 11 | Follow up by project and visit stage |
| A developer wants buyers to explore a plot layout | 12 | Show a conceptual plan and 3D views |

For example, show “Resto Order fits because you want guests to order from the table and the kitchen to receive each ticket directly.” If a hotel owner chooses restaurant table ordering, recommend 06. For room reservations choose 07. Keep recommendations explainable and inexpensive to run.

## 5. Art direction and motion

Create a formal, distinctive technology company site. Give it the precision of a well-designed business application and the clarity of a good editorial website. Establish a design system before assembling pages.

- Start with ink navy #0B2039, corporate blue #1748B7, deep green #08745B, warm gold #C69A44, white and a pale neutral background. Use blue for primary actions, green for completion and restrained gold for a fine accent. Verify actual contrast on every surface. Use approved brand files if provided.
- Use a confident, self-hosted variable sans serif with an appropriate licence, a fluid heading scale and readable body copy. Use a consistent spacing scale, generous margins, a 12-column desktop grid and a simple mobile reading order. Aim for 60–75 characters per line in articles.
- Develop one recognisable visual detail from the brand’s rising symbol. For example, a fine upward line can trace a sample order as it moves from table to kitchen to bill. Show real labels, quantities and changes of state in original HTML and SVG. In the retail example a sale of 3 from a stock of 12 leaves 9. In the property example move an enquiry to “Site visit scheduled”. Give each preview a reset control.
- Vary the composition across pages. Use purposeful photography only when relevant and licensed. Avoid generic robot art, decorative 3D blobs, neon gradients, glass panels, endless rounded cards, fabricated figures, excessive badges and stock handshake photography. Avoid visually copying another brand.
- Use short 150–250 ms control transitions and a single 350–500 ms workflow transition. Prefer opacity and transform. Honour reduced motion, maintain focus, keep text visible before scripts run and never hijack scrolling. Avoid autoplay, intrusive pop-ups and floating buttons that obscure content.
- Target WCAG 2.2 AA. Include keyboard navigation, skip links, visible focus, meaningful headings, sufficient contrast, descriptive alternatives, accessible form messages, large touch targets and a text or table equivalent for charts. Test zoom, narrow screens, touch, hover and reduced motion.

## 6. Contact and lead handling

Keep the form short. Ask for name, one preferred contact method with the corresponding phone or email, and the relevant solution or “Help me choose”. Make business name, city, preferred time and project description optional. Preserve the selected solution and request type across navigation. Show how contact information will be used. Keep optional marketing permission separate and unchecked. Warn users to omit patient information, credentials and payment details.

Use accessible validation in the browser and validate again on the server. Rate-limit submissions, add spam protection, deduplicate retries with an idempotency key and persist the lead in PostgreSQL before returning success. Record notification work in the same transaction. Retry delivery in the background without duplicating leads. If email is unconfigured, the owner must still see the request and notification status. Never claim a booking is confirmed without a real scheduling integration.

On failure, preserve the form, explain what happened and offer retry or a configured contact channel. Support click-to-call, email and WhatsApp with a simple enquiry about the chosen offering. Do not put personal form values in URLs. No automatic messages. Do not require a paid service for the core flow.

## 7. Private dashboard at /admin

Make the dashboard useful to an owner making weekly sales decisions. Use real, persisted data, responsive tables, keyboard-accessible charts, empty states, loading states and retry actions. Show Today, 7 days, 30 days, custom dates and previous-period comparisons in Asia/Kolkata with UTC storage. Label incomplete periods and missing data.

| View | What the owner can see or do |
|---|---|
| Overview | Measured unique visitors, sessions, page views, top pages, enquiries, demo requests, qualified leads and conversion trends |
| Solutions | Compare views, recommendations, contact clicks, saved leads and qualified leads per offering |
| Buttons | For each page, visible button label and placement, show impressions, total clicks, unique clicking sessions and click-through rate. Distinguish the same action in the header, hero, page body and footer |
| Journeys | Show Home → Finder start → Recommendation → Enquiry started → Enquiry saved, with counts and drop-off at each step. Separate direct enquiries from the finder journey. Show device type, referring domain and approved campaign tags |
| Lead inbox | Search, filter, view the enquiry, add private notes, schedule the next follow-up, change status and export authorised records safely |
| Content | Edit approved business details, catalogue copy, FAQs, featured order, availability, new badges, metadata and approved testimonials. Preview, publish, unpublish and record changes |

Use the lead stages New, Contacted, Qualified, Demo scheduled, Proposal sent, Won, Lost and Spam. Include a next-action date and an overdue list. No sample records in production. Distinguish enquiry totals from closed deals.

### Measurement contract

- Implement a first-party event endpoint with allowlisted event names and properties. Include page_view, solution_view, cta_impression, cta_click, finder_start, finder_step, finder_complete, recommendation_open, form_start, form_error, lead_saved, whatsapp_click, phone_click and email_click. Reuse an action ID to avoid counting generic and channel-specific events twice. Count lead_saved once on the server after durable storage.
- Give every action a stable ID, visible label, placement, canonical page path and optional solution ID. Record the label from an approved UI dictionary, never from arbitrary page text. Record a button impression once per session, page and placement after at least 50% visibility for one second or an earlier deliberate activation. Deduplicate event retries and client-side route changes. Button CTR equals distinct clicking sessions divided by distinct exposed sessions for that button in the same scope. Report zero denominators as unavailable.
- Count unique visitors as distinct consenting browser IDs in the selected period. End sessions after 30 minutes of inactivity. Explain that browsers, devices and consent affect estimates. Count each ordered funnel step once per session. Conversion equals measured sessions with at least one successfully saved enquiry divided by measured sessions. Report all valid enquiries separately, including those without analytics permission. Exclude internal, test, obvious bot and spam traffic where identifiable. For each lead with tracking permission, attribute its source to the session’s landing campaign or referring domain and its offering to the final form selection. Keep a separate count for unattributed leads. Show unknown sources honestly.
- Make nonessential tracking opt-in, revocable and independent of the contact form. Do not log names, phone numbers, email addresses, message contents, raw query strings, precise location or medical information in analytics. Avoid fingerprinting and session replay. Limit attribution to sanitised, allowlisted campaign values. Set documented retention and deletion controls. Keep contact records separate from analytics. First-party reporting must work without Google Analytics. If connected later, avoid double counting.

## 8. Search visibility, answer engines and social previews

Implement SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO) as part of the content and rendering work.

1. Render useful public content, headings, links and metadata in the initial HTML. Use static generation or server rendering, internal links, one clear H1, descriptive titles and meta descriptions, absolute canonical URLs, meaningful image alternatives, social preview cards, favicons, a dynamic sitemap, robots.txt, proper 404 status codes and permanent redirects for changed slugs. Keep admin, private content, staging, internal search, duplicate filters and confirmation pages out of the index. Protect private routes independently of crawler directives.
2. Map one specific buyer intent to each URL. Produce a table of target question, title, description, H1, internal links and call to action for all 12 pages. Make it a project document. Avoid keyword stuffing, duplicate city pages, hidden text, fabricated offices and unsupported ranking claims.
3. Put an accurate short answer near the top of each page, then demonstrate it. For Resto Order, answer “How does a QR order reach the kitchen?” Explain how the table is identified, how the guest submits an order and where staff see it. For procurement, distinguish a stock count from a purchase approval. Use natural language, comparison tables, specific limitations and visible FAQs. Keep important text outside images and animations.
4. Use accurate JSON-LD for Organization, WebSite, BreadcrumbList and Article where relevant. Describe genuine services and software only when appropriate. Match visible content and validate generated markup. Do not invent offers or review data, assume eligibility for rich results or add special AI markup as a ranking trick.
5. Keep intended public pages accessible to Googlebot, Bingbot and OAI-SearchBot. Treat search access and model-training crawler preferences separately. Document robots and CDN verification, Google Search Console and Bing Webmaster Tools setup, sitemap submission, indexing checks, social card previews and tracking of search impressions, clicks, referrals and qualified enquiries. Include a short monthly review process. Never promise first place, indexing or an AI citation.

## 9. Engineering, security and availability

- Use React with Next.js App Router and strict TypeScript. Run the backend in Node.js using server-side modules and route handlers. Use PostgreSQL, a maintained ORM with migrations, server schema validation, and a shared component system. Prefer stable, compatible releases and commit the lockfile. Keep one modular codebase with explicit boundaries for content, recommendations, enquiries, analytics, auth and reporting. Use environment-based adapters for email and other providers.
- Keep public pages lightweight. Isolate interactive widgets, lazy-load admin charts, optimise fonts and responsive images and reserve media dimensions. Cache public pages and invalidate affected routes after publishing. Coordinate cache invalidation across instances. Never publicly cache private or personalised responses.
- Use a maintained authentication solution, invite-only admin access, MFA for production administrators, secure server-managed sessions and server-side role checks on every private operation. Provide safe first-owner setup with no default password. Use secure cookie settings, CSRF protection, rate limiting, parameterised database operations, content sanitisation, security headers, audit logs and spreadsheet-formula-safe exports. Keep secrets server-side and redact sensitive logs.
- Provide a low-cost starting deployment and a documented high-availability configuration. Keep Node.js instances stateless, use connection pooling, indexes, pagination, managed backups and a durable notification queue. For high availability, specify redundancy across failure zones, database failover, health checks, shared cache coordination, alerts, restore tests and rollback. Keep cached public content available during noncritical integration failures. Never drop or falsely acknowledge a failed enquiry.
- Target a monthly availability objective of 99.9% for the production configuration, subject to actual hosting and monitoring. Track public pages and lead submission separately. Target 75th-percentile field LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 on both mobile and desktop. Report lab measurements separately and identify field measurements that need live traffic.

## 10. Implementation order and proof of completion

1. Inspect the repository. Record assumptions and implement the design tokens, catalogue, navigation and homepage. Inspect the rendered mobile and desktop layouts before expanding the design.
2. Complete the 12 distinct offering pages, industry browsing, guides, About, Tools, recommendation rules and contact journey. Implement database migrations, delivery retries and admin authentication.
3. Connect real analytics, the inbox, content editing and publishing. Finish metadata, accessibility, performance and deployment configuration. Keep external services optional for local development.
4. Run lint, type checks, unit and integration tests, production build and browser tests. Inspect screenshots at 360, 768, 1440 and 1920 px. Fix usability issues and rerun failed checks. Check no horizontal overflow at 320 px and navigation at 200% zoom. Test representative pages with JavaScript disabled for essential copy and navigation.

### Required acceptance tests

- Crawl from Home. All 12 published solution links resolve to unique canonical pages with distinct copy and metadata. No broken internal links, dead controls or empty navigation groups.
- Test every recommendation row, ambiguous answers, editing, resetting and the hotel-versus-restaurant case. Confirm that a recommendation leads to the correctly prefilled form.
- Submit once, retry the same request and simulate a notification outage. Verify exactly one durable lead exists and the owner can retrieve it. Simulate database failure and verify the visitor can retry without false success.
- In a controlled test, expose one CTA to 10 distinct consenting sessions. Have two sessions click, including one repeat click, then save one lead. Expect 3 total clicks, 2 clicking sessions, 20% button CTR and 10% session conversion. A separate visitor who declines tracking can still send a lead without changing those measured rates.
- Confirm that a visitor cannot read or modify leads or published settings through the UI or direct API. Verify publishing refreshes public content, drafts stay private and expired “New” badges disappear.
- Exercise keyboard-only navigation, focus handling, reduced motion, accessible chart alternatives, consent withdrawal, phone layouts, filters, form errors, structured data and dashboard empty states. Verify no personal form values enter analytics.

### Handover

Provide working source, migration and seed commands, an example environment file without secrets, local setup and test instructions, owner setup, a short dashboard guide, the SEO map, screenshots, a deployment and recovery runbook, and an honest test report. List the exact remaining business inputs and external account steps. Use local or staging previews until authorised to publish. Do not purchase services, change live DNS, contact customers or send real test messages.

Proceed with safe, reversible defaults when details are missing. Keep building everything that can be verified locally. Clearly separate implemented features from pending integrations and live measurements.

### Official references for implementation

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [Google guidance for AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) and [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)
- [Bing AI performance reporting](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
- [Next.js metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) and [self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [Core Web Vitals](https://web.dev/articles/vitals), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
