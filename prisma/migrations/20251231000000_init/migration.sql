CREATE TYPE "LeadStatus" AS ENUM ('NEW','CONTACTED','QUALIFIED','DEMO_SCHEDULED','PROPOSAL_SENT','WON','LOST','SPAM');
CREATE TYPE "ContactMethod" AS ENUM ('EMAIL','PHONE','WHATSAPP');

CREATE TABLE "leads" (
  "id" TEXT PRIMARY KEY,
  "idempotency_key" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "contact_method" "ContactMethod" NOT NULL,
  "email" TEXT,
  "phone" TEXT,
  "business_name" TEXT,
  "city" TEXT,
  "preferred_time" TEXT,
  "solution_id" TEXT,
  "solution_slug" TEXT,
  "request_type" TEXT NOT NULL,
  "description" TEXT,
  "marketing_consent" BOOLEAN NOT NULL DEFAULT false,
  "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
  "next_action_at" TIMESTAMP(3),
  "source_domain" TEXT,
  "campaign" TEXT,
  "session_id" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL
);
CREATE UNIQUE INDEX "leads_idempotency_key_key" ON "leads"("idempotency_key");
CREATE INDEX "leads_status_created_at_idx" ON "leads"("status","created_at");
CREATE INDEX "leads_solution_id_created_at_idx" ON "leads"("solution_id","created_at");

CREATE TABLE "lead_notes" (
  "id" TEXT PRIMARY KEY,
  "lead_id" TEXT NOT NULL REFERENCES "leads"("id") ON DELETE CASCADE,
  "body" TEXT NOT NULL,
  "author_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "lead_notes_lead_id_created_at_idx" ON "lead_notes"("lead_id","created_at");

CREATE TABLE "notifications" (
  "id" TEXT PRIMARY KEY,
  "lead_id" TEXT NOT NULL REFERENCES "leads"("id") ON DELETE CASCADE,
  "channel" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'PENDING',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "last_error" TEXT,
  "next_attempt_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "notifications_status_next_attempt_at_idx" ON "notifications"("status","next_attempt_at");

CREATE TABLE "analytics_events" (
  "id" TEXT PRIMARY KEY,
  "event_name" TEXT NOT NULL,
  "event_id" TEXT NOT NULL,
  "session_id" TEXT NOT NULL,
  "visitor_id" TEXT NOT NULL,
  "page_path" TEXT NOT NULL,
  "solution_id" TEXT,
  "properties" JSONB NOT NULL DEFAULT '{}',
  "occurred_at" TIMESTAMP(3) NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "analytics_events_event_id_key" ON "analytics_events"("event_id");
CREATE INDEX "analytics_events_event_name_occurred_at_idx" ON "analytics_events"("event_name","occurred_at");
CREATE INDEX "analytics_events_session_id_occurred_at_idx" ON "analytics_events"("session_id","occurred_at");

CREATE TABLE "admin_users" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT 'OWNER',
  "password_hash" TEXT NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL
);
CREATE UNIQUE INDEX "admin_users_email_key" ON "admin_users"("email");

CREATE TABLE "admin_sessions" (
  "id" TEXT PRIMARY KEY,
  "user_id" TEXT NOT NULL REFERENCES "admin_users"("id") ON DELETE CASCADE,
  "token_hash" TEXT NOT NULL,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "revoked_at" TIMESTAMP(3),
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "admin_sessions_token_hash_key" ON "admin_sessions"("token_hash");
CREATE INDEX "admin_sessions_user_id_expires_at_idx" ON "admin_sessions"("user_id","expires_at");

CREATE TABLE "audit_logs" (
  "id" TEXT PRIMARY KEY,
  "actor_id" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "entity_type" TEXT NOT NULL,
  "entity_id" TEXT NOT NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "audit_logs_actor_id_created_at_idx" ON "audit_logs"("actor_id","created_at");
