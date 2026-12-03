<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { ButtonGroup } from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Navigation">
	<ButtonGroup>
		<ButtonGroup>
			<Button variant="outline">
				<IconPlaceholder
					lucide="ArrowLeftIcon"
					tabler="IconArrowLeft"
					hugeicons="ArrowLeft01Icon"
					phosphor="ArrowLeftIcon"
					remixicon="RiArrowLeftLine"
				/>
			</Button>
			<Button variant="outline">
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight01Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup aria-label="Single navigation button">
			<Button variant="outline" size="icon">
				<IconPlaceholder
					lucide="ArrowLeftIcon"
					tabler="IconArrowLeft"
					hugeicons="ArrowLeft01Icon"
					phosphor="ArrowLeftIcon"
					remixicon="RiArrowLeftLine"
				/>
			</Button>
		</ButtonGroup>
	</ButtonGroup>
</Example>
