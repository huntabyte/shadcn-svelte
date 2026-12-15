<script lang="ts">
	import { ScrollArea } from "$lib/registry/bases/ui-sdk/ui/scroll-area/index.js";
	import { Separator } from "$lib/registry/bases/ui-sdk/ui/separator/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			releases: "Releases",
		},
		ar: {
			releases: "الإصدارات",
		},
		he: {
			releases: "גרסאות",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<ScrollArea
		viewportProps={{ tabindex: 0, role: "region", "aria-label": copy.releases }}
		class="h-72 w-48 rounded-md border"
	>
		<div class="p-4">
			<h4 class="mb-4 text-sm leading-none font-medium">{copy.releases}</h4>
			{#each tags as tag (tag)}
				<div class="text-sm">
					{tag}
				</div>
				<Separator class="my-2" />
			{/each}
		</div>
	</ScrollArea>
</div>
