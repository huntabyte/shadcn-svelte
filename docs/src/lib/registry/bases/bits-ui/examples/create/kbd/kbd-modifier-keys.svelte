<script lang="ts">
	import * as Kbd from "$lib/registry/bases/bits-ui/ui/kbd/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Modifier Keys">
	<div class="flex items-center gap-2">
		<Kbd.Root>⌘</Kbd.Root>
		<Kbd.Root>C</Kbd.Root>
	</div>
</Example>
