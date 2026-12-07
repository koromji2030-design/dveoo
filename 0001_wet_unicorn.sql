CREATE TABLE `capsules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`story` text NOT NULL,
	`who` varchar(160),
	`whereText` varchar(160),
	`unlockAt` datetime NOT NULL,
	`photoKey` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `capsules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `finder_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itemId` int NOT NULL,
	`senderName` varchar(100) NOT NULL,
	`message` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`isRead` boolean NOT NULL DEFAULT false,
	CONSTRAINT `finder_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `qr_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`slug` varchar(40) NOT NULL,
	`name` varchar(160) NOT NULL,
	`category` varchar(60) NOT NULL,
	`note` text,
	`lostMessage` text,
	`status` enum('active','lost') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `qr_items_id` PRIMARY KEY(`id`),
	CONSTRAINT `qr_items_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `routine_completions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`routineId` int NOT NULL,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `routine_completions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `routines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(160) NOT NULL,
	`category` varchar(80) NOT NULL,
	`description` text,
	`recurrence` varchar(24) NOT NULL,
	`intervalValue` int NOT NULL DEFAULT 1,
	`dueAt` datetime NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `routines_id` PRIMARY KEY(`id`)
);
