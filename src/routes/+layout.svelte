<script lang="ts">
	import './layout.css';
	import icon from '#lib/assets/icon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={icon} />
</svelte:head>

{@render children()}
