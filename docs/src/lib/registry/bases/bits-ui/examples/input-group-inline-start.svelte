<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
</script>

<Field.Field class="max-w-sm">
	<Field.Label for="inline-start-input">Input</Field.Label>
	<InputGroup.Root>
		<InputGroup.Input id="inline-start-input" placeholder="Search..." />
		<InputGroup.Addon align="inline-start">
			<SearchIcon class="text-muted-foreground" />
		</InputGroup.Addon>
	</InputGroup.Root>
	<Field.Description>Icon positioned at the start.</Field.Description>
</Field.Field>
