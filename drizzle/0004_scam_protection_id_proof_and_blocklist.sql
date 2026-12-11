ALTER TABLE ads ADD COLUMN seller_email TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE ads ADD COLUMN seller_id_number TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE ads ADD COLUMN seller_id_proof_key TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE ads ADD COLUMN id_verified INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE TABLE blocked_identities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  value TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX blocked_identities_kind_value ON blocked_identities (kind, value);
--> statement-breakpoint
CREATE TABLE complaints (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ad_id INTEGER NOT NULL,
  ad_title TEXT NOT NULL DEFAULT '',
  seller_name TEXT NOT NULL DEFAULT '',
  reporter_contact TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at INTEGER NOT NULL
);
