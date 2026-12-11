ALTER TABLE `ads` ADD COLUMN `plan` text DEFAULT 'single' NOT NULL;
--> statement-breakpoint
ALTER TABLE `ads` ADD COLUMN `expires_at` integer;
