# Deployment and recovery runbook

## Production prerequisites

- Managed PostgreSQL 16 with encrypted connections and connection pooling
- At least two stateless Next.js instances
- Secret manager for DATABASE_URL, SMTP credentials, session secret and cron secret
- CDN/WAF, HTTPS, health monitoring and alerting
- Backup retention and tested restore procedure

## Release

1. Run migrations separately: `npm run db:migrate`.
2. Deploy the Next.js application.
3. Verify `/api/health`.
4. Verify public solution routes and lead submission in staging.
5. Configure notification retry scheduling.
6. Run SEO and accessibility checks.

## Recovery

- Database failure: restore the latest verified backup and point the application pool to the restored database.
- Application failure: roll back to the previous immutable image.
- Notification failure: leaves the durable lead and notification record intact; retry from the queue endpoint.
- Cache failure: public content remains served from application rendering.

Restore tests should be scheduled quarterly and include a lead, notification and analytics event.
