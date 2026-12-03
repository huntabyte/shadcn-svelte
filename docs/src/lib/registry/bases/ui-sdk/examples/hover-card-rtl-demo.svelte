<script lang="ts">
	import * as HoverCard from "$lib/registry/bases/ui-sdk/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<HoverCard.Root delay={10} closeDelay={100}>
		<HoverCard.Trigger class={buttonVariants({ variant: "link" })}
			>معاينة حساب Svelte</HoverCard.Trigger
		>
		<HoverCard.Content class="flex w-64 flex-col gap-0.5">
			<div class="font-semibold">@sveltejs</div>
			<div>أدوات لبناء تطبيقات ويب سريعة وتفاعلية.</div>
			<div class="mt-1 text-xs text-muted-foreground">انضم في ديسمبر ٢٠٢١</div>
		</HoverCard.Content>
	</HoverCard.Root>
</div>
