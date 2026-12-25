<script lang="ts">
	import { resolve } from '$app/paths';
	import logoDark from '#lib/assets/logo-dark.svg';
	import Button from '../Core/Button.svelte';
	import { page } from '$app/state';

	const links = [
		{ route: '/stats/catches', label: 'Catches' },
		{ route: '/stats/spots', label: 'Spots' },
		{ route: '/groups', label: 'Groups' }
	] as const;
</script>

<div class="flex items-center gap-8 bg-surface px-4 py-3 text-text">
	<a href={resolve('/')}>
		<img src={logoDark} alt="HomePage" class="h-16 w-auto" />
	</a>
	<nav aria-label="Main">
		<ul class="flex gap-6">
			{#each links as { route, label } (route)}
				<li>
					<a
						href={resolve(route)}
						aria-current={page.route.id?.startsWith(route) || undefined}
						class="border-b-2 border-transparent py-1 text-muted
							transition-colors hover:text-text aria-[current]:border-accent
							aria-[current]:text-text"
					>
						{label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
	<div class="ml-auto flex gap-2">
		<Button variant="primary" text="Add Catch" />
		<Button variant="secondary" text="Start Fishing Trip" />
	</div>
</div>
