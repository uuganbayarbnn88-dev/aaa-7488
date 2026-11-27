CREATE TABLE `checkout_notification_limits` (
	`bucket` integer PRIMARY KEY NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE `checkout_orders` ADD `receiptTokenHash` text;--> statement-breakpoint
ALTER TABLE `checkout_orders` ADD `transferReportedAt` integer;--> statement-breakpoint
ALTER TABLE `checkout_orders` ADD `notificationAcceptedAt` integer;