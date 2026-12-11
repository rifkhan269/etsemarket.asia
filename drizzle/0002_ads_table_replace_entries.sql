DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE ads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'LKR',
  country TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '',
  seller_name TEXT NOT NULL,
  contact TEXT NOT NULL DEFAULT '',
  condition TEXT NOT NULL DEFAULT 'Used',
  image_index INTEGER NOT NULL DEFAULT 1,
  is_sample INTEGER NOT NULL DEFAULT 0,
  fee_method TEXT NOT NULL DEFAULT '',
  fee_proof_key TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
