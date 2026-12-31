# PW-Surge Technologies

Production-ready Next.js 15 website with public marketing pages, 12 solution routes, lead capture, consent-aware first-party analytics and a private owner dashboard.

## Local setup

1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Start PostgreSQL: `docker compose up -d db`.
5. Run `npm run db:setup`.
6. Run `npm run dev`.

For initial owner setup, create an environment-only `ADMIN_SETUP_TOKEN`, call `POST /api/admin/setup` with name, authorised email, a password of at least 12 characters and that token, then remove the setup token. The owner login is at `/admin-login`.

## Commands

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run db:migrate`
- `npm run db:seed`
- `npm run db:setup`

## External integrations

Email notification delivery is optional. Leave SMTP variables empty for local development; saved leads remain in PostgreSQL and the owner dashboard shows notification status. Configure SMTP and a scheduled worker call to `/api/notifications/retry` with `CRON_SECRET` before production.

Tracking is opt-in and independent of lead submission. No Google Analytics dependency is required. Internal/test traffic exclusion, bot detection and campaign allowlisting must be enabled in the deployment's analytics ingestion layer before interpreting live figures.

## Deployment

Use a managed PostgreSQL database, connection pooling and at least two stateless Next.js instances behind a load balancer for high availability. Store public media on an asset CDN, keep secrets in the platform secret manager and deploy migrations separately. Use health checks on `/api/health`. Run notification retries through a durable scheduler. Back up the database and test restores.

The production configuration targets 99.9% monthly availability, but that objective depends on the selected hosting, database and monitoring plan.

## Remaining owner decisions

- Final logo/brand asset and approved self-hosted font licence
- Public phone, WhatsApp, email and social links
- Exact service areas and public contact information
- Authorised testimonial/case study use
- Privacy, terms and retention periods
- SMTP/provider and owner notification address
- Production MFA/SSO integration
- Production domain, DNS, CDN and monitoring accounts

No live DNS changes or external messages are made by this implementation.
