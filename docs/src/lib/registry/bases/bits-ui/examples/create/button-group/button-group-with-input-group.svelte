<script lang="ts">
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input Group">
	<div class="flex flex-col gap-4">
		<InputGroup.Root>
			<InputGroup.Input placeholder="Type to search..." />
			<InputGroup.Addon align="inline-start" class="text-muted-foreground">
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="Search01Icon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</InputGroup.Addon>
		</InputGroup.Root>
	</div>
</Example>
