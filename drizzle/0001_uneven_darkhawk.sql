CREATE TABLE `families` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `species` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`latinName` text NOT NULL,
	`familyId` integer NOT NULL,
	FOREIGN KEY (`familyId`) REFERENCES `families`(`id`) ON UPDATE no action ON DELETE no action
);
