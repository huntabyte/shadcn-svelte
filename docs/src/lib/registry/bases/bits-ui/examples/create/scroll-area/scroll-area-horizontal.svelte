<script lang="ts">
	import * as ScrollArea from "$lib/registry/bases/bits-ui/ui/scroll-area/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const works = [
		{
			artist: "Ornella Binni",
			art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
		},
		{
			artist: "Tom Byrom",
			art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
		},
		{
			artist: "Vladimir Malyav",
			art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
		},
	] as const;
</script>

<Example title="Horizontal">
	<ScrollArea.Root
		orientation="horizontal"
		class="mx-auto w-full max-w-96 rounded-md border p-4 style-luma:rounded-2xl style-rhea:rounded-2xl"
	>
		<div class="flex gap-4">
			{#each works as artwork (artwork.artist)}
				<figure class="shrink-0">
					<div class="overflow-hidden rounded-md">
						<img
							src={artwork.art}
							alt="by {artwork.artist}"
							class="aspect-[3/4] h-fit w-fit object-cover"
							width={300}
							height={400}
						/>
					</div>
					<figcaption class="pt-2 text-xs text-muted-foreground">
						Photo by <span class="font-semibold text-foreground">{artwork.artist}</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</ScrollArea.Root>
</Example>
