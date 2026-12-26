import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { families } from './families';

export const species = sqliteTable('species', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull().unique(),
	latinName: text('latin_name').notNull(),
	familyId: integer('family_id')
		.notNull()
		.references(() => families.id)
});
