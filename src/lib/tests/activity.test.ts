import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildWeeks } from '../utils/activity.ts';

void test('weeks start on Monday and end on the given day', () => {
	// Friday, Sunday, Monday
	for (const end of ['2027-01-01', '2027-01-03', '2027-01-04']) {
		const weeks = buildWeeks([{ date: end, count: 3 }], end);

		assert.equal(weeks.length, 53);
		assert.ok(weeks.every(([day]) => new Date(day.date).getUTCDay() === 1));
		assert.deepEqual(weeks.at(-1)?.at(-1), { date: end, count: 3, level: 4 });
	}
});
