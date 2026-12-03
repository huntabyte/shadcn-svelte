<script lang="ts">
	import { AspectRatio } from "$lib/registry/bases/bits-ui/ui/aspect-ratio/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="21:9" class="items-center justify-center">
	<AspectRatio ratio={21 / 9} class="rounded-lg bg-muted">
		<img
			src="https://avatar.vercel.sh/shadcn1"
			alt="shadcn1"
			class="h-full w-full rounded-lg object-cover grayscale dark:brightness-20"
		/>
	</AspectRatio>
</Example>
