<script lang="ts">
	import * as HoverCard from "$lib/registry/bases/ui-sdk/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";

	const HOVER_CARD_SIDES = ["left", "top", "bottom", "right"] as const;
</script>

<div class="flex flex-wrap justify-center gap-2">
	{#each HOVER_CARD_SIDES as side (side)}
		<HoverCard.Root delay={100} closeDelay={100}>
			<HoverCard.Trigger
				href="/docs/components/ui-sdk/hover-card#sides"
				class={cn(buttonVariants({ variant: "outline" }), "capitalize")}
			>
				{side}
			</HoverCard.Trigger>
			<HoverCard.Content {side}>
				<div class="flex flex-col gap-1">
					<h4 class="font-medium">Hover Card</h4>
					<p>This hover card appears on the {side} side of the trigger.</p>
				</div>
			</HoverCard.Content>
		</HoverCard.Root>
	{/each}
</div>
