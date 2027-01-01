<script lang="ts" module>
	import { tv, type VariantProps } from "tailwind-variants";

	const inputGroupButtonVariants = tv({
		base: "cn-input-group-button flex items-center shadow-none",
		variants: {
			size: {
				xs: "cn-input-group-button-size-xs",
				sm: "cn-input-group-button-size-sm",
				"icon-xs": "cn-input-group-button-size-icon-xs",
				"icon-sm": "cn-input-group-button-size-icon-sm",
			},
		},
		defaultVariants: {
			size: "xs",
		},
	});

	export type InputGroupButtonSize = VariantProps<typeof inputGroupButtonVariants>["size"];
</script>

<script lang="ts">
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		type = "button",
		variant = "ghost",
		size = "xs",
		...restProps
	}: ComponentProps<typeof Button> & {
		size?: InputGroupButtonSize;
		href?: never;
	} = $props();
</script>

<Button
	{type}
	data-size={size}
	{variant}
	class={cn(inputGroupButtonVariants({ size }), className)}
	{...restProps}
/>
