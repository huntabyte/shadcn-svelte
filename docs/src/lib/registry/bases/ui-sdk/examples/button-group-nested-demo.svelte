<script lang="ts">
	import AudioLinesIcon from "@lucide/svelte/icons/audio-lines";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button variant="outline" size="icon" aria-label="Add attachment">
			<PlusIcon />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<InputGroup.Root>
			<InputGroup.Input aria-label="Message" placeholder="Send a message..." />
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet render({ props })}
						<InputGroup.Addon {...props} align="inline-end" tabindex={0} aria-label="Voice mode">
							<AudioLinesIcon />
						</InputGroup.Addon>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>Voice Mode</Tooltip.Content>
			</Tooltip.Root>
		</InputGroup.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
