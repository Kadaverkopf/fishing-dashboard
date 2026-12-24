<script lang="ts">
	import { resolve } from '$app/paths';
	import logoDark from '#lib/assets/logo-dark.svg';
	import Button from '../Core/Button.svelte';

	const links = [
		{ href: resolve('/stats'), label: 'Stats' },
		{ href: resolve('/groups'), label: 'Groups' }
	];
</script>

<div class="mx-auto flex max-w-screen items-center justify-between bg-1 px-4 py-3">
	<a href={resolve('/')}>
		<img src={logoDark} alt="HomePage" class="h-16 w-auto" />
	</a>
	<nav>
		<ul class="flex gap-4">
			{#each links as { href, label } (href)}
				<li>
					<a {href}>{label}</a>
				</li>
			{/each}
		</ul>
	</nav>
	<div>
		<Button variant="primary" text="Add Catch"/>
		<Button variant="secondary" text="Start Fishing Trip"/>
	</div>
</div>
