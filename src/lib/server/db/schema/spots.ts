import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';
import { users } from './users';

export const spotIcons = ['placeholder'] as const;

export const spots = sqliteTable('spots', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: integer('user_id').references(() => users.id),
	name: text('name').notNull(),
	latitude: real('latitude').notNull(),
	longitude: real('longitude').notNull(),
	icon: text('icon', { enum: spotIcons }).notNull().default('placeholder')
});
