<script lang="ts">
	import InfoIcon from "@tabler/icons-svelte/icons/info-circle";
	import IconStar from "@tabler/icons-svelte/icons/star";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";

	let isFavorite = $state(false);
</script>

<div class="grid w-full max-w-sm gap-6">
	<Label for="input-secure-19" class="sr-only">Input Secure</Label>
	<InputGroup.Root class="[--radius:9999px]">
		<InputGroup.Input id="input-secure-19" class="!ps-0.5" />
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<InputGroup.Addon>
						<InputGroup.Button {...props} variant="secondary" size="icon-xs" aria-label="Info">
							<InfoIcon />
						</InputGroup.Button>
					</InputGroup.Addon>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content
				align="start"
				alignOffset={10}
				class="flex flex-col gap-1 rounded-xl text-sm"
			>
				<p class="font-medium">Your connection is not secure.</p>
				<p>You should not enter any sensitive information on this site.</p>
			</Popover.Content>
		</Popover.Root>
		<InputGroup.Addon class="!ps-1 text-muted-foreground">https://</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button
				onclick={() => (isFavorite = !isFavorite)}
				size="icon-xs"
				aria-label="Favorite"
			>
				<IconStar
					data-favorite={isFavorite}
					class="data-[favorite=true]:fill-primary data-[favorite=true]:stroke-primary"
				/>
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
