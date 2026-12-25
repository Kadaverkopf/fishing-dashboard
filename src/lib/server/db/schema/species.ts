import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { families } from './families';

export const species = sqliteTable('species', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	latinName: text('latinName').notNull(),
	familyId: integer('familyId')
		.notNull()
		.references(() => families.id)
});
