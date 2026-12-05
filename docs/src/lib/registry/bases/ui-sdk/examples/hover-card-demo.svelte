<script lang="ts">
	import * as HoverCard from "$lib/registry/bases/ui-sdk/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<HoverCard.Root delay={10} closeDelay={100}>
	<HoverCard.Trigger href="https://svelte.dev" class={buttonVariants({ variant: "link" })}
		>Hover Here</HoverCard.Trigger
	>
	<HoverCard.Content class="flex w-64 flex-col gap-0.5">
		<div class="font-semibold">@sveltejs</div>
		<div>A web development framework that compiles your components into JavaScript.</div>
		<div class="mt-1 text-xs text-muted-foreground">Joined December 2021</div>
	</HoverCard.Content>
</HoverCard.Root>
