<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" class="w-full">
	<div class="flex flex-wrap items-center gap-2 md:flex-row">
		<Button variant="outline">Button</Button>
		<Button variant="outline" size="icon" aria-label="Submit">
			<ArrowUpIcon />
		</Button>
	</div>
</div>
