-- Custom SQL migration file, put your code below! --
INSERT INTO `families` (`name`) VALUES
	('Salmoniden'),
	('Perciden'),
	('Cypriniden');
--> statement-breakpoint
INSERT INTO `species` (`name`, `family_id`)
SELECT s.column1, f.id
FROM (VALUES
	('Bachforelle', 'Salmoniden'),
	('Zander', 'Perciden'),
	('Karpfen', 'Cypriniden')
) AS s
JOIN `families` f ON f.name = s.column2;