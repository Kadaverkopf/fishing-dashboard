<script lang="ts">
	import { buildWeeks, type DayCount } from '../../utils/activity.js';

	type Props = { label: string; data: DayCount[] };

	let { label, data }: Props = $props();

	const STEP = 14;
	const CELL = 11;
	const LEFT = 30;
	const TOP = 18;
	const levels = [
		'fill-surface',
		'fill-accent/30',
		'fill-accent/50',
		'fill-accent/75',
		'fill-accent'
	];

	const today = new Date().toLocaleDateString('sv-SE', {
		timeZone: 'Europe/Berlin'
	});

	const format = (date: string, options: Intl.DateTimeFormatOptions) =>
		new Date(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });

	const weeks = $derived(buildWeeks(data, today));
	const total = $derived(weeks.flat().reduce((sum, day) => sum + day.count, 0));
	const months = $derived(
		weeks
			.map((week, x) => ({ x, name: format(week[0].date, { month: 'short' }) }))
			.filter(({ x, name }, i, all) => i === 0 || name !== all[x - 1].name)
			// A first month with less than 3 weeks would overlap the next label
			.filter(({ x }, i, all) => i > 0 || all[1].x - x >= 3)
	);
</script>

<section>
	<div class="mb-3 flex items-baseline justify-between gap-4">
		<h2 class="text-lg font-semibold">{label}</h2>
		<p class="text-sm text-muted">{total} in the last year</p>
	</div>
	<div class="flex flex-row-reverse overflow-x-auto">
		<svg
			viewBox="0 0 {LEFT + weeks.length * STEP + 10} {TOP + 7 * STEP}"
			class="w-full min-w-180 shrink-0"
			role="img"
			aria-label="{label}: {total} in the last year"
		>
			<g class="fill-muted text-[10px]">
				{#each months as { x, name } (x)}
					<text x={LEFT + x * STEP} y="10">{name}</text>
				{/each}
				{#each ['Mon', 'Wed', 'Fri'] as day, i (day)}
					<text x="0" y={TOP + i * 2 * STEP + 9}>{day}</text>
				{/each}
			</g>
			{#each weeks as week, x (week[0].date)}
				{#each week as { date, count, level }, y (date)}
					<rect
						x={LEFT + x * STEP}
						y={TOP + y * STEP}
						width={CELL}
						height={CELL}
						rx="2"
						class={[levels[level], 'hover:stroke-text']}
					>
						<title>
							{format(date, { dateStyle: 'medium' })} – {label}: {count}
						</title>
					</rect>
				{/each}
			{/each}
		</svg>
	</div>
	<div
		class="mt-2 flex items-center justify-end gap-1 text-xs text-muted"
		aria-hidden="true"
	>
		Less
		{#each levels as level (level)}
			<svg class="size-3"><rect class={['size-full', level]} rx="2" /></svg>
		{/each}
		More
	</div>
</section>
