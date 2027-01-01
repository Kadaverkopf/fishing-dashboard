/** One day, `date` as 'YYYY-MM-DD'. Days without activity can be left out. */
export type DayCount = { date: string; count: number };

const DAY_MS = 86_400_000;
const WEEKS = 53;

const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Groups the year up to `end` into weeks (Mon–Sun) with a level from 0 to 4 per day. */
export function buildWeeks(data: DayCount[], end: string) {
	const counts = new Map(data.map(({ date, count }) => [date, count]));
	const endMs = Date.parse(end);
	const weekday = (new Date(endMs).getUTCDay() + 6) % 7;
	const dayCount = (WEEKS - 1) * 7 + weekday + 1;

	const days = Array.from({ length: dayCount }, (_, i) => {
		const date = toIso(endMs - (dayCount - 1 - i) * DAY_MS);
		return { date, count: counts.get(date) ?? 0 };
	});
	const max = Math.max(1, ...days.map((day) => day.count));

	return Array.from({ length: WEEKS }, (_, week) =>
		days
			.slice(week * 7, week * 7 + 7)
			.map((day) => ({ ...day, level: Math.ceil((day.count / max) * 4) }))
	);
}
