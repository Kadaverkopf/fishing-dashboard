<script lang="ts">
	import ActivityChart from '#lib/components/Charts/ActivityChart.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<ActivityChart label="Catches" data={data.catches} />
