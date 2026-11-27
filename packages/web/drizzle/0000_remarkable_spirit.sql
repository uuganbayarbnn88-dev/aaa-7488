CREATE TABLE `checkout_login_limits` (
	`bucket` integer PRIMARY KEY NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `checkout_orders` (
	`id` text PRIMARY KEY NOT NULL,
	`phone` text NOT NULL,
	`address` text NOT NULL,
	`items` text NOT NULL,
	`total` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`paidAt` integer,
	`bankReference` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `checkout_orders_bankReference_unique` ON `checkout_orders` (`bankReference`);