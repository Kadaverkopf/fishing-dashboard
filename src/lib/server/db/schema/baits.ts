import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { users } from './users';

export const baitTypes = ['placeholder'] as const;
export const baitColors = ['placeholder'] as const;

export const baits = sqliteTable('baits', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: integer('user_id').references(() => users.id),
	name: text('name').notNull(),
	type: text('type', { enum: baitTypes }).notNull().default('placeholder'),
	color: text('color', { enum: baitColors }).notNull().default('placeholder')
});
