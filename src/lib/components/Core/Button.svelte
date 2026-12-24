<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	const variants = {
		primary: 'bg-accent text-on-accent rounded px-4 py-2',
		secondary: 'bg-surface text-text rounded px-4 py-2 outline outline-line'
	};

	type Props = Omit<HTMLButtonAttributes, 'class'> & {
		text: string;
		variant: keyof typeof variants;
	};

	let { text, variant, ...rest }: Props = $props();
</script>

<button {...rest} class={variants[variant]}>{text}</button>
