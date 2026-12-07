ALTER TABLE `users` ADD `passwordHash` varchar(160);--> statement-breakpoint
ALTER TABLE `users` ADD `resetTokenHash` varchar(64);--> statement-breakpoint
ALTER TABLE `users` ADD `resetTokenExpiresAt` datetime;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_email_unique` UNIQUE(`email`);--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_phone_unique` UNIQUE(`phone`);