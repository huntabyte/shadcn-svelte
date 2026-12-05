<script lang="ts">
	import AudioLines from "@lucide/svelte/icons/audio-lines";
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let voiceEnabled = $state(false);
</script>

<ButtonGroup.Root class="[--radius:9999rem]">
	<ButtonGroup.Root>
		<Button variant="outline" size="icon" aria-label="Add attachment">
			<Plus />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<InputGroup.Root>
			<InputGroup.Input
				aria-label="Message"
				placeholder={voiceEnabled ? "Record and send audio..." : "Send a message..."}
				disabled={voiceEnabled}
			/>
			<InputGroup.Addon align="inline-end">
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet render({ props })}
							<InputGroup.Button
								{...props}
								onclick={() => (voiceEnabled = !voiceEnabled)}
								size="icon-xs"
								data-active={voiceEnabled}
								class="data-[active=true]:bg-orange-100 data-[active=true]:text-orange-700 dark:data-[active=true]:bg-orange-800 dark:data-[active=true]:text-orange-100"
								aria-pressed={voiceEnabled}
								aria-label="Voice mode"
							>
								<AudioLines />
							</InputGroup.Button>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content>Voice Mode</Tooltip.Content>
				</Tooltip.Root>
			</InputGroup.Addon>
		</InputGroup.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
