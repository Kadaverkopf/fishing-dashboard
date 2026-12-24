<script lang="ts">
import type { HTMLButtonAttributes } from "svelte/elements";

const variants = {
    primary: "bg-4 text-5 rounded px-4 py-2",
    secondary: "bg-3 text-5 rounded px-4 py-2"
}

type Props = Omit<HTMLButtonAttributes, "class"> & {
    text: string;
    variant: keyof typeof variants;
};

let { text, variant, ...rest }: Props = $props();
</script>

<button {...rest} class={variants[variant]}>{text}</button> 