import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { users } from './users';
import { species } from './species';
import { spots } from './spots';
import { baits } from './baits';

export const catches = sqliteTable('catches', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: integer('user_id')
		.notNull()
		.references(() => users.id),
	speciesId: integer('species_id')
		.notNull()
		.references(() => species.id),
	spotId: integer('spot_id').references(() => spots.id),
	baitId: integer('bait_id').references(() => baits.id),
	released: integer('released', { mode: 'boolean' }).notNull(),
	weightG: integer('weight_g'),
	lengthCm: integer('length_cm'),
	caughtAt: integer('caught_at', { mode: 'timestamp' }).notNull(),
	note: text('note')
});
