-- Custom SQL migration file, put your code below! --
INSERT INTO `families` (`name`) VALUES
	('Salmoniden'),
	('Perciden'),
	('Cypriniden');
--> statement-breakpoint
INSERT INTO `species` (`name`, `latin_name`, `family_id`)
SELECT s.column1, s.column2, f.id
FROM (VALUES
	('Bachforelle', 'Salmo trutta fario', 'Salmoniden'),
	('Zander', 'Sander lucioperca', 'Perciden'),
	('Karpfen', 'Cyprinus carpio', 'Cypriniden')
) AS s
JOIN `families` f ON f.name = s.column3;