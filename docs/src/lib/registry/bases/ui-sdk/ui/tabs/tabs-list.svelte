<script lang="ts" module>
	import { tv, type VariantProps } from "tailwind-variants";
	export const tabsListVariants = tv({
		base: "cn-tabs-list group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
		variants: {
			variant: {
				default: "cn-tabs-list-variant-default bg-muted",
				line: "cn-tabs-list-variant-line gap-1 bg-transparent",
			},
		},
		defaultVariants: { variant: "default" },
	});
	export type TabsListVariant = VariantProps<typeof tabsListVariants>["variant"];
</script>

<script lang="ts">
	import { TabsList as Primitive } from "@ui-sdk/svelte/tabs";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";
	let {
		variant = "default",
		class: className,
		...props
	}: ComponentProps<typeof Primitive> & VariantProps<typeof tabsListVariants> = $props();
</script>

<Primitive {...props} data-variant={variant} class={cn(tabsListVariants({ variant }), className)} />
