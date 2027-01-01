import type { DayCount } from '#lib/components/Charts/activity.ts';
import type { PageServerLoad } from './$types';

// TODO: replace with the catches query once the schema from #10 is merged
function placeholderCatches(): DayCount[] {
	return Array.from({ length: 365 }, (_, i) => ({
		date: new Date(Date.now() - i * 86_400_000).toISOString().slice(0, 10),
		count: Math.max(0, ((i * 7919) % 13) - 7)
	}));
}

export const load: PageServerLoad = () => ({ catches: placeholderCatches() });
