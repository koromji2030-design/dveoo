CREATE TABLE `site_visits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`visitorHash` varchar(64) NOT NULL,
	`firstSeen` timestamp NOT NULL DEFAULT (now()),
	`lastSeen` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `site_visits_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_visits_visitorHash_unique` UNIQUE(`visitorHash`)
);
