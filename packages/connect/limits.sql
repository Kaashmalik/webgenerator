-- The shared form limit in cloudflare.ts. Holds a hash and a counter, nothing about the visitor. Safe to run again.
CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, resets_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS rate_limits_resets ON rate_limits (resets_at);
