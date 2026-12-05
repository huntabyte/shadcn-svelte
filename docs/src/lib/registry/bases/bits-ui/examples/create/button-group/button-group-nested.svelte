<script lang="ts">
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { ButtonGroup } from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Nested">
	<ButtonGroup>
		<ButtonGroup>
			<Button variant="outline" size="icon">
				<IconPlaceholder
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="PlusSignIcon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup>
			<InputGroup.Root>
				<InputGroup.Input placeholder="Send a message..." />
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<InputGroup.Addon align="inline-end" {...props}>
								<IconPlaceholder
									lucide="AudioLinesIcon"
									tabler="IconHeadphones"
									hugeicons="AudioWave01Icon"
									phosphor="MicrophoneIcon"
									remixicon="RiMicLine"
								/>
							</InputGroup.Addon>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content>Voice Mode</Tooltip.Content>
				</Tooltip.Root>
			</InputGroup.Root>
		</ButtonGroup>
	</ButtonGroup>
</Example>
