<script lang="ts">
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import { badgeVariants } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { cn } from "$lib/utils.js";
</script>

<a href="/docs/changelog" class={cn(badgeVariants({ variant: "secondary", class: "bg-muted" }))}>
	Trace, Code Block and AI Elements <ArrowRightIcon />
</a>
