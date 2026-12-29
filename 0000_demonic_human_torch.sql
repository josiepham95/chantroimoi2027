CREATE TABLE `wishes` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text,
	`body` text,
	`photo` integer,
	`at` integer,
	`hearts` integer DEFAULT 0
);
