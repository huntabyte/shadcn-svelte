<script lang="ts">
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Long Text">
	<div class="flex flex-wrap gap-2">
		<Badge variant="secondary">A badge with a lot of text to see how it wraps</Badge>
	</div>
</Example>
