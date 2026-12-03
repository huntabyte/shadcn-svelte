<script lang="ts">
	import * as HoverCard from "$lib/registry/bases/ui-sdk/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" class="w-full">
	<HoverCard.Root delay={10} closeDelay={100}>
		<HoverCard.Trigger class={buttonVariants({ variant: "link" })}>Hover Here</HoverCard.Trigger>
		<HoverCard.Content class="flex w-64 flex-col gap-0.5">
			<div class="font-semibold">@sveltejs</div>
			<div>Cybernetically enhanced web apps – created and maintained by @vercel.</div>
			<div class="mt-1 text-xs text-muted-foreground">Joined December 2021</div>
		</HoverCard.Content>
	</HoverCard.Root>
</div>
